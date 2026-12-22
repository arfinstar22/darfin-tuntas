import { EXAMS, EXAM_LIST, SUBJECT_BY_ID } from '../config.js';
import { MATERIALS } from '../data/materials.js';
import { totalCountBySubject } from '../data/index.js';
import { icon, esc, formatCount } from '../ui.js';
import { notFoundPage } from './parts.js';

const MATERIAL_BY_SUBJECT = new Map(MATERIALS.map((m) => [m.subjectId, m]));
const EXAM_ICONS = { UTBK: 'target', CPNS: 'medal', TKA: 'edit', SMP: 'school' };

function examIcon(examId) {
  return EXAM_ICONS[examId] || 'bookOpen';
}

function renderMateriCard(material, count) {
  const subject = SUBJECT_BY_ID[material.subjectId];
  const examId = subject?.examId || '';
  const exam = EXAMS[examId];
  const color = exam?.color || '#0369A1';
  return `<article class="materi-card" style="--exam-color:${color}">
      <div class="materi-card-top">
        <span class="materi-icon">${icon(examIcon(examId), 22)}</span>
        <span class="exam-tag" style="--exam-color:${color}">${esc(subject?.code || '')}</span>
      </div>
      <div>
        <h2>${esc(material.title)}</h2>
        <p>${esc(material.summary)}</p>
      </div>
      <div class="exam-facts">
        <span class="pill pill-sky">${icon('layers', 14)} ${material.topics.length} topik</span>
        <span class="pill">${icon('book', 14)} ${formatCount(count)} soal</span>
      </div>
      <div class="materi-card-actions">
        <a class="btn btn-primary btn-sm" href="#/materi/${esc(material.subjectId)}">${icon('bookOpen', 15)} Buka materi</a>
        <button class="btn btn-secondary btn-sm" type="button" data-action="start-package" data-package="${esc(material.subjectId)}">${icon('play', 15)} Latihan</button>
      </div>
    </article>`;
}

function renderExamFilter(activeExamId) {
  const chips = [
    `<a class="chip${activeExamId ? '' : ' is-active'}" href="#/materi"${activeExamId ? '' : ' aria-current="page"'}>Semua</a>`,
    ...EXAM_LIST.map(
      (exam) =>
        `<a class="chip${activeExamId === exam.id ? ' is-active' : ''}" href="#/materi/${esc(exam.id)}"${activeExamId === exam.id ? ' aria-current="page"' : ''}>${esc(exam.short)}</a>`,
    ),
  ].join('');
  return `<nav class="chip-row materi-filter" aria-label="Filter ujian">${chips}</nav>`;
}

