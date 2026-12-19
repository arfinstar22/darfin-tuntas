import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECT_BY_ID } from '../js/config.js';
import { DIFFICULTIES } from '../js/quiz.js';
import { createRng, makeOptions } from '../js/data/generators/engine.js';
import { utbkTemplates } from '../js/data/generators/utbk.js';
import {
  CORE_SEEDS,
  GENERATOR_TEMPLATES,
  GENERATED_TOTAL,
  GENERATED_CORE_TOTAL,
  GENERATED_LAZY_TOTAL,
  parseGeneratedId,
  buildGeneratedQuestion,
  generatedCoreQuestions,
  matchingTemplates,
} from '../js/data/generators/index.js';

function assertObjectiveShape(q, label) {
  assert.ok(q.stem && q.stem.length > 5, `missing stem: ${label}`);
  assert.ok(Array.isArray(q.options) && q.options.length === 5, `bad options: ${label}`);
  assert.equal(new Set(q.options).size, 5, `duplicate options: ${label}`);
  assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5, `bad answer: ${label}`);
  assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10, `missing explanation: ${label}`);
}

test('createRng is deterministic for numeric and string seeds', () => {
  const seq = (seed) => {
    const rng = createRng(seed);
    return [rng(), rng(), rng(), rng(), rng()];
  };
  assert.deepEqual(seq(42), seq(42));
  assert.deepEqual(seq('alpha'), seq('alpha'));
  assert.notDeepEqual(seq('alpha'), seq('beta'));
  for (const x of seq('alpha')) assert.ok(x >= 0 && x < 1);
});

test('makeOptions returns five unique shuffled options with correct answer index', () => {
  const a = makeOptions(12, [10, 11, 13, 14, 15], createRng(1));
  assert.equal(a.options.length, 5);
  assert.equal(new Set(a.options).size, 5);
  assert.equal(a.options[a.answer], '12');
  assert.deepEqual(
    [...a.options].sort((x, y) => Number(x) - Number(y)),
    ['10', '11', '12', '13', '14'],
  );
  const b = makeOptions(12, [10, 11, 13, 14], createRng(99));
  assert.notDeepEqual(a.options, b.options);
  assert.throws(() => makeOptions(12, [12, 12, 12, 13], createRng(1)), /5 opsi unik/);
});

test('UTBK templates have valid metadata and deterministic unique variants', () => {
  assert.equal(utbkTemplates.length, 9);
  for (const template of utbkTemplates) {
    const subject = SUBJECT_BY_ID[template.subject];
    assert.ok(subject, `unknown subject ${template.subject}`);
    assert.equal(subject.examId, 'UTBK');
    assert.ok(DIFFICULTIES.includes(template.difficulty), `bad difficulty ${template.id}`);
    assert.ok(template.topic && template.topic.length > 2, `missing topic ${template.id}`);
    assert.equal(template.count, 6000, `count mismatch ${template.id}`);
    assert.ok(Array.isArray(template.keywords) && template.keywords.length > 0, `missing keywords ${template.id}`);

    const stems = new Set();
    for (let seed = 1; seed <= 150; seed++) {
      const q = template.make(seed);
      assertObjectiveShape(q, `${template.id}#${seed}`);
      assert.ok(!stems.has(q.stem), `duplicate stem ${template.id}#${seed}: ${q.stem}`);
      stems.add(q.stem);
    }
    assert.deepEqual(template.make(1), template.make(1));
    assert.notDeepEqual(template.make(1), template.make(2));
  }
});

function assertGeneratedShape(q, label) {
  assert.ok(q.id && q.exam && q.subject && q.topic, `missing metadata: ${label}`);
  assert.ok(SUBJECT_BY_ID[q.subject], `unknown subject: ${label}`);
  assert.equal(SUBJECT_BY_ID[q.subject].examId, q.exam, `exam mismatch: ${label}`);
  assert.ok(DIFFICULTIES.includes(q.difficulty), `bad difficulty: ${label}`);
  assert.equal(q.source, 'generator', `bad source: ${label}`);
  assert.ok(typeof q.stem === 'string' && q.stem.length > 5, `missing stem: ${label}`);
  assert.ok(Array.isArray(q.options) && q.options.length === 5, `bad options: ${label}`);
  assert.equal(new Set(q.options).size, 5, `duplicate options: ${label}`);
  assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10, `missing explanation: ${label}`);
  if (Array.isArray(q.scores)) {
    assert.equal(q.scores.length, 5, `score count: ${label}`);
    assert.deepEqual([...q.scores].sort(), [1, 2, 3, 4, 5], `score permutation: ${label}`);
    assert.equal(q.answer, undefined, `TKP must not have answer: ${label}`);
  } else {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5, `bad answer: ${label}`);
  }
}

