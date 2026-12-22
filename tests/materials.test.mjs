import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, EXAM_LIST, SUBJECT_BY_ID } from '../js/config.js';
import { MATERIALS } from '../js/data/materials.js';
import { pickCatalogQuestions } from '../js/data/catalog.js';
import { makeTopicSession } from '../js/sessions.js';
import { defaultState } from '../js/store.js';

function assertMaterialShape(material) {
  const subject = SUBJECT_BY_ID[material.subjectId];
  assert.ok(subject, `unknown subject ${material.subjectId}`);
  assert.equal(material.title, subject.name, `title mismatch ${material.subjectId}`);
  assert.ok(typeof material.summary === 'string' && material.summary.length > 20, `summary ${material.subjectId}`);
  assert.ok(Array.isArray(material.topics) && material.topics.length >= 4, `topics ${material.subjectId}`);
  for (const topic of material.topics) {
    assert.ok(topic.id && topic.id.startsWith(`${material.subjectId}-`), `topic id ${topic.id}`);
    assert.ok(typeof topic.title === 'string' && topic.title.length > 2, topic.id);
    assert.ok(typeof topic.summary === 'string' && topic.summary.length > 20, topic.id);
    assert.ok(Array.isArray(topic.points) && topic.points.length >= 4, `points ${topic.id}`);
    assert.ok(topic.points.every((p) => typeof p === 'string' && p.length > 8), `points content ${topic.id}`);
    assert.ok(typeof topic.example === 'string' && topic.example.length > 10, `example ${topic.id}`);
    assert.ok(typeof topic.strategy === 'string' && topic.strategy.length > 20, `strategy ${topic.id}`);
    if (topic.formula !== undefined) assert.ok(typeof topic.formula === 'string' && topic.formula.length > 0, `formula ${topic.id}`);
    assert.ok(typeof topic.practiceTopic === 'string' && topic.practiceTopic.length > 0, `practiceTopic ${topic.id}`);
    const found = pickCatalogQuestions({
      subjectId: material.subjectId,
      topic: topic.practiceTopic,
      count: 1,
      rng: () => 0.42,
    });
    assert.ok(found.length >= 1, `${material.subjectId}/${topic.practiceTopic} has no bank questions`);
  }
}

function assertExamMaterials(examId) {
  const subjects = EXAMS[examId].subjects.map((s) => s.id);
  for (const subjectId of subjects) {
    const material = MATERIALS.find((m) => m.subjectId === subjectId);
    assert.ok(material, `missing material ${subjectId}`);
    assert.equal(material.topics.length, 4, `expected 4 topics for ${subjectId}`);
    assertMaterialShape(material);
  }
}

test('UTBK materials cover seven subtests with four complete practice-linked topics each', () => {
  assertExamMaterials('UTBK');
});

test('CPNS materials cover TWK, TIU, and TKP with four complete practice-linked topics each', () => {
  assertExamMaterials('CPNS');
});

test('TKA materials cover four subjects with four complete practice-linked topics each', () => {
  assertExamMaterials('TKA');
});
