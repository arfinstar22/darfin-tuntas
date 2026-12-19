import { EXAMS, SUBJECT_BY_ID } from '../config.js';
import { DIFFICULTY_LABELS } from '../quiz.js';
import { icon, esc, letterAt } from '../ui.js';

const NAV_ITEMS = [
  { key: 'home', label: 'Beranda', href: '#/', icon: 'home', short: 'Beranda' },
  { key: 'bank', label: 'Bank Soal', href: '#/bank', icon: 'book', short: 'Bank' },
  { key: 'materi', label: 'Materi', href: '#/materi', icon: 'bookOpen', short: 'Materi' },
  { key: 'tryout', label: 'Try Out', href: '#/tryout', icon: 'zap', short: 'Try Out' },
  { key: 'stats', label: 'Statistik', href: '#/stats', icon: 'chart', short: 'Statistik' },
  { key: 'settings', label: 'Pengaturan', href: '#/settings', icon: 'settings', short: 'Atur' },
];

export function logoMark() {
  return `<span class="brand-mark" aria-hidden="true">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="13.5" width="4.6" height="7" rx="1.8" fill="#C4B5FD"/>
      <rect x="9.7" y="9.8" width="4.6" height="10.7" rx="1.8" fill="#A78BFA"/>
      <rect x="16.9" y="6" width="4.6" height="14.5" rx="1.8" fill="#fff"/>
      <circle cx="18.8" cy="5.6" r="4.6" fill="#10B981" stroke="#4C1D95" stroke-width="1.3"/>
      <path d="m16.7 5.7 1.3 1.3 2.5-2.9" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </span>`;
}

export function shell({ active = 'home', content = '', state, theme = 'light' }) {
  const bookmarks = state?.bookmarks?.length || 0;
  const desktopNav = NAV_ITEMS.filter((n) => n.key !== 'settings')
    .map(
      (item) =>
        `<a class="nav-link" href="${item.href}" ${active === item.key ? 'aria-current="page"' : ''}>${icon(item.icon, 17)}${item.label}</a>`,
    )
    .join('');
  const mobileNav = NAV_ITEMS.map(
    (item) =>
      `<a class="bottom-link" href="${item.href}" ${active === item.key ? 'aria-current="page"' : ''}>${icon(item.icon, 21)}<span>${item.short}</span></a>`,
  ).join('');
  const themeIcon = theme === 'dark' ? 'sun' : 'moon';
  const themeLabel = theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap';

  return `
  <header class="topbar" id="topbar">
    <div class="container topbar-inner">
      <a class="brand" href="#/" aria-label="Darfin Tuntas — beranda">${logoMark()}<span>Darfin Tuntas<span class="brand-dot">.</span></span></a>
      <nav class="main-nav" aria-label="Navigasi utama">${desktopNav}</nav>
      <div class="topbar-actions">
        <a class="icon-btn ${active === 'bookmarks' ? 'is-active' : ''}" href="#/bookmarks" aria-label="Soal tersimpan${bookmarks ? `, ${bookmarks} soal` : ''}" title="Soal tersimpan">
          ${icon('bookmark', 20)}${bookmarks ? `<span class="icon-badge" aria-hidden="true">${bookmarks > 99 ? '99+' : bookmarks}</span>` : ''}
        </a>
        <button class="icon-btn" type="button" data-action="theme-toggle" aria-label="${themeLabel}" title="${themeLabel}">${icon(themeIcon, 20)}</button>
      </div>
    </div>
  </header>
  <main id="main-content" tabindex="-1">
    ${content}
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-note"><strong>Darfin Tuntas</strong> — latihan UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs. Soal latihan orisinal disusun mengikuti kisi-kisi terbaru, bukan soal resmi atau bocoran. Semua data belajar tersimpan di perangkat Anda.</p>
      <div class="footer-links">
        <a href="#/bank">Bank Soal</a>
        <a href="#/materi">Materi</a>
        <a href="#/tryout">Try Out</a>
        <a href="#/stats">Statistik</a>
        <a href="#/settings">Pengaturan</a>
      </div>
    </div>
  </footer>
  <nav class="bottom-nav" aria-label="Navigasi bawah">${mobileNav}</nav>`;
}

export function examTag(examId, extra = '') {
  const exam = EXAMS[examId];
  if (!exam) return '';
  return `<span class="exam-tag ${extra}" style="--exam-color:${exam.color}">${esc(exam.short)}</span>`;
}

