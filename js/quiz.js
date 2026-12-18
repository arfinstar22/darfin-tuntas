import { SUBJECT_BY_ID, CPNS_PASSING_TOTAL } from './config.js';

export const DIFFICULTIES = ['mudah', 'sedang', 'sulit'];
export const DIFFICULTY_LABELS = { mudah: 'Mudah', sedang: 'Sedang', sulit: 'Sulit' };

export function isWeighted(question) {
  return Array.isArray(question.scores);
}

/**
 * Grade one answer. Objective questions score 1/0; TKP-style weighted
 * questions (question.scores) earn the option's weight out of 5.
 */
export function gradeAnswer(question, selected) {
  const answered = Number.isInteger(selected) && selected >= 0 && selected < question.options.length;
  if (isWeighted(question)) {
    const earned = answered ? question.scores[selected] : 0;
    return {
      selected: answered ? selected : null,
      answered,
      earned,
      max: 5,
      correct: answered && earned === 5,
    };
  }
  const correct = answered && selected === question.answer;
  return {
    selected: answered ? selected : null,
    answered,
    earned: correct ? 1 : 0,
    max: 1,
    correct,
  };
}

export function shuffleArray(items, rng = Math.random) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function formatTime(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function formatDuration(ms) {
  const totalMin = Math.max(0, Math.round(ms / 60000));
  if (totalMin < 1) return '< 1 mnt';
  if (totalMin < 60) return `${totalMin} mnt`;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return m ? `${h} jam ${m} mnt` : `${h} jam`;
}

export function formatClock(ts) {
  const d = new Date(ts);
  const date = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  const time = d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  return `${date}, ${time}`;
}

/**
 * Compute totals, per-subject and per-topic breakdowns, and CPNS scaled scores.
 * `source` needs { questionIds, answers }.
 */
export function computeResults(source, questionMap, examConfig) {
  const bySubject = {};
  const byTopic = {};
  const grades = {};
  let answered = 0;
  let correct = 0;
  let earned = 0;
  let max = 0;

  for (const qid of source.questionIds) {
    const q = questionMap[qid];
    if (!q) continue;
    const selected = source.answers?.[qid] ?? null;
    const grade = gradeAnswer(q, selected);
    grades[qid] = grade;

    if (grade.answered) answered++;
    if (grade.correct) correct++;
    earned += grade.earned;
    max += grade.max;

    if (!bySubject[q.subject]) {
      bySubject[q.subject] = { answered: 0, total: 0, correct: 0, earned: 0, max: 0 };
    }
    const s = bySubject[q.subject];
    s.total++;
    if (grade.answered) s.answered++;
    if (grade.correct) s.correct++;
    s.earned += grade.earned;
    s.max += grade.max;

    const topicKey = `${q.subject}::${q.topic}`;
    if (!byTopic[topicKey]) {
      byTopic[topicKey] = { subject: q.subject, topic: q.topic, answered: 0, total: 0, correct: 0, earned: 0, max: 0 };
    }
    const t = byTopic[topicKey];
    t.total++;
    if (grade.answered) t.answered++;
    if (grade.correct) t.correct++;
    t.earned += grade.earned;
    t.max += grade.max;
  }

  for (const s of Object.values(bySubject)) {
    s.pct = s.max ? (s.earned / s.max) * 100 : 0;
  }
  for (const t of Object.values(byTopic)) {
    t.pct = t.max ? (t.earned / t.max) * 100 : 0;
  }

  const total = source.questionIds.length;
  const pct = max ? (earned / max) * 100 : 0;
  const results = {
    total,
    answered,
    unanswered: total - answered,
    correct,
    earned,
    max,
    pct,
    bySubject,
    byTopic,
    grades,
  };

  if (examConfig?.scoring === 'cpns') {
    const cpns = { subjects: {}, passed: true, totalScore: 0, totalPassing: CPNS_PASSING_TOTAL };
    let allPassed = true;
    for (const subject of examConfig.subjects) {
      const s = bySubject[subject.id] || { earned: 0, max: 0, answered: 0, total: 0 };
      const score = s.max ? Math.round((s.earned / s.max) * subject.officialMax) : 0;
      const pass = s.max > 0 && score >= subject.passing;
      if (!pass) allPassed = false;
      cpns.subjects[subject.id] = {
        code: subject.code,
        name: subject.name,
        score,
        officialMax: subject.officialMax,
        passing: subject.passing,
        pass,
        answered: s.answered,
        total: s.total,
      };
      cpns.totalScore += score;
    }
    cpns.passed = allPassed && cpns.totalScore >= CPNS_PASSING_TOTAL;
    results.cpns = cpns;
  }

  return results;
}

export function subjectName(subjectId) {
  return SUBJECT_BY_ID[subjectId]?.name || subjectId;
}

export function subjectCode(subjectId) {
  return SUBJECT_BY_ID[subjectId]?.code || '';
}

export function pctOf(earned, max) {
  return max ? Math.round((earned / max) * 100) : 0;
}
