import { EXAMS, SUBJECT_BY_ID } from '../config.js';
import { SMP_MATERIALS } from '../data/materials.js';
import { totalCountBySubject } from '../data/index.js';
import { icon, esc, formatCount } from '../ui.js';
import { notFoundPage } from './parts.js';

const SMP_EXAM = EXAMS.SMP;
const MATERIAL_BY_SUBJECT = new Map(SMP_MATERIALS.map((m) => [m.subjectId, m]));

function materialTitle(subjectId) {
  return MATERIAL_BY_SUBJECT.get(subjectId)?.title || subjectId;
}

function renderMateriList() {
  const counts = totalCountBySubject();
  const cards = SMP_MATERIALS.map((material) => {
    const subject = SUBJECT_BY_ID[material.subjectId];
    const count = counts[material.subjectId] || 0;
    return `<article class="materi-card">
      <div class="materi-card-top">
        <span class="materi-icon">${icon('school', 22)}</span>
        <span class="exam-tag" style="--exam-color:${SMP_EXAM.color}">${esc(subject?.code || '')}</span>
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
  }).join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('bookOpen', 15)} Materi SMP/MTs</span>
        <h1>Ringkasan materi enam mapel</h1>
        <p class="lead">Pelajari inti tiap topik dalam bahasa yang ringkas, lalu langsung latih soalnya. Setiap topik terhubung ke bank soal SMP/MTs orisinal yang selaras kisi-kisi TKA SMP dan Kurikulum Merdeka.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-secondary btn-sm" href="#/tryout/SMP">${icon('zap', 16)} Try out SMP</a>
      </div>
    </div>
    <div class="materi-grid">${cards}</div>
    <p class="notice" style="margin-top:24px">${icon('info', 18)}<span><strong>Catatan:</strong> ringkasan materi disusun untuk pendamping belajar mandiri. Selalu cocokkan dengan buku teks dan arahan guru di sekolah.</span></p>
  </div>`;
}

function renderMateriDetail(material) {
  const subject = SUBJECT_BY_ID[material.subjectId];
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
        <div class="materi-topic-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-action="start-topic" data-subject="${esc(material.subjectId)}" data-topic="${esc(topic.practiceTopic)}">${icon('target', 15)} Latih topik ini</button>
        </div>
      </article>`,
    )
    .join('');

  return `<div class="container page">
    <a class="btn-link materi-back" href="#/materi">${icon('arrowLeft', 16)} Semua materi SMP/MTs</a>
    <section class="materi-hero" style="--exam-color:${SMP_EXAM.color}" aria-labelledby="materi-detail-title">
      <div class="materi-hero-main">
        <span class="materi-icon is-large">${icon('school', 26)}</span>
        <div>
          <span class="eyebrow">${esc(subject?.code || '')} · ${esc(SMP_EXAM.name)}</span>
          <h1 id="materi-detail-title">${esc(material.title)}</h1>
          <p>${esc(material.summary)}</p>
        </div>
      </div>
      <div class="materi-hero-actions">
        <span class="pill pill-sky">${icon('layers', 14)} ${material.topics.length} topik</span>
        <button class="btn btn-primary btn-sm" type="button" data-action="start-package" data-package="${esc(material.subjectId)}" style="--exam-color:${SMP_EXAM.color}">${icon('play', 15)} Latih mapel ini</button>
      </div>
    </section>
    <div class="materi-topic-list">${topics}</div>
    <div class="btn-row" style="margin-top:22px">
      <a class="btn btn-secondary" href="#/materi">${icon('arrowLeft', 17)} Pilih mapel lain</a>
      <a class="btn btn-secondary" href="#/tryout/SMP">${icon('zap', 17)} Lihat try out SMP</a>
    </div>
  </div>`;
}

export function renderMateri(state, param) {
  const subjectId = String(param || '').trim();
  if (!subjectId) return renderMateriList();
  const material = MATERIAL_BY_SUBJECT.get(subjectId);
  if (!material) return notFoundPage();
  return renderMateriDetail(material);
}
