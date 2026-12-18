import test from 'node:test';
import assert from 'node:assert/strict';
import {
  gradeAnswer,
  shuffleArray,
  formatTime,
  computeResults,
  isWeighted,
} from '../js/quiz.js';
import { EXAMS } from '../js/config.js';

const objective = { id: 'q1', exam: 'UTBK', subject: 'utbk-pu', options: ['a', 'b', 'c', 'd'], answer: 2 };
const weighted = {
  id: 'q2',
  exam: 'CPNS',
  subject: 'cpns-tkp',
  options: ['a', 'b', 'c', 'd', 'e'],
  scores: [1, 2, 3, 4, 5],
};

test('gradeAnswer handles objective questions', () => {
  assert.deepEqual(gradeAnswer(objective, 2), { selected: 2, answered: true, earned: 1, max: 1, correct: true });
  assert.deepEqual(gradeAnswer(objective, 1), { selected: 1, answered: true, earned: 0, max: 1, correct: false });
  assert.deepEqual(gradeAnswer(objective, null), { selected: null, answered: false, earned: 0, max: 1, correct: false });
  assert.deepEqual(gradeAnswer(objective, 99), { selected: null, answered: false, earned: 0, max: 1, correct: false });
});

test('gradeAnswer handles weighted TKP questions', () => {
  assert.equal(isWeighted(weighted), true);
  assert.deepEqual(gradeAnswer(weighted, 4), { selected: 4, answered: true, earned: 5, max: 5, correct: true });
  assert.deepEqual(gradeAnswer(weighted, 3), { selected: 3, answered: true, earned: 4, max: 5, correct: false });
  assert.deepEqual(gradeAnswer(weighted, null), { selected: null, answered: false, earned: 0, max: 5, correct: false });
});

test('formatTime formats seconds, minutes and hours', () => {
  assert.equal(formatTime(0), '00:00');
  assert.equal(formatTime(65), '01:05');
  assert.equal(formatTime(3725), '1:02:05');
  assert.equal(formatTime(-4), '00:00');
});

test('shuffleArray returns a permutation and does not mutate input', () => {
  const input = [1, 2, 3, 4, 5];
  let seed = 42;
  const rng = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const out = shuffleArray(input, rng);
  assert.deepEqual(input, [1, 2, 3, 4, 5]);
  assert.deepEqual([...out].sort((a, b) => a - b), input);
  assert.equal(out.length, input.length);
});

test('computeResults totals and CPNS scaled scores / passing grade', () => {
  const map = {
    'cpns-twk-1': { ...objective, id: 'cpns-twk-1', exam: 'CPNS', subject: 'cpns-twk', answer: 0 },
    'cpns-twk-2': { ...objective, id: 'cpns-twk-2', exam: 'CPNS', subject: 'cpns-twk', answer: 0 },
    'cpns-tiu-1': { ...objective, id: 'cpns-tiu-1', exam: 'CPNS', subject: 'cpns-tiu', answer: 1 },
    'cpns-tkp-1': { ...weighted, id: 'cpns-tkp-1' },
  };
  const source = {
    questionIds: Object.keys(map),
    answers: { 'cpns-twk-1': 0, 'cpns-twk-2': 3, 'cpns-tiu-1': 1, 'cpns-tkp-1': 4 },
  };
  const res = computeResults(source, map, EXAMS.CPNS);
  assert.equal(res.total, 4);
  assert.equal(res.answered, 4);
  assert.equal(res.correct, 3); // TKP full score counts as correct
  assert.equal(res.earned, 1 + 0 + 1 + 5);
  assert.equal(res.max, 1 + 1 + 1 + 5);
  assert.equal(res.bySubject['cpns-twk'].total, 2);
  assert.equal(res.bySubject['cpns-tkp'].earned, 5);
  // TWK: 1/2 * 150 = 75 (pass >= 65); TIU: 1/1 * 175 = 175; TKP: 5/5 * 225 = 225
  assert.equal(res.cpns.subjects['cpns-twk'].score, 75);
  assert.equal(res.cpns.subjects['cpns-twk'].pass, true);
  assert.equal(res.cpns.subjects['cpns-tiu'].score, 175);
  assert.equal(res.cpns.subjects['cpns-tkp'].score, 225);
  assert.equal(res.cpns.passed, true);
  assert.equal(res.cpns.totalScore, 475);
});

test('CPNS fails when any subject is below passing grade', () => {
  const map = {
    'cpns-twk-1': { ...objective, id: 'cpns-twk-1', exam: 'CPNS', subject: 'cpns-twk', answer: 0 },
    'cpns-tiu-1': { ...objective, id: 'cpns-tiu-1', exam: 'CPNS', subject: 'cpns-tiu', answer: 0 },
  };
  const res = computeResults(
    { questionIds: ['cpns-twk-1', 'cpns-tiu-1'], answers: { 'cpns-twk-1': 0, 'cpns-tiu-1': 2 } },
    map,
    EXAMS.CPNS,
  );
  assert.equal(res.cpns.subjects['cpns-twk'].pass, true);
  assert.equal(res.cpns.subjects['cpns-tiu'].pass, false);
  assert.equal(res.cpns.passed, false);
});

test('computeResults handles UTBK percentage without CPNS fields', () => {
  const map = { 'utbk-pu-1': { ...objective, id: 'utbk-pu-1' } };
  const res = computeResults({ questionIds: ['utbk-pu-1'], answers: {} }, map, EXAMS.UTBK);
  assert.equal(res.answered, 0);
  assert.equal(res.unanswered, 1);
  assert.equal(res.pct, 0);
  assert.equal(res.cpns, undefined);
  assert.equal(res.bySubject['utbk-pu'].total, 1);
});
