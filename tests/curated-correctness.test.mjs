import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, SUBJECT_BY_ID } from '../js/config.js';
import { DIFFICULTIES } from '../js/quiz.js';
import { QUESTIONS } from '../js/data/index.js';

const CURATED = QUESTIONS.filter((q) => q.source !== 'generator');
const fmtId = (n) => String(n).replace(/\B(?=(?:\d{3})+(?!\d))/g, '.');

function parseIdNumber(text, label) {
  const match = String(text).replaceAll('−', '-').match(/-?\d[\d.]*(?:,\d+)?/);
  assert.ok(match, `cannot parse number from "${text}" (${label})`);
  return Number(match[0].replaceAll('.', '').replace(',', '.'));
}

function assertKeyText(q, expected, label, explanationNeedle = null) {
  const matches = q.options.flatMap((option, index) => (option === expected ? [index] : []));
  assert.equal(matches.length, 1, `expected option "${expected}" must appear once (${label}): ${JSON.stringify(q.options)}`);
  assert.equal(q.answer, matches[0], `answer index does not point to "${expected}" (${label})`);
  if (explanationNeedle) {
    assert.ok(q.explanation.includes(explanationNeedle), `explanation missing "${explanationNeedle}" (${label}): ${q.explanation}`);
  }
}

const ORACLES = {};

test('all 599 curated questions satisfy structural invariants', () => {
  assert.equal(CURATED.length, 599);
  assert.equal(new Set(CURATED.map((q) => q.id)).size, 599, 'duplicate curated id');
  for (const q of CURATED) {
    assert.ok(EXAMS[q.exam], `unknown exam on ${q.id}`);
    assert.ok(SUBJECT_BY_ID[q.subject], `unknown subject on ${q.id}`);
    assert.equal(SUBJECT_BY_ID[q.subject].examId, q.exam, `subject/exam mismatch on ${q.id}`);
    assert.ok(DIFFICULTIES.includes(q.difficulty), `bad difficulty on ${q.id}`);
    assert.ok(typeof q.topic === 'string' && q.topic.length > 2, `bad topic on ${q.id}`);
    assert.ok(typeof q.stem === 'string' && q.stem.length > 5, `bad stem on ${q.id}`);
    assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10, `bad explanation on ${q.id}`);
    assert.equal(q.options.length, 5, `options count on ${q.id}`);
    assert.equal(new Set(q.options).size, 5, `duplicate options on ${q.id}`);
    assert.ok(q.options.every((option) => typeof option === 'string' && option.trim()), `empty option on ${q.id}`);
    if (Array.isArray(q.scores)) {
      assert.equal(q.answer, undefined, `weighted question has answer on ${q.id}`);
      assert.deepEqual([...q.scores].sort(), [1, 2, 3, 4, 5], `weighted scores invalid on ${q.id}`);
    } else {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5, `bad answer on ${q.id}`);
    }
    if (/(paragraf|teks|bacaan|kutipan)\s+(tersebut|berikut|di atas|di bawah)/i.test(q.stem)) {
      assert.ok(typeof q.passage === 'string' && q.passage.length > 0, `passage missing on ${q.id}`);
    }
  }
});
