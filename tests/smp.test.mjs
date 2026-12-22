import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, SUBJECT_BY_ID } from '../js/config.js';
import { QUESTIONS, questionsByExam, questionsBySubject, getQuestionById } from '../js/data/index.js';
import { DIFFICULTIES } from '../js/quiz.js';
import { buildGeneratedQuestion, matchingTemplates } from '../js/data/generators/index.js';
import { pickCatalogQuestions } from '../js/data/catalog.js';
import { MATERIALS } from '../js/data/materials.js';
import { renderMateri } from '../js/views/materials.js';

const SMP_SUBJECTS = ['smp-mat', 'smp-ind', 'smp-ing', 'smp-ipa', 'smp-ips', 'smp-ppkn'];

test('SMP exam is configured with six subjects', () => {
  assert.ok(EXAMS.SMP, 'EXAMS.SMP missing');
  assert.equal(EXAMS.SMP.name, 'SMP/MTs');
  assert.equal(EXAMS.SMP.short, 'SMP');
  assert.equal(EXAMS.SMP.scoring, 'persen');
  assert.deepEqual(EXAMS.SMP.subjects.map((s) => s.id), SMP_SUBJECTS);
  for (const id of SMP_SUBJECTS) {
    assert.equal(SUBJECT_BY_ID[id].examId, 'SMP');
    assert.ok(SUBJECT_BY_ID[id].code && SUBJECT_BY_ID[id].name && SUBJECT_BY_ID[id].desc);
    assert.ok(SUBJECT_BY_ID[id].minutes >= 10);
  }
});

test('SMP has seven generator templates with valid unique variants up to seed 6000', () => {
  const templates = matchingTemplates({ examId: 'SMP' });
  assert.equal(templates.length, 7);
  assert.deepEqual(
    templates.map((t) => t.id).sort(),
    [
      'smp-ipa-gerak',
      'smp-ipa-massa',
      'smp-ips-peta',
      'smp-mat-aljabar',
      'smp-mat-bilangan',
      'smp-mat-data',
      'smp-mat-geometri',
    ],
  );
  assert.deepEqual(
    [...new Set(templates.map((t) => t.subject))].sort(),
    ['smp-ipa', 'smp-ips', 'smp-mat'],
  );
  for (const t of templates) {
    assert.equal(t.count, 6000, t.id);
    for (const seed of [1, 2, 75, 76, 3000, 6000]) {
      const q = buildGeneratedQuestion(t.id, seed);
      assert.equal(q.exam, 'SMP');
      assert.equal(q.source, 'generator');
      assert.equal(q.options.length, 5);
      assert.equal(new Set(q.options).size, 5, `${t.id}#${seed} unique options`);
      assert.ok(q.options[q.answer] !== undefined, `${t.id}#${seed} answer index`);
      assert.ok(q.explanation.length > 10);
    }
    const one = buildGeneratedQuestion(t.id, 1);
    const six = buildGeneratedQuestion(t.id, 6000);
    assert.notEqual(one.stem, six.stem, `${t.id} stem differs across range`);
  }
});

test('SMP materials cover six subjects with four practice-linked topics each', () => {
  const SMP_MATERIALS = MATERIALS.filter((m) => SUBJECT_BY_ID[m.subjectId]?.examId === 'SMP');
  assert.equal(SMP_MATERIALS.length, 6);
  assert.deepEqual(
    SMP_MATERIALS.map((m) => m.subjectId),
    EXAMS.SMP.subjects.map((s) => s.id),
  );
  const topicIds = new Set();
  let totalTopics = 0;
  for (const material of SMP_MATERIALS) {
    assert.ok(material.title && material.summary.length > 20, material.subjectId);
    assert.ok(Array.isArray(material.topics) && material.topics.length >= 4, material.subjectId);
    for (const topic of material.topics) {
      totalTopics++;
      assert.ok(topic.id && !topicIds.has(topic.id), `duplicate topic id ${topic.id}`);
      topicIds.add(topic.id);
      assert.ok(topic.title && topic.summary.length > 20, topic.id);
      assert.ok(Array.isArray(topic.points) && topic.points.length >= 3, topic.id);
      assert.ok(topic.points.every((p) => typeof p === 'string' && p.length > 8), topic.id);
      assert.ok(typeof topic.strategy === 'string' && topic.strategy.length > 20, topic.id);
      assert.ok(topic.practiceTopic, topic.id);
      const matching = pickCatalogQuestions({
        subjectId: material.subjectId,
        topic: topic.practiceTopic,
        count: 1,
      });
      assert.ok(matching.length >= 1, `${material.subjectId}/${topic.practiceTopic} has no bank questions`);
    }
  }
  assert.equal(totalTopics, 24);
});

