import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, EXAM_LIST, DAILY_TARGET } from '../js/config.js';
import {
  QUESTIONS,
  QUESTION_BY_ID,
  TOTAL_QUESTIONS,
  getQuestionById,
  questionsByExam,
  questionsBySubject,
  totalCountByExam,
  totalCountBySubject,
} from '../js/data/index.js';
import { computeResults } from '../js/quiz.js';
import {
  countQuestionsByExam,
  examDurationMinutes,
  packagesForExam,
  packageById,
  makeSession,
  sessionFromPackage,
  makeDailySession,
  makeBookmarkSession,
  makeTopicSession,
  makeRetrySession,
  makeSameSession,
  remainingSeconds,
  attemptFromSession,
  dailyProgress,
  topicMastery,
  weakTopics,
  subjectMastery,
  isFullCpnsAttempt,
  sessionQuestions,
} from '../js/sessions.js';

const FULL_SECTION_COUNTS = {
  CPNS: { 'cpns-twk': 30, 'cpns-tiu': 35, 'cpns-tkp': 45 },
  UTBK: {
    'utbk-pu': 12,
    'utbk-ppu': 12,
    'utbk-pbm': 12,
    'utbk-pk': 12,
    'utbk-lbi': 12,
    'utbk-lbing': 12,
    'utbk-pm': 12,
  },
  TKA: { 'tka-mat': 10, 'tka-ind': 10, 'tka-ing': 10, 'tka-pen': 10 },
  SMP: {
    'smp-mat': 12,
    'smp-ind': 12,
    'smp-ing': 12,
    'smp-ipa': 12,
    'smp-ips': 12,
    'smp-ppkn': 12,
  },
};
const FULL_TOTALS = { CPNS: 110, UTBK: 84, TKA: 40, SMP: 72 };

test('question counts and exam durations match the configured catalog', () => {
  const counts = countQuestionsByExam();
  assert.deepEqual(counts, totalCountByExam());
  assert.ok(TOTAL_QUESTIONS >= 100000, `catalog too small: ${TOTAL_QUESTIONS}`);
  for (const exam of EXAM_LIST) {
    assert.ok(counts[exam.id] > questionsByExam(exam.id).length, `exam ${exam.id} should include lazy variants`);
  }
  assert.equal(examDurationMinutes('CPNS'), 100);
  assert.equal(examDurationMinutes('UTBK'), EXAMS.UTBK.subjects.reduce((s, x) => s + x.minutes, 0));
  assert.equal(examDurationMinutes('TKA'), EXAMS.TKA.subjects.reduce((s, x) => s + x.minutes, 0));
  assert.equal(examDurationMinutes('SMP'), 100);
});

