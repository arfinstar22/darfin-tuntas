import { EXAMS } from './config.js';
import { computeResults } from './quiz.js';

export const STORAGE_KEY = 'tuntas:v1';
const MAX_HISTORY = 100;

export function defaultState() {
  return {
    version: 1,
    settings: { theme: 'system' },
    stats: {
      answered: 0,
      earned: 0,
      max: 0,
      sessions: 0,
      streak: { count: 0, last: null },
      daily: {},
      subjects: {},
      topics: {},
    },
    bookmarks: [],
    history: [],
    active: null,
  };
}

export function normalizeState(raw) {
  const base = defaultState();
  if (!raw || typeof raw !== 'object') return base;
  const stats = raw.stats && typeof raw.stats === 'object' ? raw.stats : {};
  return {
    ...base,
    settings: { ...base.settings, ...(raw.settings && typeof raw.settings === 'object' ? raw.settings : {}) },
    stats: {
      ...base.stats,
      ...stats,
      streak: { ...base.stats.streak, ...(stats.streak && typeof stats.streak === 'object' ? stats.streak : {}) },
      daily: stats.daily && typeof stats.daily === 'object' ? stats.daily : {},
      subjects: stats.subjects && typeof stats.subjects === 'object' ? stats.subjects : {},
      topics: stats.topics && typeof stats.topics === 'object' ? stats.topics : {},
    },
    bookmarks: Array.isArray(raw.bookmarks) ? raw.bookmarks.filter((x) => typeof x === 'string') : [],
    history: Array.isArray(raw.history) ? raw.history.slice(0, MAX_HISTORY) : [],
    active: raw.active && typeof raw.active === 'object' ? raw.active : null,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return normalizeState(JSON.parse(raw));
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage penuh atau diblokir: aplikasi tetap berjalan di memori.
  }
}

export function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(date, delta) {
  const d = new Date(date);
  d.setDate(d.getDate() + delta);
  return d;
}

export function getStreakCount(state, now = new Date()) {
  const streak = state.stats.streak;
  if (!streak?.last) return 0;
  const today = dayKey(now);
  const yesterday = dayKey(addDays(now, -1));
  if (streak.last === today || streak.last === yesterday) return streak.count || 0;
  return 0;
}

export function getDaily(state, day) {
  return state.stats.daily[day] || { answered: 0, earned: 0, max: 0, sessions: 0 };
}

export function getLast7Days(state, now = new Date()) {
  const out = [];
  const labels = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  for (let i = 6; i >= 0; i--) {
    const d = addDays(now, -i);
    const key = dayKey(d);
    const entry = getDaily(state, key);
    out.push({
      key,
      label: labels[d.getDay()],
      dateNum: d.getDate(),
      isToday: key === dayKey(now),
      answered: entry.answered || 0,
      sessions: entry.sessions || 0,
    });
  }
  return out;
}

function newId(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Record a finished attempt into stats, streak, daily buckets and history.
 * Mutates state; caller persists and saves the returned attempt.
 */
export function recordAttempt(state, attempt, questionMap) {
  const exam = EXAMS[attempt.examId];
  const results = computeResults(attempt, questionMap, exam);
  const now = new Date();
  const today = dayKey(now);
  const yesterday = dayKey(addDays(now, -1));

  const saved = {
    ...attempt,
    id: attempt.id || newId('a'),
    finishedAt: attempt.finishedAt || Date.now(),
  };

  const stats = state.stats;
  const answered = results.answered;

  if (answered > 0) {
    stats.answered += answered;
    stats.earned += results.earned;
    stats.max += results.max;
    stats.sessions += 1;

    if (!stats.daily[today]) stats.daily[today] = { answered: 0, earned: 0, max: 0, sessions: 0 };
    const day = stats.daily[today];
    day.answered += answered;
    day.earned += results.earned;
    day.max += results.max;
    day.sessions += 1;

    for (const [subjectId, s] of Object.entries(results.bySubject)) {
      if (!stats.subjects[subjectId]) stats.subjects[subjectId] = { answered: 0, earned: 0, max: 0, correct: 0 };
      const bucket = stats.subjects[subjectId];
      bucket.answered += s.answered;
      bucket.earned += s.earned;
      bucket.max += s.max;
      bucket.correct += s.correct;
    }

    for (const t of Object.values(results.byTopic)) {
      const key = `${t.subject}::${t.topic}`;
      if (!stats.topics[key]) stats.topics[key] = { subject: t.subject, topic: t.topic, answered: 0, earned: 0, max: 0 };
      const bucket = stats.topics[key];
      bucket.answered += t.answered;
      bucket.earned += t.earned;
      bucket.max += t.max;
    }

    const streak = stats.streak;
    if (streak.last === today) {
      // sudah dihitung hari ini
    } else if (streak.last === yesterday) {
      streak.count = (streak.count || 0) + 1;
      streak.last = today;
    } else {
      streak.count = 1;
      streak.last = today;
    }
  }

  state.history.unshift(saved);
  if (state.history.length > MAX_HISTORY) state.history.length = MAX_HISTORY;
  return saved;
}

export function removeAttempt(state, attemptId) {
  state.history = state.history.filter((a) => a.id !== attemptId);
}

export function exportState(state) {
  return JSON.stringify({ app: 'tuntas', exportedAt: new Date().toISOString(), state }, null, 2);
}
