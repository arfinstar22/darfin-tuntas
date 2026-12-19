import { EXAMS, EXAM_LIST, SUBJECT_BY_ID, DAILY_TARGET } from './config.js';
import { QUESTION_BY_ID, getQuestionById, totalCountByExam, totalCountBySubject } from './data/index.js';
import { pickCatalogQuestions } from './data/catalog.js';
import { createRng } from './data/generators/engine.js';
import { computeResults, shuffleArray, gradeAnswer } from './quiz.js';
import { getDaily, dayKey } from './store.js';

export const MODE_LABELS = {
  latihan: 'Mode belajar',
  simulasi: 'Simulasi ujian',
};

function newId() {
  return `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function examDurationMinutes(examId) {
  if (examId === 'CPNS') return 100;
  const exam = EXAMS[examId];
  return exam ? exam.subjects.reduce((sum, s) => sum + s.minutes, 0) : 15;
}

export function countQuestionsByExam() {
  return totalCountByExam();
}

const FULL_SECTION_COUNTS = {
  CPNS: { 'cpns-twk': 30, 'cpns-tiu': 35, 'cpns-tkp': 45 },
  UTBK: 12,
  TKA: 10,
  SMP: 12,
};

function fullCountFor(examId, subjectId) {
  const rule = FULL_SECTION_COUNTS[examId];
  if (rule === undefined) return 0;
  return typeof rule === 'number' ? rule : rule[subjectId] || 0;
}

function fullQuestionIds(examId, exam) {
  const ids = [];
  for (const subject of exam.subjects) {
    const count = fullCountFor(examId, subject.id);
    if (!count) continue;
    const picked = pickCatalogQuestions({
      examId,
      subjectId: subject.id,
      count,
      rng: createRng(`full-${examId}-${subject.id}`),
    });
    ids.push(...picked.map((q) => q.id));
  }
  return ids;
}

/**
 * Packages shown on the Try Out page: one full simulation and one practice
 * package per subject for each exam.
 */
export function packagesForExam(examId) {
  const exam = EXAMS[examId];
  if (!exam) return [];
  const fullMinutes = examDurationMinutes(examId);
  const fullIds = fullQuestionIds(examId, exam);
  const full = {
    id: `${examId}-full`,
    kind: 'package',
    examId,
    subjectId: null,
    title: examId === 'CPNS' ? 'Simulasi SKD lengkap' : `Simulasi ${exam.name} lengkap`,
    mode: 'simulasi',
    featured: true,
    questionIds: fullIds,
    durationMin: fullMinutes,
    description:
      examId === 'CPNS'
        ? 'Kerjakan TWK 30, TIU 35, dan TKP 45 dalam satu sesi dengan timer 100 menit serta simulasi skor dan ambang batas resmi.'
        : examId === 'SMP'
          ? 'Kerjakan 12 soal dari masing-masing enam mapel SMP/MTs dalam satu sesi berwaktu 100 menit, lalu lihat analisis skor per mapel dan topik.'
          : `Kerjakan seluruh subtes ${exam.name} dalam satu sesi berwaktu, lalu lihat analisis skor per subtes dan topik.`,
    tags: [`${fullIds.length} soal`, `${fullMinutes} menit`, 'Timer', 'Analisis lengkap'],
  };
  const subjects = exam.subjects.map((subject) => {
    const qs = pickCatalogQuestions({
      examId,
      subjectId: subject.id,
      count: 15,
      rng: createRng(`subject-${subject.id}`),
    });
    const durationMin = Math.max(subject.minutes, Math.ceil(qs.length * 1));
    return {
      id: subject.id,
      kind: 'subject',
      examId,
      subjectId: subject.id,
      title: subject.name,
      code: subject.code,
      mode: 'latihan',
      featured: false,
      questionIds: qs.map((q) => q.id),
      durationMin,
      description: subject.desc,
      tags: [`${qs.length} soal`, `${durationMin} menit`, 'Pembahasan langsung'],
    };
  });
  return [full, ...subjects];
}

export function packageById(packageId) {
  for (const exam of EXAM_LIST) {
    const found = packagesForExam(exam.id).find((p) => p.id === packageId);
    if (found) return found;
  }
  return null;
}

export function makeSession({
  id = null,
  kind = 'package',
  examId = null,
  subjectId = null,
  topic = null,
  title,
  mode = 'latihan',
  questionIds,
  durationMin,
}) {
  const now = Date.now();
  const minutes = Math.max(1, Math.round(durationMin || Math.max(5, questionIds.length * 1.5)));
  return {
    id: id || newId(),
    kind,
    examId,
    subjectId,
    topic,
    title,
    mode,
    questionIds: questionIds.slice(),
    answers: {},
    flags: [],
    startedAt: now,
    deadline: now + minutes * 60 * 1000,
    durationSec: minutes * 60,
    current: 0,
  };
}

export function sessionFromPackage(pkg) {
  return makeSession({
    kind: pkg.kind,
    examId: pkg.examId,
    subjectId: pkg.subjectId,
    title: pkg.title,
    mode: pkg.mode,
    questionIds: pkg.questionIds,
    durationMin: pkg.durationMin,
  });
}

export function makeDailySession() {
  const picked = shuffleArray([
    ...pickCatalogQuestions({ examId: 'UTBK', count: 4 }),
    ...pickCatalogQuestions({ examId: 'CPNS', count: 2 }),
    ...pickCatalogQuestions({ examId: 'TKA', count: 2 }),
    ...pickCatalogQuestions({ examId: 'SMP', count: 2 }),
  ]);
  return makeSession({
    kind: 'daily',
    examId: null,
    title: 'Target harian — 10 soal campuran',
    mode: 'latihan',
    questionIds: picked.map((q) => q.id),
    durationMin: 15,
  });
}

export function makeBookmarkSession(ids) {
  const valid = ids.filter((id) => Boolean(getQuestionById(id)));
  return makeSession({
    kind: 'bookmark',
    examId: null,
    title: 'Latihan soal tersimpan',
    mode: 'latihan',
    questionIds: valid,
    durationMin: Math.max(5, Math.ceil(valid.length * 1.25)),
  });
}

export function makeTopicSession(subjectId, topic) {
  const qs = pickCatalogQuestions({ subjectId, topic, count: 20, rng: Math.random });
  if (!qs.length) return null;
  const subject = SUBJECT_BY_ID[subjectId];
  return makeSession({
    kind: 'topic',
    examId: subject?.examId || null,
    subjectId,
    topic,
    title: `Topik: ${topic}`,
    mode: 'latihan',
    questionIds: qs.map((q) => q.id),
    durationMin: Math.max(4, Math.ceil(qs.length * 1.5)),
  });
}

export function makeRetrySession(attempt, questionMap = QUESTION_BY_ID) {
  const results = computeResults(attempt, questionMap, EXAMS[attempt.examId]);
  const ids = attempt.questionIds.filter((qid) => {
    const q = questionMap[qid];
    if (!q) return false;
    const g = results.grades[qid];
    if (!g || !g.answered) return false;
    if (Array.isArray(q.scores)) return g.earned < 5;
    return !g.correct;
  });
  if (!ids.length) return null;
  return makeSession({
    kind: 'retry',
    examId: attempt.examId,
    subjectId: null,
    title: `Perbaikan: ${attempt.title}`,
    mode: 'latihan',
    questionIds: ids,
    durationMin: Math.max(5, Math.ceil(ids.length * 1.5)),
  });
}

export function makeSameSession(attempt, titleOverride = null) {
  return makeSession({
    kind: attempt.kind || 'package',
    examId: attempt.examId || null,
    subjectId: attempt.subjectId || null,
    title: titleOverride || attempt.title,
    mode: attempt.mode || 'simulasi',
    questionIds: attempt.questionIds,
    durationMin: Math.max(1, Math.round((attempt.durationSec || 900) / 60)),
  });
}

export function sessionQuestions(session) {
  return session.questionIds.map((id) => getQuestionById(id)).filter(Boolean);
}

export function remainingSeconds(session, now = Date.now()) {
  return Math.max(0, Math.ceil((session.deadline - now) / 1000));
}

export function attemptFromSession(session, { timedOut = false } = {}) {
  return {
    id: session.id || newId(),
    kind: session.kind || 'package',
    examId: session.examId || null,
    subjectId: session.subjectId || null,
    title: session.title,
    mode: session.mode,
    questionIds: session.questionIds.slice(),
    answers: { ...session.answers },
    flags: [...(session.flags || [])],
    startedAt: session.startedAt,
    finishedAt: Date.now(),
    durationSec: session.durationSec,
    timedOut,
  };
}

export function dailyProgress(state, now = new Date()) {
  const day = getDaily(state, dayKey(now));
  const answered = day.answered || 0;
  const target = DAILY_TARGET;
  return {
    answered,
    target,
    pct: Math.min(100, Math.round((answered / target) * 100)),
    remaining: Math.max(0, target - answered),
    done: answered >= target,
  };
}

/** Weak topics ordered from lowest accuracy, only topics that have been practiced. */
export function topicMastery(state) {
  const rows = Object.values(state.stats.topics || {})
    .filter((t) => t.answered > 0 && t.max > 0)
    .map((t) => ({
      ...t,
      pct: Math.round((t.earned / t.max) * 100),
    }));
  rows.sort((a, b) => a.pct - b.pct || b.answered - a.answered);
  return rows;
}

export function weakTopics(state, limit = 4) {
  return topicMastery(state)
    .filter((t) => t.pct < 80)
    .slice(0, limit);
}

/** Subject mastery rows for the stats page, in exam/subject order. */
export function subjectMastery(state) {
  const rows = [];
  const catalogCounts = totalCountBySubject();
  for (const exam of EXAM_LIST) {
    for (const subject of exam.subjects) {
      const bucket = state.stats.subjects?.[subject.id] || { answered: 0, earned: 0, max: 0 };
      const pct = bucket.max ? Math.round((bucket.earned / bucket.max) * 100) : null;
      rows.push({
        examId: exam.id,
        subjectId: subject.id,
        name: subject.name,
        code: subject.code,
        answered: bucket.answered || 0,
        total: catalogCounts[subject.id] || 0,
        max: bucket.max || 0,
        earned: bucket.earned || 0,
        pct,
      });
    }
  }
  return rows;
}

export function findAttempt(state, id) {
  return state.history.find((a) => a.id === id) || null;
}

/** CPNS scaled scores only make sense when all three SKD subjects are in the attempt. */
export function isFullCpnsAttempt(attempt) {
  if (!attempt || attempt.examId !== 'CPNS') return false;
  const needed = new Set(EXAMS.CPNS.subjects.map((s) => s.id));
  for (const qid of attempt.questionIds || []) {
    const q = getQuestionById(qid);
    if (q && needed.has(q.subject)) needed.delete(q.subject);
  }
  return needed.size === 0;
}

export function previewQuestion(q) {
  return {
    id: q.id,
    exam: q.exam,
    subject: q.subject,
    topic: q.topic,
    difficulty: q.difficulty,
  };
}

export { gradeAnswer };
