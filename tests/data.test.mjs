import test from 'node:test';
import assert from 'node:assert/strict';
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
import {
  GENERATOR_TEMPLATES,
  GENERATED_CORE_TOTAL,
  GENERATED_LAZY_TOTAL,
  buildGeneratedQuestion,
} from '../js/data/generators/index.js';
import { EXAM_LIST, EXAMS, SUBJECT_BY_ID } from '../js/config.js';
import { DIFFICULTIES, isWeighted } from '../js/quiz.js';

function assertQuestionShape(q, label = q?.id || 'unknown') {
  assert.ok(q && q.id, `missing question: ${label}`);
  assert.ok(EXAMS[q.exam], `unknown exam ${q.exam} on ${label}`);
  assert.ok(SUBJECT_BY_ID[q.subject], `unknown subject ${q.subject} on ${label}`);
  assert.equal(SUBJECT_BY_ID[q.subject].examId, q.exam, `subject/exam mismatch on ${label}`);
  assert.ok(typeof q.topic === 'string' && q.topic.length > 2, `missing topic on ${label}`);
  assert.ok(DIFFICULTIES.includes(q.difficulty), `bad difficulty on ${label}`);
  assert.ok(typeof q.stem === 'string' && q.stem.length > 5, `missing stem on ${label}`);
  assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10, `missing explanation on ${label}`);
  assert.ok(Array.isArray(q.options) && q.options.length >= 4 && q.options.length <= 5, `bad options on ${label}`);
  assert.equal(new Set(q.options).size, q.options.length, `duplicate options on ${label}`);
  for (const opt of q.options) {
    assert.ok(typeof opt === 'string' && opt.trim().length > 0, `empty option on ${label}`);
  }
  if (isWeighted(q)) {
    assert.equal(q.scores.length, q.options.length, `score count mismatch on ${label}`);
    assert.ok(q.scores.every((s) => Number.isInteger(s) && s >= 1 && s <= 5), `bad score on ${label}`);
    assert.deepEqual(
      [...q.scores].sort(),
      [1, 2, 3, 4, 5].slice(0, q.scores.length),
      `scores should be a 1..5 ordering on ${label}`,
    );
    assert.equal(q.answer, undefined, `TKP question must not have answer on ${label}`);
  } else {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length, `bad answer on ${label}`);
  }
}

test('question bank has unique ids and valid structure', () => {
  const ids = new Set();
  for (const q of QUESTIONS) {
    assert.ok(q.id && !ids.has(q.id), `duplicate or missing id: ${q.id}`);
    ids.add(q.id);
    assertQuestionShape(q);
  }
  for (const template of GENERATOR_TEMPLATES) {
    for (const seed of [76, 2500, 6000]) {
      assertQuestionShape(buildGeneratedQuestion(template.id, seed), `${template.id}#${seed}`);
    }
  }
});

test('every subject has at least 10 questions and sufficient total', () => {
  const counts = {};
  for (const q of QUESTIONS) counts[q.subject] = (counts[q.subject] || 0) + 1;
  for (const exam of Object.values(EXAMS)) {
    for (const subject of exam.subjects) {
      assert.ok((counts[subject.id] || 0) >= 10, `subject ${subject.id} has too few questions`);
    }
  }
  assert.ok(QUESTIONS.length >= 1500, `expected a substantial core bank, got ${QUESTIONS.length}`);
});

test('core bank contains the extra curated questions and 1,500 generator seeds', () => {
  const coreGenerated = QUESTIONS.filter((q) => q.source === 'generator');
  assert.equal(coreGenerated.length, GENERATED_CORE_TOTAL);
  const extra = QUESTIONS.filter((q) => q.source === 'kurasi');
  assert.equal(extra.length, 250);
  assert.equal(extra.filter((q) => q.subject === 'cpns-twk').length, 35);
  assert.equal(extra.filter((q) => q.subject === 'cpns-tkp').length, 15);
  assert.equal(extra.filter((q) => q.subject === 'tka-ing').length, 100);
  assert.equal(extra.filter((q) => q.subject === 'utbk-lbing').length, 100);
  assert.ok(extra.filter((q) => q.subject === 'cpns-twk').every((q) => /^extra-twk-\d\d$/.test(q.id)));
  assert.ok(extra.filter((q) => q.subject === 'cpns-tkp').every((q) => /^extra-tkp-\d\d$/.test(q.id)));
});

test('catalog totals match core plus lazy generator variants', () => {
  assert.equal(TOTAL_QUESTIONS, QUESTIONS.length + GENERATED_LAZY_TOTAL);
  assert.ok(TOTAL_QUESTIONS >= 100000, `catalog too small: ${TOTAL_QUESTIONS}`);
  assert.equal(TOTAL_QUESTIONS, 162599);

  const byExam = totalCountByExam();
  assert.deepEqual(Object.keys(byExam).sort(), ['CPNS', 'SMP', 'TKA', 'UTBK']);
  assert.equal(byExam.SMP, 42180);
  let examSum = 0;
  for (const exam of EXAM_LIST) {
    const coreCount = questionsByExam(exam.id).length;
    assert.ok(byExam[exam.id] > coreCount, `exam ${exam.id} should include lazy variants`);
    examSum += byExam[exam.id];
  }
  assert.equal(examSum, TOTAL_QUESTIONS);

  const bySubject = totalCountBySubject();
  let subjectSum = 0;
  for (const exam of EXAM_LIST) {
    for (const subject of exam.subjects) {
      const coreCount = questionsBySubject(subject.id).length;
      assert.ok(bySubject[subject.id] >= coreCount, `subject ${subject.id} count below core`);
      assert.ok(bySubject[subject.id] > 0, `subject ${subject.id} empty`);
      subjectSum += bySubject[subject.id];
    }
  }
  assert.equal(subjectSum, TOTAL_QUESTIONS);
  assert.ok(bySubject['cpns-twk'] >= 50, 'CPNS TWK must cover a full 30-question simulation');
  assert.ok(bySubject['cpns-tiu'] > 1000, 'CPNS TIU should include generator variants');
  assert.ok(bySubject['cpns-tkp'] > 1000, 'CPNS TKP should include generator variants');
});

test('CPNS TIU sequence explanation lists the actual differences', () => {
  const q = getQuestionById('cpns-tiu-15');
  assert.ok(q);
  for (const delta of ['+4', '+6', '+8', '+10', '+12']) {
    assert.ok(q.explanation.includes(delta), `explanation missing ${delta}: ${q.explanation}`);
  }
});

test('lazy generator lookup resolves through getQuestionById and QUESTION_BY_ID', () => {
  const id = 'gen-utbk-pk-persen-500';
  const expected = buildGeneratedQuestion('utbk-pk-persen', 500);
  assert.deepEqual(getQuestionById(id), expected);
  assert.deepEqual(QUESTION_BY_ID[id], expected);
  assertQuestionShape(getQuestionById('gen-cpns-tkp-integritas-6000'), 'lazy TKP');

  const core = QUESTIONS[0];
  assert.equal(getQuestionById(core.id), core);
  assert.equal(QUESTION_BY_ID[core.id], core);

  assert.equal(getQuestionById('gen-utbk-pk-persen-6001'), undefined);
  assert.equal(getQuestionById('gen-tidak-ada-1'), undefined);
  assert.equal(getQuestionById('tidak-ada'), undefined);
  assert.equal(QUESTION_BY_ID['tidak-ada'], undefined);
  assert.equal(QUESTION_BY_ID[Symbol.toStringTag], undefined);
});