test('packagesForExam builds full simulations and ≤15-question subject packages from the catalog', () => {
  for (const exam of EXAM_LIST) {
    const packages = packagesForExam(exam.id);
    assert.equal(packages.length, exam.subjects.length + 1);
    const [full, ...subjects] = packages;
    assert.equal(full.id, `${exam.id}-full`);
    assert.equal(full.kind, 'package');
    assert.equal(full.mode, 'simulasi');
    assert.equal(full.featured, true);
    assert.equal(full.durationMin, examDurationMinutes(exam.id));
    assert.equal(full.questionIds.length, FULL_TOTALS[exam.id]);
    assert.equal(new Set(full.questionIds).size, full.questionIds.length);
    assert.ok(full.questionIds.every((id) => getQuestionById(id)), 'all full-simulation ids must resolve');
    assert.ok(full.tags.includes(`${FULL_TOTALS[exam.id]} soal`));

    const sectionCounts = {};
    for (const id of full.questionIds) {
      const q = getQuestionById(id);
      sectionCounts[q.subject] = (sectionCounts[q.subject] || 0) + 1;
    }
    for (const subject of exam.subjects) {
      assert.equal(sectionCounts[subject.id], FULL_SECTION_COUNTS[exam.id][subject.id], `${exam.id}/${subject.id}`);
    }

    assert.equal(subjects.length, exam.subjects.length);
    for (const pkg of subjects) {
      const subject = exam.subjects.find((s) => s.id === pkg.subjectId);
      assert.ok(subject, `unknown subject package ${pkg.id}`);
      assert.equal(pkg.kind, 'subject');
      assert.equal(pkg.mode, 'latihan');
      assert.ok(pkg.questionIds.length >= 1 && pkg.questionIds.length <= 15, `${pkg.id} length`);
      assert.equal(new Set(pkg.questionIds).size, pkg.questionIds.length, `${pkg.id} duplicate ids`);
      assert.ok(pkg.questionIds.every((id) => getQuestionById(id)), `${pkg.id} must resolve`);
      for (const id of pkg.questionIds) {
        assert.equal(getQuestionById(id).subject, subject.id, `${pkg.id} subject mismatch`);
      }
      assert.ok(pkg.durationMin >= subject.minutes, `${pkg.id} duration`);
      assert.ok(pkg.tags.includes(`${pkg.questionIds.length} soal`));
    }

    const again = packagesForExam(exam.id);
    assert.deepEqual(again.map((p) => p.questionIds), packages.map((p) => p.questionIds), 'packages are deterministic');
  }
  assert.equal(packagesForExam('UNKNOWN').length, 0);
  assert.equal(packageById('CPNS-full').questionIds.length, 110);
  assert.equal(packageById('CPNS-full').durationMin, 100);
  assert.equal(packageById('utbk-ppu').subjectId, 'utbk-ppu');
  assert.equal(packageById('nope'), null);
});

test('SMP packages include a 72-question 100-minute simulation and six 15-question subject packages', () => {
  const packages = packagesForExam('SMP');
  assert.equal(packages.length, 7);
  const full = packages[0];
  assert.equal(full.id, 'SMP-full');
  assert.equal(full.questionIds.length, 72);
  assert.equal(full.durationMin, 100);
  for (const subject of EXAMS.SMP.subjects) {
    const count = full.questionIds.filter((id) => getQuestionById(id).subject === subject.id).length;
    assert.equal(count, 12, subject.id);
    const pkg = packages.find((p) => p.id === subject.id);
    assert.ok(pkg, `missing package ${subject.id}`);
    assert.equal(pkg.kind, 'subject');
    assert.equal(pkg.questionIds.length, 15, subject.id);
  }
});

test('CPNS full simulation scores 550 when every answer is correct', () => {
  const pkg = packageById('CPNS-full');
  assert.equal(pkg.questionIds.length, 110);
  const answers = {};
  for (const id of pkg.questionIds) {
    const q = getQuestionById(id);
    answers[id] = Array.isArray(q.scores) ? q.scores.indexOf(5) : q.answer;
  }
  const results = computeResults({ questionIds: pkg.questionIds, answers }, QUESTION_BY_ID, EXAMS.CPNS);
  assert.equal(results.cpns.totalScore, 550);
  assert.equal(results.cpns.passed, true);
  for (const subject of EXAMS.CPNS.subjects) {
    assert.equal(results.cpns.subjects[subject.id].score, subject.officialMax, subject.id);
    assert.equal(results.cpns.subjects[subject.id].pass, true, subject.id);
  }
  assert.equal(results.cpns.subjects['cpns-twk'].total, 30);
  assert.equal(results.cpns.subjects['cpns-tiu'].total, 35);
  assert.equal(results.cpns.subjects['cpns-tkp'].total, 45);
});

test('sessionFromPackage copies package settings into a timed session', () => {
  const pkg = packageById('CPNS-full');
  const before = Date.now();
  const session = sessionFromPackage(pkg);
  const after = Date.now();
  assert.equal(session.kind, 'package');
  assert.equal(session.examId, 'CPNS');
  assert.equal(session.mode, 'simulasi');
  assert.deepEqual(session.questionIds, pkg.questionIds);
  assert.equal(session.questionIds.length, 110);
  assert.equal(session.durationSec, 6000);
  assert.ok(session.deadline >= before + 6000 * 1000 && session.deadline <= after + 6000 * 1000);
  assert.deepEqual(session.answers, {});
  assert.equal(session.current, 0);
  assert.equal(sessionQuestions(session).length, 110);
});

