import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, EXAM_LIST, SUBJECT_BY_ID } from '../js/config.js';
import { MATERIALS } from '../js/data/materials.js';
import { pickCatalogQuestions } from '../js/data/catalog.js';
import { makeTopicSession } from '../js/sessions.js';
import { defaultState } from '../js/store.js';
import { renderMateri } from '../js/views/materials.js';
import { renderHome } from '../js/views/home.js';
import { esc } from '../js/ui.js';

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

test('materials cover all 20 subjects in order with 80 unique topics and working topic sessions', () => {
  const expected = EXAM_LIST.flatMap((exam) => exam.subjects.map((subject) => subject.id));
  assert.deepEqual(MATERIALS.map((m) => m.subjectId), expected);
  const ids = new Set();
  let total = 0;
  for (const material of MATERIALS) {
    assert.equal(material.topics.length, 4, material.subjectId);
    assertMaterialShape(material);
    for (const topic of material.topics) {
      assert.ok(!ids.has(topic.id), `duplicate topic id ${topic.id}`);
      ids.add(topic.id);
      total++;
      const session = makeTopicSession(material.subjectId, topic.practiceTopic);
      assert.ok(session, `topic session missing for ${material.subjectId}/${topic.practiceTopic}`);
      assert.ok(session.questionIds.length >= 1, `empty topic session for ${topic.id}`);
    }
  }
  assert.equal(total, 80);
});

test('renderMateri supports all-materials, exam filter, subject detail, strategy, and not-found', () => {
  const state = defaultState();
  const all = renderMateri(state, '');
  assert.ok(all.includes('Materi lengkap semua ujian'));
  for (const exam of EXAM_LIST) {
    assert.ok(all.includes(`href="#/materi/${exam.id}"`), `missing exam filter ${exam.id}`);
  }
  for (const material of MATERIALS) {
    assert.ok(all.includes(`href="#/materi/${material.subjectId}"`), `missing detail link ${material.subjectId}`);
  }
  for (const exam of EXAM_LIST) {
    const filtered = renderMateri(state, exam.id);
    for (const subject of exam.subjects) {
      assert.ok(filtered.includes(`href="#/materi/${subject.id}"`), `${exam.id} missing ${subject.id}`);
    }
    for (const other of EXAM_LIST.filter((item) => item.id !== exam.id)) {
      for (const subject of other.subjects) {
        assert.ok(!filtered.includes(`href="#/materi/${subject.id}"`), `${exam.id} leaks ${subject.id}`);
      }
    }
  }
  for (const material of MATERIALS) {
    const subject = SUBJECT_BY_ID[material.subjectId];
    const examId = subject.examId;
    const detail = renderMateri(state, material.subjectId);
    assert.ok(detail.includes(esc(material.title)), `detail title ${material.subjectId}`);
    assert.ok(detail.includes(`data-action="start-package"`));
    assert.ok(detail.includes(`data-package="${material.subjectId}"`));
    assert.ok(detail.includes(`#/tryout/${examId}`), `tryout link ${material.subjectId}`);
    for (const topic of material.topics) {
      assert.ok(detail.includes(esc(topic.title)), `missing topic ${topic.id}`);
      assert.ok(detail.includes('data-action="start-topic"'));
      assert.ok(detail.includes(`data-topic="${esc(topic.practiceTopic)}"`), `missing practice topic ${topic.id}`);
      assert.ok(detail.includes(esc(topic.strategy)), `missing strategy ${topic.id}`);
      assert.ok(detail.includes('materi-strategy'));
    }
  }
  assert.ok(renderMateri(state, 'tidak-ada').includes('Halaman tidak ditemukan'));
});

test('home page teases materials for all four exams and copy no longer says SMP-only', async () => {
  const { readFile } = await import('node:fs/promises');
  const html = renderHome(defaultState());
  for (const exam of EXAM_LIST) {
    assert.ok(html.includes(`href="#/materi/${exam.id}"`), `home missing material link ${exam.id}`);
  }
  assert.ok(html.includes('Materi lengkap empat ujian'));
  assert.ok(!html.includes('Materi SMP/MTs'));
  assert.ok(!html.includes('materi SMP'));
  const root = new URL('../', import.meta.url);
  const [index, manifest] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('manifest.webmanifest', root), 'utf8'),
  ]);
  for (const text of [index, manifest]) {
    assert.ok(/materi semua ujian/i.test(text), 'missing all-exam material copy');
    assert.ok(!/materi SMP/i.test(text), 'SMP-only material copy remains');
  }
});