export function subjectTag(subjectId) {
  const subject = SUBJECT_BY_ID[subjectId];
  if (!subject) return '';
  return `<span class="exam-tag" style="--exam-color:${EXAMS[subject.examId].color}">${esc(subject.code)}</span>`;
}

export function diffPill(difficulty) {
  return `<span class="pill diff-${esc(difficulty)}">${esc(DIFFICULTY_LABELS[difficulty] || difficulty)}</span>`;
}

export function sourcePill(question) {
  return question.source === 'generator'
    ? `<span class="pill pill-primary">${icon('sparkles', 13)} Generator</span>`
    : '';
}

export function barHtml(pct, tone = '', extraClass = '') {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(pct) ? pct : 0));
  return `<div class="bar ${tone ? `is-${tone}` : ''} ${extraClass}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(clamped)}"><span style="width:${clamped}%"></span></div>`;
}

export function scoreTone(pct) {
  if (pct >= 75) return 'green';
  if (pct >= 50) return 'amber';
  return 'rose';
}

export function toneForPct(pct) {
  if (pct >= 75) return 'green';
  if (pct >= 50) return 'amber';
  return 'rose';
}

/**
 * Render options for display. `reveal` reveals key/explanation styling:
 * objective questions mark the key and selected answer, TKP shows weights.
 */
export function optionsHtml(question, { selected = null, reveal = false, locked = false, interactive = true } = {}) {
  const weighted = Array.isArray(question.scores);
  const hasSelected = Number.isInteger(selected) && selected >= 0 && selected < question.options.length;
  const tag = interactive ? 'button' : 'div';
  return question.options
    .map((opt, i) => {
      const isSelected = hasSelected && selected === i;
      let cls = 'option';
      let mark = '';
      if (reveal) {
        cls += ' is-locked';
        if (weighted) {
          const score = question.scores[i];
          if (score === 5) {
            cls += ' is-correct';
            mark = icon('check', 18, 'option-mark');
          } else if (isSelected) {
            cls += score >= 4 ? ' is-correct' : ' is-wrong';
            if (score < 4) mark = icon('x', 18, 'option-mark');
          } else {
            cls += ' is-locked';
            if (!isSelected) cls += ' is-muted';
          }
        } else {
          if (i === question.answer) {
            cls += ' is-correct';
            mark = icon('check', 18, 'option-mark');
          } else if (isSelected) {
            cls += ' is-wrong';
            mark = icon('x', 18, 'option-mark');
          } else {
            cls += ' is-muted';
          }
        }
      } else if (locked) {
        cls += ' is-locked';
      }
      const chosen = interactive
        ? `type="button" data-action="select-option" data-index="${i}" role="radio" aria-checked="${isSelected}"`
        : `role="radio" aria-checked="${isSelected}" aria-disabled="true"`;
      const scoreBadge =
        weighted && reveal ? `<span class="option-score" aria-label="Skor pilihan ${question.scores[i]} dari 5">${question.scores[i]}</span>` : '';
      return `<${tag} class="${cls}" ${chosen}>
        <span class="option-letter" aria-hidden="true">${letterAt(i)}</span>
        <span class="option-text">${esc(opt)}</span>
        ${scoreBadge}
        ${mark}
      </${tag}>`;
    })
    .join('');
}

export function optionsListHtml(question, opts = {}) {
  return `<div class="option-list" role="radiogroup" aria-label="Pilihan jawaban">${optionsHtml(question, opts)}</div>`;
}

function answerLabel(question, selected) {
  if (!Number.isInteger(selected)) return 'Tidak dijawab';
  if (Array.isArray(question.scores)) {
    return `${letterAt(selected)} — skor ${question.scores[selected]}/5`;
  }
  return letterAt(selected);
}

export function explanationHtml(question, selected = null, { rose = false } = {}) {
  const weighted = Array.isArray(question.scores);
  const key = weighted ? '' : `Kunci: ${letterAt(question.answer)} · `;
  return `<div class="explain ${rose ? 'is-rose' : ''}">
    <div class="explain-head">${icon('bulb', 17)}<span>Pembahasan</span></div>
    <p>${key}${esc(question.explanation)}</p>
    ${weighted ? `<p style="margin-top:8px;font-size:0.86rem;color:var(--muted)"><strong>Skor pilihan:</strong> ${question.options
      .map((_, i) => `${letterAt(i)}=${question.scores[i]}`)
      .join(' · ')}. Pilihan berskor 5 adalah respons paling tepat.</p>` : ''}
  </div>`;
}