test('makeDailySession picks 10 unique catalog questions across four exams', () => {
  const session = makeDailySession();
  assert.equal(session.kind, 'daily');
  assert.equal(session.examId, null);
  assert.equal(session.mode, 'latihan');
  assert.equal(session.questionIds.length, 10);
  assert.equal(new Set(session.questionIds).size, 10);
  assert.equal(session.durationSec, 15 * 60);
  assert.ok(session.questionIds.every((id) => getQuestionById(id)), 'daily ids must resolve');
  const counts = { UTBK: 0, CPNS: 0, TKA: 0, SMP: 0 };
  for (const id of session.questionIds) counts[getQuestionById(id).exam]++;
  assert.equal(counts.UTBK, 4);
  assert.equal(counts.CPNS, 2);
  assert.equal(counts.TKA, 2);
  assert.equal(counts.SMP, 2);
});

test('bookmark and topic sessions filter question ids safely, including lazy generator ids', () => {
  const lazyId = 'gen-utbk-pk-persen-500';
  const coreId = QUESTIONS[0].id;
  const bm = makeBookmarkSession([lazyId, coreId, 'does-not-exist']);
  assert.equal(bm.kind, 'bookmark');
  assert.deepEqual(bm.questionIds, [lazyId, coreId]);
  assert.ok(bm.durationSec >= 5 * 60);
  assert.equal(sessionQuestions(bm).length, 2);
  assert.equal(sessionQuestions(bm)[0].subject, 'utbk-pk');

  assert.equal(makeTopicSession('utbk-pu', 'Topik yang tidak ada'), null);
  const topicSession = makeTopicSession('utbk-pu', 'Pola bilangan');
  assert.ok(topicSession);
  assert.equal(topicSession.kind, 'topic');
  assert.equal(topicSession.subjectId, 'utbk-pu');
  assert.equal(topicSession.examId, 'UTBK');
  assert.ok(topicSession.questionIds.length >= 1 && topicSession.questionIds.length <= 20);
  const topicQuestions = sessionQuestions(topicSession);
  assert.equal(topicQuestions.length, topicSession.questionIds.length);
  assert.ok(topicQuestions.every((q) => q.subject === 'utbk-pu' && q.topic === 'Pola bilangan'));
  const coreIds = new Set(QUESTIONS.map((q) => q.id));
  assert.ok(topicSession.questionIds.some((id) => coreIds.has(id)), 'core questions for the topic must be included');
  assert.ok(topicSession.questionIds.some((id) => !coreIds.has(id)), 'generator variants fill the topic session');

  const coreOnly = makeTopicSession('utbk-pu', 'Silogisme');
  assert.ok(coreOnly);
  assert.ok(coreOnly.questionIds.includes('utbk-pu-02'));
  assert.ok(coreOnly.questionIds.length >= 1 && coreOnly.questionIds.length <= 20);
});

test('lazy generator ids resolve in retry sessions and session lookup', () => {
  const lazy = getQuestionById('gen-utbk-pk-persen-500');
  const wrong = (lazy.answer + 1) % lazy.options.length;
  const attempt = {
    id: 'att-lazy',
    examId: 'UTBK',
    title: 'Latihan lazy',
    mode: 'latihan',
    questionIds: [lazy.id],
    answers: { [lazy.id]: wrong },
    startedAt: 1000,
    finishedAt: 2000,
    durationSec: 300,
  };
  const retry = makeRetrySession(attempt, QUESTION_BY_ID);
  assert.deepEqual(retry.questionIds, [lazy.id]);
  const session = makeSession({
    id: 's-lazy',
    kind: 'retry',
    examId: 'UTBK',
    title: retry.title,
    mode: 'latihan',
    questionIds: retry.questionIds,
    durationMin: 5,
  });
  assert.equal(sessionQuestions(session)[0].id, lazy.id);
  assert.equal(sessionQuestions(session)[0].stem, lazy.stem);
});