test('generator catalog totals match the 27 x 6000 plan and cover all exams', () => {
  assert.equal(CORE_SEEDS, 75);
  assert.equal(GENERATOR_TEMPLATES.length, 27);
  assert.equal(GENERATED_TOTAL, 162000);
  assert.equal(GENERATED_CORE_TOTAL, 2025);
  assert.equal(GENERATED_LAZY_TOTAL, 159975);
  const exams = new Set();
  for (const t of GENERATOR_TEMPLATES) {
    assert.equal(t.count, 6000, `count ${t.id}`);
    const subject = SUBJECT_BY_ID[t.subject];
    assert.ok(subject, `unknown subject ${t.subject}`);
    exams.add(subject.examId);
    assert.ok(t.topic && t.topic.length > 2, `topic ${t.id}`);
    assert.ok(DIFFICULTIES.includes(t.difficulty), `difficulty ${t.id}`);
  }
  assert.deepEqual([...exams].sort(), ['CPNS', 'SMP', 'TKA', 'UTBK']);
  const core = generatedCoreQuestions();
  assert.equal(core.length, 2025);
  assert.equal(new Set(core.map((q) => q.id)).size, 2025);
});

test('buildGeneratedQuestion and parseGeneratedId handle valid, lazy, and invalid ids', () => {
  const seeded = buildGeneratedQuestion('utbk-pk-persen', 500);
  assertGeneratedShape(seeded, 'utbk-pk-persen#500');
  assert.equal(seeded.id, 'gen-utbk-pk-persen-500');
  assert.deepEqual(buildGeneratedQuestion('utbk-pk-persen', 500), seeded);
  assert.deepEqual(parseGeneratedId('gen-utbk-pk-persen-500'), { templateId: 'utbk-pk-persen', seed: 500 });
  assert.deepEqual(parseGeneratedId('gen-cpns-tkp-integritas-6000'), { templateId: 'cpns-tkp-integritas', seed: 6000 });
  assert.equal(parseGeneratedId('utbk-pk-persen-500'), null);
  assert.equal(parseGeneratedId('gen-utbk-pk-persen-0'), null);
  assert.equal(parseGeneratedId('gen-utbk-pk-persen-6001'), null);
  assert.equal(parseGeneratedId('gen-tidak-ada-5'), null);
  assert.equal(buildGeneratedQuestion('utbk-pk-persen', 0), null);
  assert.equal(buildGeneratedQuestion('utbk-pk-persen', 6001), null);
  assert.equal(buildGeneratedQuestion('utbk-pk-persen', 1.5), null);
  assert.equal(buildGeneratedQuestion('tidak-ada', 10), null);
});

test('every generator template has valid unique variants and TKP uses weighted scores', () => {
  for (const t of GENERATOR_TEMPLATES) {
    const stems = new Set();
    for (let seed = 1; seed <= 150; seed++) {
      const q = buildGeneratedQuestion(t.id, seed);
      assertGeneratedShape(q, `${t.id}#${seed}`);
      assert.equal(q.id, `gen-${t.id}-${seed}`);
      assert.ok(!stems.has(q.stem), `duplicate stem ${t.id}#${seed}`);
      stems.add(q.stem);
    }
    for (const seed of [75, 76, 500, 6000]) {
      assertGeneratedShape(buildGeneratedQuestion(t.id, seed), `${t.id}#${seed}`);
    }
    if (t.subject === 'cpns-tkp') {
      for (const seed of [1, 100, 6000]) {
        const q = buildGeneratedQuestion(t.id, seed);
        assert.ok(Array.isArray(q.scores), `TKP must be weighted ${t.id}#${seed}`);
      }
    }
  }
});

test('matchingTemplates filters by exam, subject, difficulty, topic, and query', () => {
  assert.equal(matchingTemplates({ examId: 'UTBK' }).length, 9);
  assert.equal(matchingTemplates({ examId: 'TKA' }).length, 5);
  assert.equal(matchingTemplates({ examId: 'CPNS' }).length, 6);
  assert.equal(matchingTemplates({ examId: 'SMP' }).length, 7);
  const sedang = matchingTemplates({ subjectId: 'cpns-tiu', difficulty: 'sedang' }).map((t) => t.id);
  assert.deepEqual(sedang.sort(), ['cpns-tiu-deret', 'cpns-tiu-perbandingan']);
  assert.deepEqual(matchingTemplates({ topic: 'Deret angka' }).map((t) => t.id), ['cpns-tiu-deret']);
  assert.ok(matchingTemplates({ query: 'INTEGRITAS' }).some((t) => t.id === 'cpns-tkp-integritas'));
  assert.equal(matchingTemplates({ query: 'tidak-ada-kata-ini' }).length, 0);
});