export function previewBody(q, { saved = false } = {}) {
  const subject = SUBJECT_BY_ID[q.subject];
  return `
  <div class="preview-q">
    <div class="q-card-top" style="margin-bottom:12px">
      ${examTag(q.exam)} ${subjectTag(q.subject)} ${diffPill(q.difficulty)} ${sourcePill(q)}
      <span class="q-card-topic">${esc(q.topic)}</span>
    </div>
    ${q.passage ? `<div class="passage">${esc(q.passage)}</div>` : ''}
    <p class="q-stem">${esc(q.stem)}</p>
    ${optionsListHtml(q, { reveal: true, interactive: false })}
    ${explanationHtml(q, null)}
    <div class="modal-actions">
      <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-bookmark" data-qid="${esc(q.id)}">
        ${icon('bookmark', 16)} ${saved ? 'Hapus dari tersimpan' : 'Simpan soal'}
      </button>
      <button class="btn btn-primary btn-sm" type="button" data-action="practice-question" data-qid="${esc(q.id)}">
        ${icon('play', 16)} Latihan soal ini
      </button>
    </div>
  </div>`;
}

export function bankCard(q, saved = false) {
  return `<article class="q-card" data-qid="${esc(q.id)}">
    <div class="q-card-top">
      ${examTag(q.exam)} ${subjectTag(q.subject)} ${diffPill(q.difficulty)} ${sourcePill(q)}
      <div class="q-card-actions">
        <button class="q-bookmark ${saved ? 'is-saved' : ''}" type="button" data-action="toggle-bookmark" data-qid="${esc(q.id)}" aria-label="${saved ? 'Hapus dari soal tersimpan' : 'Simpan soal'}" aria-pressed="${saved}" title="${saved ? 'Hapus dari tersimpan' : 'Simpan soal'}">${icon('bookmark', 17)}</button>
      </div>
    </div>
    <div class="q-card-topic">${esc(q.topic)}</div>
    ${q.passage ? `<p class="q-card-passage">${esc(q.passage)}</p>` : ''}
    <p class="q-card-stem">${esc(q.stem)}</p>
    <div class="q-card-foot">
      <span class="pill">${icon('layers', 14)} ${q.options.length} pilihan${Array.isArray(q.scores) ? ' · berbobot' : ''}</span>
      <button class="btn-link" type="button" data-action="preview-question" data-qid="${esc(q.id)}">Lihat soal ${icon('arrowRight', 15)}</button>
    </div>
  </article>`;
}

export function activeBanner(session) {
  if (!session) return '';
  const answered = Object.keys(session.answers || {}).length;
  const total = session.questionIds.length;
  return `<div class="active-banner" role="status">
    <span class="active-banner-icon">${icon('play', 20)}</span>
    <div class="active-banner-body">
      <div class="active-banner-title">Sesi aktif: ${esc(session.title)}</div>
      <div class="active-banner-sub">${answered} dari ${total} soal terjawab · ${session.mode === 'simulasi' ? 'Simulasi ujian' : 'Mode belajar'} · tersimpan otomatis</div>
    </div>
    <div class="active-banner-actions">
      <button class="btn btn-ghost btn-sm" type="button" data-action="discard-active">Batalkan</button>
      <a class="btn btn-primary btn-sm" href="#/quiz">${icon('play', 16)} Lanjutkan</a>
    </div>
  </div>`;
}

export function emptyState({ iconName = 'book', title, text, action = '' }) {
  return `<div class="empty-state">
    <span class="empty-icon">${icon(iconName, 28)}</span>
    <h3>${esc(title)}</h3>
    <p>${esc(text)}</p>
    ${action}
  </div>`;
}

export function notFoundPage() {
  return `<div class="container">
    <div class="not-found">
      <span class="empty-icon">${icon('compass', 28)}</span>
      <h1>Halaman tidak ditemukan</h1>
      <p>Tautan yang Anda buka tidak tersedia. Yuk kembali ke beranda dan lanjut belajar.</p>
      <a class="btn btn-primary" href="#/">${icon('home', 18)} Ke beranda</a>
    </div>
  </div>`;
}