test('makeRetrySession keeps only answered questions that were not fully correct', () => {
  const objective = questionsBySubject('utbk-pu').find((q) => !Array.isArray(q.scores));
  const wrongChoice = (objective.answer + 1) % objective.options.length;
  const others = questionsBySubject('utbk-pu').filter((q) => q.id !== objective.id && !Array.isArray(q.scores));
  const skipped = others[0];
  const tkp = questionsBySubject('cpns-tkp')[0];
  const fullTkpIndex = tkp.scores.findIndex((s) => s === 5);
  const lowTkpIndex = tkp.scores.findIndex((s) => s < 5);

  const attempt = {
    id: 'att-1',
    examId: null,
    title: 'Latihan campuran',
    mode: 'latihan',
    questionIds: [objective.id, skipped.id, tkp.id],
    answers: { [objective.id]: wrongChoice, [tkp.id]: lowTkpIndex },
    startedAt: 1000,
    finishedAt: 2000,
    durationSec: 900,
  };
  const retry = makeRetrySession(attempt, QUESTION_BY_ID);
  assert.equal(retry.kind, 'retry');
  assert.match(retry.title, /^Perbaikan: Latihan campuran$/);
  assert.deepEqual(retry.questionIds, [objective.id, tkp.id]);
  assert.ok(retry.durationSec >= 5 * 60);

  // Same attempt with the objective answered correctly: only the partial TKP stays.
  const retryTkp = makeRetrySession(
    { ...attempt, answers: { ...attempt.answers, [objective.id]: objective.answer } },
    QUESTION_BY_ID,
  );
  assert.deepEqual(retryTkp.questionIds, [tkp.id]);

  // Fully correct TKP + correct objective + skipped question: nothing to retry.
  const clean = makeRetrySession(
    {
      ...attempt,
      questionIds: [objective.id, tkp.id],
      answers: { [objective.id]: objective.answer, [tkp.id]: fullTkpIndex },
    },
    QUESTION_BY_ID,
  );
  assert.equal(clean, null);
});

test('makeSameSession repeats the same questions and duration', () => {
  const attempt = {
    id: 'att-2',
    kind: 'subject',
    examId: 'UTBK',
    subjectId: 'utbk-pu',
    title: 'Penalaran Umum',
    mode: 'latihan',
    questionIds: ['utbk-pu-01', 'utbk-pu-02'],
    durationSec: 18 * 60,
  };
  const session = makeSameSession(attempt);
  assert.equal(session.kind, 'subject');
  assert.equal(session.mode, 'latihan');
  assert.deepEqual(session.questionIds, attempt.questionIds);
  assert.equal(session.durationSec, 18 * 60);
  assert.equal(session.title, 'Penalaran Umum');
});

test('remainingSeconds and attemptFromSession handle expiry and snapshot answers', () => {
  const now = 1_000_000;
  const session = { deadline: now + 90_500 };
  assert.equal(remainingSeconds(session, now), 91);
  assert.equal(remainingSeconds({ deadline: now - 10 }, now), 0);

  const active = makeSession({
    id: 's1',
    kind: 'package',
    examId: 'UTBK',
    title: 'Tes',
    mode: 'simulasi',
    questionIds: ['utbk-pu-01'],
    durationMin: 5,
  });
  active.answers['utbk-pu-01'] = 2;
  active.flags.push('utbk-pu-01');
  const attempt = attemptFromSession(active, { timedOut: true });
  assert.equal(attempt.id, 's1');
  assert.equal(attempt.timedOut, true);
  assert.deepEqual(attempt.answers, { 'utbk-pu-01': 2 });
  assert.notEqual(attempt.answers, active.answers);
  assert.deepEqual(attempt.flags, ['utbk-pu-01']);
  assert.equal(attempt.durationSec, 300);
});

