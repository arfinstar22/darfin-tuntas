import test from 'node:test';
import assert from 'node:assert/strict';
import { bankPage, pickCatalogQuestions } from '../js/data/catalog.js';
import { getQuestionById, QUESTIONS, TOTAL_QUESTIONS } from '../js/data/index.js';
import { createRng } from '../js/data/generators/engine.js';

test('bankPage default paginates the full catalog with interleaved core and lazy items', () => {
  const page = bankPage({});
  assert.equal(page.items.length, 12);
  assert.equal(page.coreTotal, QUESTIONS.length);
  assert.equal(page.lazyTotal, 159975);
  assert.equal(page.total, TOTAL_QUESTIONS);
  assert.equal(page.total, 162599);
  assert.equal(page.shown, 12);
  assert.equal(page.hasMore, true);
  const ids = page.items.map((q) => q.id);
  assert.equal(new Set(ids).size, 12);
  assert.ok(ids.some((id) => !id.startsWith('gen-')), 'first page must include core items');
  assert.ok(ids.some((id) => id.startsWith('gen-')), 'first page must include generator items');
  assert.ok(page.items.every((q) => getQuestionById(q.id)), 'every item must resolve');
});

test('bankPage pagination is stable and duplicate-free', () => {
  const small = bankPage({ limit: 12 });
  const big = bankPage({ limit: 36 });
  assert.equal(big.items.length, 36);
  assert.equal(new Set(big.items.map((q) => q.id)).size, 36);
  assert.deepEqual(big.items.slice(0, 12).map((q) => q.id), small.items.map((q) => q.id));
  assert.equal(big.hasMore, true);

  const zero = bankPage({ limit: 0 });
  assert.equal(zero.items.length, 0);
  assert.equal(zero.shown, 0);
  assert.equal(zero.hasMore, true);
  const last = bankPage({ subject: 'tka-ind', limit: 100 });
  assert.equal(last.items.length, 10);
  assert.equal(last.shown, 10);
  assert.equal(last.hasMore, false);
});

test('bankPage filters by exam, subject, difficulty, and rejects unknown filters', () => {
  const cpns = bankPage({ exam: 'CPNS', limit: 24 });
  assert.ok(cpns.total > 0);
  assert.equal(cpns.total, cpns.coreTotal + cpns.lazyTotal);
  assert.ok(cpns.items.every((q) => q.exam === 'CPNS'));

  const tiuSedang = bankPage({ exam: 'CPNS', subject: 'cpns-tiu', difficulty: 'sedang', limit: 24 });
  assert.ok(tiuSedang.total > 0);
  assert.ok(tiuSedang.items.every((q) => q.exam === 'CPNS' && q.subject === 'cpns-tiu' && q.difficulty === 'sedang'));

  const unknownExam = bankPage({ exam: 'XYZ' });
  assert.equal(unknownExam.total, 0);
  assert.equal(unknownExam.items.length, 0);
  const unknownSubject = bankPage({ subject: 'tidak-ada' });
  assert.equal(unknownSubject.total, 0);
  assert.equal(unknownSubject.items.length, 0);
});

test('bankPage full-text query searches core questions and template metadata', () => {
  const silogisme = bankPage({ query: 'silogisme', limit: 20 });
  assert.ok(silogisme.coreTotal > 0);
  assert.ok(silogisme.items.some((q) => !q.id.startsWith('gen-')));
  assert.equal(silogisme.total, silogisme.coreTotal + silogisme.lazyTotal);

  const peluang = bankPage({ query: 'peluang', limit: 20 });
  assert.ok(peluang.coreTotal > 0);
  assert.ok(peluang.lazyTotal > 0);
  assert.ok(peluang.items.some((q) => q.id.startsWith('gen-')));
  assert.ok(peluang.items.some((q) => !q.id.startsWith('gen-')));

  const none = bankPage({ query: 'zzzzzz' });
  assert.equal(none.total, 0);
  assert.equal(none.items.length, 0);
});

test('pickCatalogQuestions returns deterministic unique catalog questions by filter', () => {
  const first = pickCatalogQuestions({ subjectId: 'utbk-pk', count: 12, rng: createRng('x') });
  const second = pickCatalogQuestions({ subjectId: 'utbk-pk', count: 12, rng: createRng('x') });
  assert.equal(first.length, 12);
  assert.ok(first.every((q) => q.subject === 'utbk-pk'));
  assert.equal(new Set(first.map((q) => q.id)).size, 12);
  assert.ok(first.every((q) => getQuestionById(q.id)), 'picked items must resolve');
  assert.deepEqual(first.map((q) => q.id), second.map((q) => q.id));

  const twk = pickCatalogQuestions({ subjectId: 'cpns-twk', count: 15 });
  assert.equal(twk.length, 15);
  assert.ok(twk.every((q) => q.subject === 'cpns-twk'));

  const tkaInd = pickCatalogQuestions({ subjectId: 'tka-ind', count: 15 });
  assert.equal(tkaInd.length, 10);
  assert.ok(tkaInd.every((q) => q.subject === 'tka-ind'));

  const topic = pickCatalogQuestions({ subjectId: 'cpns-tiu', topic: 'Deret angka', count: 20 });
  assert.equal(topic.length, 20);
  assert.equal(new Set(topic.map((q) => q.id)).size, 20);
  assert.ok(topic.every((q) => q.subject === 'cpns-tiu' && q.topic === 'Deret angka'));

  assert.deepEqual(pickCatalogQuestions({ subjectId: 'tidak-ada', count: 5 }), []);
  assert.deepEqual(pickCatalogQuestions({ subjectId: 'utbk-pk', count: 0 }), []);
});