function renderMateriList(examId = null) {
  const counts = totalCountBySubject();
  const activeExam = examId ? EXAMS[examId] : null;
  const exams = activeExam ? [activeExam] : EXAM_LIST;
  const groups = exams
    .map((exam) => {
      const subjectIds = new Set(exam.subjects.map((s) => s.id));
      const cards = MATERIALS.filter((material) => subjectIds.has(material.subjectId))
        .map((material) => renderMateriCard(material, counts[material.subjectId] || 0))
        .join('');
      return `<section class="materi-group" aria-label="${esc(exam.name)}">
        <div class="materi-group-head">
          <h2>${esc(exam.name)}</h2>
          <span class="pill" style="--exam-color:${exam.color}">${icon(examIcon(exam.id), 14)} ${exam.subjects.length} mapel</span>
        </div>
        <div class="materi-grid">${cards}</div>
      </section>`;
    })
    .join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('bookOpen', 15)} Materi semua ujian</span>
        <h1>Materi lengkap semua ujian</h1>
        <p class="lead">Pelajari inti tiap topik dalam bahasa yang ringkas, lalu langsung latih soalnya. Tersedia untuk UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs, dengan contoh dan strategi ujian di setiap topik.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-secondary btn-sm" href="#/tryout${activeExam ? `/${esc(activeExam.id)}` : ''}">${icon('zap', 16)} Try out${activeExam ? ` ${esc(activeExam.short)}` : ''}</a>
      </div>
    </div>
    ${renderExamFilter(activeExam?.id || null)}
    ${groups}
    <p class="notice" style="margin-top:24px">${icon('info', 18)}<span><strong>Catatan:</strong> ringkasan materi disusun untuk pendamping belajar mandiri. Selalu cocokkan dengan buku teks dan arahan guru di sekolah.</span></p>
  </div>`;
}

function renderMateriDetail(material) {
  const subject = SUBJECT_BY_ID[material.subjectId];
  const examId = subject.examId;
  const exam = EXAMS[examId];
  const topics = material.topics
    .map(
      (topic, index) => `<article class="materi-topic" id="${esc(topic.id)}">
        <div class="materi-topic-head">
          <span class="materi-topic-num">${String(index + 1).padStart(2, '0')}</span>
          <div>
            <h2>${esc(topic.title)}</h2>
            <p>${esc(topic.summary)}</p>
          </div>
        </div>
        <ul class="materi-points">${topic.points.map((point) => `<li>${icon('check', 15)}<span>${esc(point)}</span></li>`).join('')}</ul>
        ${topic.formula ? `<div class="materi-formula"><span>${icon('bulb', 15)} Rumus / patokan</span><code>${esc(topic.formula)}</code></div>` : ''}
        ${topic.example ? `<div class="materi-example"><span>${icon('sparkles', 15)} Contoh</span><p>${esc(topic.example)}</p></div>` : ''}
        ${topic.strategy ? `<div class="materi-strategy"><span>${icon('target', 15)} Strategi ujian</span><p>${esc(topic.strategy)}</p></div>` : ''}
        <div class="materi-topic-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-action="start-topic" data-subject="${esc(material.subjectId)}" data-topic="${esc(topic.practiceTopic)}">${icon('target', 15)} Latih topik ini</button>
        </div>
      </article>`,
    )
    .join('');

  return `<div class="container page" style="--exam-color:${exam.color}">
    <div class="materi-backs">
      <a class="btn-link materi-back" href="#/materi/${esc(examId)}">${icon('arrowLeft', 16)} Materi ${esc(exam.short)}</a>
      <a class="btn-link materi-back" href="#/materi">${icon('arrowLeft', 16)} Semua materi</a>
    </div>
    <section class="materi-hero" aria-labelledby="materi-detail-title">
      <div class="materi-hero-main">
        <span class="materi-icon is-large">${icon(examIcon(examId), 26)}</span>
        <div>
          <span class="eyebrow">${esc(subject?.code || '')} · ${esc(exam.name)}</span>
          <h1 id="materi-detail-title">${esc(material.title)}</h1>
          <p>${esc(material.summary)}</p>
        </div>
      </div>
      <div class="materi-hero-actions">
        <span class="pill pill-sky">${icon('layers', 14)} ${material.topics.length} topik</span>
        <button class="btn btn-primary btn-sm" type="button" data-action="start-package" data-package="${esc(material.subjectId)}" style="--exam-color:${exam.color}">${icon('play', 15)} Latih mapel ini</button>
      </div>
    </section>
    <div class="materi-topic-list">${topics}</div>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-secondary" href="#/materi/${esc(examId)}">${icon('arrowLeft', 17)} Pilih mapel lain</a>
      <a class="btn btn-secondary" href="#/tryout/${esc(examId)}">${icon('zap', 17)} Lihat try out ${esc(exam.short)}</a>
    </div>
  </div>`;
}

export function renderMateri(state, param) {
  const subjectId = String(param || '').trim();
  if (!subjectId) return renderMateriList();
  if (EXAMS[subjectId]) return renderMateriList(subjectId);
  const material = MATERIAL_BY_SUBJECT.get(subjectId);
  if (!material) return notFoundPage();
  return renderMateriDetail(material);
}