test('dailyProgress reports answered, percentage and completion', () => {
  const now = new Date(2026, 11, 18, 9, 30);
  const empty = { stats: { daily: {} } };
  const p0 = dailyProgress(empty, now);
  assert.equal(p0.answered, 0);
  assert.equal(p0.target, DAILY_TARGET);
  assert.equal(p0.pct, 0);
  assert.equal(p0.remaining, DAILY_TARGET);
  assert.equal(p0.done, false);

  const partial = { stats: { daily: { '2026-12-18': { answered: 4 } } } };
  const p1 = dailyProgress(partial, now);
  assert.equal(p1.answered, 4);
  assert.equal(p1.pct, 40);
  assert.equal(p1.remaining, 6);
  assert.equal(p1.done, false);

  const done = { stats: { daily: { '2026-12-18': { answered: 12 } } } };
  const p2 = dailyProgress(done, now);
  assert.equal(p2.pct, 100);
  assert.equal(p2.remaining, 0);
  assert.equal(p2.done, true);
});

test('topicMastery sorts weakest topics and weakTopics filters below 80%', () => {
  const state = {
    stats: {
      topics: {
        'utbk-pu::A': { subject: 'utbk-pu', topic: 'A', answered: 2, earned: 5, max: 5 },
        'utbk-pu::B': { subject: 'utbk-pu', topic: 'B', answered: 4, earned: 2, max: 4 },
        'utbk-pu::C': { subject: 'utbk-pu', topic: 'C', answered: 0, earned: 0, max: 0 },
        'utbk-pu::D': { subject: 'utbk-pu', topic: 'D', answered: 3, earned: 3, max: 6 },
      },
    },
  };
  const rows = topicMastery(state);
  assert.deepEqual(rows.map((r) => [r.topic, r.pct]), [['B', 50], ['D', 50], ['A', 100]]);
  assert.equal(rows[0].answered, 4); // tie on pct sorted by more answered first
  assert.deepEqual(weakTopics(state, 2).map((r) => r.topic), ['B', 'D']);
  assert.deepEqual(weakTopics(state, 1).map((r) => r.topic), ['B']);
});

test('subjectMastery lists all subjects in exam order with catalog totals', () => {
  const state = {
    stats: {
      subjects: {
        'utbk-pu': { answered: 5, earned: 3, max: 4, correct: 3 },
        'cpns-tkp': { answered: 2, earned: 8, max: 10, correct: 1 },
      },
    },
  };
  const rows = subjectMastery(state);
  const catalogCounts = totalCountBySubject();
  assert.equal(rows.length, EXAM_LIST.reduce((sum, e) => sum + e.subjects.length, 0));
  assert.equal(rows[0].subjectId, 'utbk-pu');
  assert.equal(rows[0].pct, 75);
  assert.equal(rows[0].total, catalogCounts['utbk-pu']);
  assert.ok(rows[0].total > 1000);
  const tkp = rows.find((r) => r.subjectId === 'cpns-tkp');
  assert.equal(tkp.pct, 80);
  assert.equal(tkp.answered, 2);
  assert.equal(tkp.total, catalogCounts['cpns-tkp']);
  const unpractised = rows.find((r) => r.subjectId === 'tka-mat');
  assert.equal(unpractised.pct, null);
  assert.equal(unpractised.answered, 0);
  assert.equal(unpractised.total, catalogCounts['tka-mat']);
  assert.ok(unpractised.total > 1000);
});

test('isFullCpnsAttempt requires all three CPNS subjects, including lazy generator ids', () => {
  const twk = questionsBySubject('cpns-twk')[0].id;
  const tiu = questionsBySubject('cpns-tiu')[0].id;
  const tkp = questionsBySubject('cpns-tkp')[0].id;
  const tiuLazy = 'gen-cpns-tiu-deret-500';
  const tkpLazy = 'gen-cpns-tkp-integritas-6000';
  assert.equal(isFullCpnsAttempt({ examId: 'CPNS', questionIds: [twk, tiu, tkp] }), true);
  assert.equal(isFullCpnsAttempt({ examId: 'CPNS', questionIds: [twk, tiuLazy, tkpLazy] }), true);
  assert.equal(isFullCpnsAttempt({ examId: 'CPNS', questionIds: [twk, twk] }), false);
  assert.equal(isFullCpnsAttempt({ examId: 'CPNS', questionIds: [twk, tiu] }), false);
  assert.equal(isFullCpnsAttempt({ examId: null, questionIds: [twk, tiu, tkp] }), false);
  assert.equal(isFullCpnsAttempt(null), false);
});