test('renderMateri shows subject list, subject detail with practice buttons, and not-found fallback', () => {
  const SMP_MATERIALS = MATERIALS.filter((m) => SUBJECT_BY_ID[m.subjectId]?.examId === 'SMP');
  const state = { stats: { subjects: {}, topics: {} } };
  const list = renderMateri(state, '');
  for (const material of SMP_MATERIALS) {
    assert.ok(list.includes(material.title), `list missing ${material.title}`);
  }
  assert.ok(list.includes('#/materi/smp-mat'));
  assert.ok(list.includes('#/materi/smp-ppkn'));

  const detail = renderMateri(state, 'smp-mat');
  assert.ok(detail.includes(EXAMS.SMP.subjects[0].name));
  for (const topic of SMP_MATERIALS[0].topics) {
    assert.ok(detail.includes(topic.title.replaceAll('&', '&amp;')), `detail missing ${topic.title}`);
  }
  assert.ok(detail.includes('data-action="start-topic"'));
  assert.ok(detail.includes('data-action="start-package"'));
  assert.ok(detail.includes('data-package="smp-mat"'));

  const bad = renderMateri(state, 'tidak-ada');
  assert.ok(bad.includes('Halaman tidak ditemukan'));
});

test('SMP has 30 curated core questions per subject with valid shape', () => {
  for (const subjectId of SMP_SUBJECTS) {
    const core = questionsBySubject(subjectId).filter((q) => q.source !== 'generator');
    assert.ok(core.length >= 30, `${subjectId} has only ${core.length} curated questions`);
    for (const q of core) {
      assert.equal(q.exam, 'SMP');
      assert.equal(getQuestionById(q.id), q);
      assert.ok(q.topic && q.topic.length > 2, `bad topic ${q.id}`);
      assert.ok(DIFFICULTIES.includes(q.difficulty), `bad difficulty ${q.id}`);
      assert.ok(q.stem && q.stem.length > 8, `bad stem ${q.id}`);
      assert.ok(q.explanation && q.explanation.length > 10, `bad explanation ${q.id}`);
      assert.equal(q.options.length, 5, `options count ${q.id}`);
      assert.equal(new Set(q.options).size, 5, `duplicate options ${q.id}`);
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5, `bad answer ${q.id}`);
    }
  }
  const allSmp = questionsByExam('SMP');
  assert.equal(new Set(allSmp.map((q) => q.id)).size, allSmp.length, 'duplicate SMP ids');
  assert.ok(QUESTIONS.some((q) => q.exam === 'SMP'));
});

test('SMP copy, manifest, and service worker list the new exam and modules', async () => {
  const { readFile, stat } = await import('node:fs/promises');
  const root = new URL('../', import.meta.url);
  const read = (path) => readFile(new URL(path, root), 'utf8');
  const [html, manifest, sw] = await Promise.all([
    read('index.html'),
    read('manifest.webmanifest'),
    read('sw.js'),
  ]);
  for (const text of [html, manifest]) {
    assert.ok(/SMP\/MTs/.test(text), 'missing SMP/MTs copy');
    assert.ok(!/CPNS SKD &(amp;)? TKA/.test(text), 'old 3-exam title remains');
  }
  assert.ok(manifest.includes('SMP'));
  assert.ok(sw.includes("'darfin-tuntas-v12'"));
  const assets = [...sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.equal(assets.length, 38, 'SW asset count changed; update the offline contract deliberately');
  for (const asset of assets) {
    if (asset === './') continue;
    const info = await stat(new URL(asset.replace(/^\.\//, ''), root));
    assert.ok(info.isFile(), `SW asset missing on disk: ${asset}`);
  }
  for (const asset of [
    './js/data/smp.js',
    './js/data/materials.js',
    './js/data/generators/smp.js',
    './js/views/materials.js',
    './js/views/home.js',
    './css/pages.css',
  ]) {
    assert.ok(assets.includes(asset), `SW missing ${asset}`);
  }
});
