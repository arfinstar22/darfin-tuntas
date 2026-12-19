import { EXAMS, EXAM_LIST } from './config.js';
import { QUESTION_BY_ID } from './data/index.js';
import { formatTime, gradeAnswer } from './quiz.js';
import {
  loadState,
  saveState,
  recordAttempt,
  removeAttempt,
  normalizeState,
  defaultState,
  exportState,
  getStreakCount,
} from './store.js';
import { icon, esc, toast, openModal, closeModal, isModalOpen, confirmModal, qs, qsa } from './ui.js';
import {
  packageById,
  sessionFromPackage,
  makeDailySession,
  makeBookmarkSession,
  makeTopicSession,
  makeSession,
  makeRetrySession,
  makeSameSession,
  attemptFromSession,
  remainingSeconds,
  sessionQuestions,
  findAttempt,
  MODE_LABELS,
} from './sessions.js';
import { shell, previewBody, emptyState, notFoundPage } from './views/parts.js';
import {
  renderHome,
  renderBank,
  bankResultsHtml,
  renderBookmarks,
  renderTryout,
  renderSettings,
} from './views/home.js';
import { renderQuiz, renderResult } from './views/study.js';
import { renderStats } from './views/stats.js';
import { renderMateri } from './views/materials.js';

const app = document.getElementById('app');

let state = loadState();
let route = parseRoute();
let tickHandle = null;
let deferredPrompt = null;
let swReady = false;
let lastInstallRender = 0;

function defaultBankFilters() {
  return { exam: 'ALL', subject: 'ALL', difficulty: 'ALL', query: '', limit: 12 };
}

const ui = {
  bank: defaultBankFilters(),
  reviewFilter: 'all',
  historyLimit: 10,
  tryoutExam: 'ALL',
  bookmarkExam: 'ALL',
};

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------
function parseRoute() {
  const raw = location.hash.replace(/^#\/?/, '');
  const [name, param] = raw.split('/').filter(Boolean);
  if (!name) return { name: 'home', param: null };
  const known = ['bank', 'materi', 'tryout', 'quiz', 'result', 'bookmarks', 'stats', 'settings'];
  if (!known.includes(name)) return { name: 'notfound', param: null };
  return { name, param: param ? decodeURIComponent(param) : null };
}

function navKeyForRoute(name) {
  if (name === 'home' || name === 'notfound') return 'home';
  if (name === 'quiz' || name === 'result') return '';
  return name;
}

function applyRouteParams() {
  if (route.name === 'bank') {
    ui.bank = defaultBankFilters();
    if (route.param && EXAMS[route.param]) ui.bank.exam = route.param;
  }
  if (route.name === 'tryout') {
    ui.tryoutExam = route.param && EXAMS[route.param] ? route.param : 'ALL';
  }
}

// ---------------------------------------------------------------------------
// Theme
// ---------------------------------------------------------------------------
const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

function resolvedTheme() {
  const pref = state.settings.theme;
  if (pref === 'system') return darkMedia.matches ? 'dark' : 'light';
  return pref === 'dark' ? 'dark' : 'light';
}

function applyTheme() {
  const theme = resolvedTheme();
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#100C1C' : '#6D28D9');
}

darkMedia.addEventListener('change', () => {
  if (state.settings.theme === 'system') {
    applyTheme();
    render(false);
  }
});

// ---------------------------------------------------------------------------
// Render
// ---------------------------------------------------------------------------
function render(scrollTop = true) {
  stopTicker();
  applyTheme();
  const active = navKeyForRoute(route.name);
  let content = '';
  switch (route.name) {
    case 'home':
      content = renderHome(state);
      break;
    case 'bank':
      content = renderBank(state, ui);
      break;
    case 'bookmarks':
      content = renderBookmarks(state, ui);
      break;
    case 'materi':
      content = renderMateri(state, route.param);
      break;
    case 'tryout':
      content = renderTryout(state, ui);
      break;
    case 'settings':
      content = renderSettings(state, { swReady, canInstall: Boolean(deferredPrompt) });
      break;
    case 'quiz':
      content = state.active ? renderQuiz(state) : renderHome(state);
      break;
    case 'result':
      content = renderResult(state, findAttempt(state, route.param), ui);
      break;
    case 'stats':
      content = renderStats(state, ui);
      break;
    default:
      content = `<div class="container">${notFoundPage()}</div>`;
  }
  app.innerHTML = shell({ active, content, state, theme: resolvedTheme() });
  updateTopbarScroll();
  if (route.name === 'quiz' && state.active) startTicker();
  if (scrollTop) window.scrollTo(0, 0);
}

function updateTopbarScroll() {
  const bar = qs('#topbar');
  if (bar) bar.classList.toggle('is-scrolled', window.scrollY > 8);
}

function go(hash) {
  if (location.hash === hash) {
    route = parseRoute();
    applyRouteParams();
    if (route.name === 'quiz' && state.active) resumeActive();
    render(true);
  } else {
    location.hash = hash;
  }
}

// ---------------------------------------------------------------------------
// Session lifecycle
// ---------------------------------------------------------------------------
function stopTicker() {
  if (tickHandle) {
    clearInterval(tickHandle);
    tickHandle = null;
  }
}

function startTicker() {
  stopTicker();
  const update = () => {
    const session = state.active;
    if (!session || route.name !== 'quiz') return;
    const rem = remainingSeconds(session);
    const timeEl = qs('#quiz-time');
    const timerEl = qs('#quiz-timer');
    if (timeEl) timeEl.textContent = formatTime(rem);
    if (timerEl) {
      timerEl.classList.toggle('is-warning', rem <= 300 && rem > 60);
      timerEl.classList.toggle('is-danger', rem <= 60);
    }
    if (rem <= 0) finishActive({ timedOut: true });
  };
  update();
  if (state.active && route.name === 'quiz') tickHandle = setInterval(update, 500);
}

function resumeActive() {
  const session = state.active;
  if (!session || !session.paused) return;
  session.deadline = Date.now() + (session.remainingMs ?? 0);
  delete session.paused;
  delete session.remainingMs;
  saveState(state);
}

function pauseActiveIfNeeded() {
  const session = state.active;
  if (!session || session.paused) return false;
  const rem = remainingSeconds(session);
  if (rem <= 0) {
    finishActive({ timedOut: true });
    return true;
  }
  session.remainingMs = rem * 1000;
  session.paused = true;
  saveState(state);
  return false;
}

function finishActive({ timedOut = false } = {}) {
  const session = state.active;
  if (!session) return;
  stopTicker();
  const attempt = attemptFromSession(session, { timedOut });
  const saved = recordAttempt(state, attempt, QUESTION_BY_ID);
  state.active = null;
  saveState(state);
  ui.reviewFilter = 'all';
  toast(timedOut ? 'Waktu habis! Jawabanmu dikumpulkan.' : 'Sesi selesai! Hasil tersimpan.', timedOut ? 'warn' : 'success');
  go(`#/result/${saved.id}`);
}

function startOrConfirm(session) {
  if (!session) return;
  if (state.active) {
    confirmModal({
      title: 'Ganti sesi aktif?',
      message: `Masih ada sesi aktif "${state.active.title}". Memulai sesi baru akan mengganti sesi tersebut beserta jawabannya.`,
      confirmLabel: 'Mulai sesi baru',
      cancelLabel: 'Batal',
      onConfirm: () => {
        state.active = session;
        saveState(state);
        toast('Sesi baru dimulai. Semangat!', 'success');
        go('#/quiz');
      },
    });
    return;
  }
  state.active = session;
  saveState(state);
  toast('Sesi dimulai. Semangat!', 'success');
  go('#/quiz');
}

function startPackage(packageId) {
  const pkg = packageById(packageId);
  if (!pkg) {
    toast('Paket tidak ditemukan.', 'danger');
    return;
  }
  const session = sessionFromPackage(pkg);
  if (pkg.kind === 'subject') {
    session.kind = 'subject';
  }
  startOrConfirm(session);
}

// ---------------------------------------------------------------------------
// Quiz interactions
// ---------------------------------------------------------------------------
function currentQuestion() {
  const session = state.active;
  if (!session) return null;
  const list = sessionQuestions(session);
  return { session, q: list[session.current], index: session.current, list };
}

function selectOption(index) {
  const ctx = currentQuestion();
  if (!ctx || !ctx.q) return;
  const { session, q } = ctx;
  if (!Number.isInteger(index) || index < 0 || index >= q.options.length) return;
  const existing = session.answers[q.id];
  if (session.mode === 'latihan' && Number.isInteger(existing)) return;
  if (session.mode === 'simulasi' && existing === index) {
    delete session.answers[q.id];
  } else {
    session.answers[q.id] = index;
  }
  saveState(state);
  render(false);
  requestAnimationFrame(() => {
    const el = qs(`.option[data-index="${index}"]`);
    if (el) el.focus({ preventScroll: true });
  });
}

function moveQuiz(delta) {
  const ctx = currentQuestion();
  if (!ctx) return;
  const next = ctx.index + delta;
  if (next < 0 || next >= ctx.list.length) return;
  ctx.session.current = next;
  saveState(state);
  render(false);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function jumpQuiz(index) {
  const ctx = currentQuestion();
  if (!ctx) return;
  if (!Number.isInteger(index) || index < 0 || index >= ctx.list.length) return;
  ctx.session.current = index;
  saveState(state);
  render(false);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function toggleFlag() {
  const ctx = currentQuestion();
  if (!ctx) return;
  const { session, q } = ctx;
  const flags = session.flags || (session.flags = []);
  if (flags.includes(q.id)) session.flags = flags.filter((id) => id !== q.id);
  else flags.push(q.id);
  saveState(state);
  render(false);
}

function requestFinish() {
  const session = state.active;
  if (!session) return;
  const answered = Object.keys(session.answers || {}).length;
  const total = session.questionIds.length;
  const empty = total - answered;
  const message =
    session.mode === 'simulasi'
      ? empty > 0
        ? `Masih ada ${empty} dari ${total} soal kosong. Setelah dikumpulkan, jawaban dan pembahasan akan ditampilkan.`
        : 'Semua soal sudah dijawab. Setelah dikumpulkan, jawaban tidak dapat diubah lagi.'
      : empty > 0
        ? `Masih ada ${empty} dari ${total} soal belum dijawab. Kamu tetap bisa melihat pembahasan setelah selesai.`
        : 'Semua soal sudah dijawab. Lihat hasil dan pembahasan lengkapnya.';
  confirmModal({
    title: session.mode === 'simulasi' ? 'Kumpulkan simulasi?' : 'Selesaikan sesi belajar?',
    message,
    confirmLabel: 'Selesai & lihat hasil',
    cancelLabel: 'Lanjut mengerjakan',
    tone: 'primary',
    onConfirm: () => finishActive(),
  });
}

// ---------------------------------------------------------------------------
// Bookmark helpers
// ---------------------------------------------------------------------------
function updateBookmarkBadge() {
  const link = qs('.topbar-actions a[href="#/bookmarks"]');
  if (!link) return;
  const count = state.bookmarks.length;
  link.innerHTML = `${icon('bookmark', 20)}${count ? `<span class="icon-badge" aria-hidden="true">${count > 99 ? '99+' : count}</span>` : ''}`;
  link.setAttribute('aria-label', `Soal tersimpan${count ? `, ${count} soal` : ''}`);
}

function updateBookmarkUi(qid) {
  const saved = state.bookmarks.includes(qid);
  updateBookmarkBadge();
  qsa(`[data-action="toggle-bookmark"][data-qid="${CSS.escape(qid)}"]`).forEach((btn) => {
    if (btn.classList.contains('q-bookmark')) {
      btn.classList.toggle('is-saved', saved);
      btn.setAttribute('aria-pressed', String(saved));
      btn.setAttribute('aria-label', saved ? 'Hapus dari soal tersimpan' : 'Simpan soal');
      btn.title = saved ? 'Hapus dari tersimpan' : 'Simpan soal';
    } else {
      btn.innerHTML = `${icon('bookmark', 15)} ${saved ? 'Hapus dari tersimpan' : 'Simpan soal'}`;
    }
  });
}

function toggleBookmark(qid) {
  if (!QUESTION_BY_ID[qid]) return;
  const saved = state.bookmarks.includes(qid);
  if (saved) state.bookmarks = state.bookmarks.filter((id) => id !== qid);
  else state.bookmarks.push(qid);
  saveState(state);
  const isNowSaved = !saved;
  toast(isNowSaved ? 'Soal disimpan di bookmark.' : 'Soal dihapus dari bookmark.', isNowSaved ? 'success' : 'default');
  if (route.name === 'bookmarks' && !isModalOpen()) {
    render(false);
  } else {
    updateBookmarkUi(qid);
  }
}

// ---------------------------------------------------------------------------
// Bank partial updates
// ---------------------------------------------------------------------------
function updateBankResults() {
  const host = qs('#bank-results');
  if (host) host.innerHTML = bankResultsHtml(state, ui);
}

// ---------------------------------------------------------------------------
// Data export / import / reset
// ---------------------------------------------------------------------------
function downloadFile(filename, content, type = 'application/json') {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function exportData() {
  const date = new Date().toISOString().slice(0, 10);
  downloadFile(`darfin-tuntas-backup-${date}.json`, exportState(state));
  toast('Data belajar diekspor sebagai file JSON.', 'success');
}

async function importDataFromFile(file) {
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const raw = parsed && parsed.app === 'tuntas' && parsed.state ? parsed.state : parsed;
    if (!raw || typeof raw !== 'object' || !raw.stats || !Array.isArray(raw.history)) {
      throw new Error('format');
    }
    const imported = normalizeState(raw);
    confirmModal({
      title: 'Impor data cadangan?',
      message: `File ini berisi ${imported.history.length} riwayat dan ${imported.bookmarks.length} bookmark. Data yang ada di perangkat saat ini akan diganti.`,
      confirmLabel: 'Impor & ganti data',
      cancelLabel: 'Batal',
      tone: 'danger',
      onConfirm: () => {
        state = imported;
        ui.bank = defaultBankFilters();
        ui.reviewFilter = 'all';
        ui.historyLimit = 10;
        ui.tryoutExam = 'ALL';
        ui.bookmarkExam = 'ALL';
        saveState(state);
        applyTheme();
        toast('Data belajar berhasil diimpor.', 'success');
        go('#/');
      },
    });
  } catch {
    toast('File tidak valid. Pilih file JSON hasil ekspor Darfin Tuntas.', 'danger');
  }
}

function resetAllData() {
  confirmModal({
    title: 'Reset semua data belajar?',
    message: 'Riwayat, statistik, bookmark, dan sesi aktif akan dihapus permanen dari perangkat ini. Tindakan ini tidak bisa dibatalkan.',
    confirmLabel: 'Ya, reset semua',
    cancelLabel: 'Batal',
    tone: 'danger',
    onConfirm: () => {
      stopTicker();
      state = defaultState();
      saveState(state);
      ui.bank = defaultBankFilters();
      ui.reviewFilter = 'all';
      ui.historyLimit = 10;
      ui.tryoutExam = 'ALL';
      ui.bookmarkExam = 'ALL';
      applyTheme();
      toast('Semua data belajar telah direset.', 'success');
      go('#/');
    },
  });
}

// ---------------------------------------------------------------------------
// Install prompt
// ---------------------------------------------------------------------------
function showInstallHelp() {
  if (deferredPrompt) {
    const promptEvent = deferredPrompt;
    deferredPrompt = null;
    promptEvent.prompt();
    promptEvent.userChoice
      .then((choice) => {
        toast(choice.outcome === 'accepted' ? 'Darfin Tuntas dipasang di perangkat.' : 'Pemasangan aplikasi dibatalkan.', choice.outcome === 'accepted' ? 'success' : 'default');
        if (route.name === 'settings') render(false);
      })
      .catch(() => {});
    return;
  }
  openModal({
    title: 'Pasang Darfin Tuntas sebagai aplikasi',
    body: `
      <p class="modal-text">Darfin Tuntas bisa dipasang di layar utama dan dibuka seperti aplikasi biasa, termasuk saat offline.</p>
      <div class="notice" style="margin-top:14px">${icon('device', 18)}<span><strong>Android (Chrome)</strong><br />Buka menu tiga titik, pilih <em>Tambahkan ke layar utama</em> atau <em>Instal aplikasi</em>.</span></div>
      <div class="notice" style="margin-top:10px">${icon('compass', 18)}<span><strong>iPhone / iPad (Safari)</strong><br />Tekan tombol Bagikan, lalu pilih <em>Tambah ke Layar Utama</em>.</span></div>
      <div class="notice" style="margin-top:10px">${icon('device', 18)}<span><strong>Komputer (Chrome / Edge)</strong><br />Klik ikon pasang di bilah alamat, atau menu <em>Instal Darfin Tuntas</em>.</span></div>
      <div class="modal-actions"><button class="btn btn-primary" type="button" data-action="modal-close">Mengerti</button></div>`,
  });
}

// ---------------------------------------------------------------------------
// Click handling
// ---------------------------------------------------------------------------
function handleClick(event) {
  const trigger = event.target.closest('[data-action]');
  if (!trigger) return;
  const action = trigger.dataset.action;
  if (!action || action === 'modal-confirm') return;

  switch (action) {
    case 'modal-close':
      closeModal();
      break;

    case 'theme-toggle': {
      const next = resolvedTheme() === 'dark' ? 'light' : 'dark';
      state.settings.theme = next;
      saveState(state);
      applyTheme();
      const btn = qs('[data-action="theme-toggle"]');
      if (btn) {
        const label = next === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap';
        btn.innerHTML = icon(next === 'dark' ? 'sun' : 'moon', 20);
        btn.setAttribute('aria-label', label);
        btn.title = label;
      }
      if (route.name === 'settings') render(false);
      break;
    }

    case 'set-theme': {
      const value = trigger.dataset.value;
      if (['light', 'dark', 'system'].includes(value)) {
        state.settings.theme = value;
        saveState(state);
        applyTheme();
        render(false);
      }
      break;
    }

    case 'start-daily':
      startOrConfirm(makeDailySession());
      break;

    case 'start-package':
      startPackage(trigger.dataset.package);
      break;

    case 'start-topic': {
      const session = makeTopicSession(trigger.dataset.subject, trigger.dataset.topic);
      if (!session) toast('Soal untuk topik ini tidak ditemukan.', 'warn');
      else startOrConfirm(session);
      break;
    }

    case 'practice-bookmarks': {
      const ids = state.bookmarks.filter((id) => {
        if (ui.bookmarkExam === 'ALL') return true;
        return QUESTION_BY_ID[id]?.exam === ui.bookmarkExam;
      });
      if (!ids.length) {
        toast('Belum ada soal tersimpan untuk dilatih.', 'warn');
        break;
      }
      startOrConfirm(makeBookmarkSession(ids));
      break;
    }

    case 'preview-question': {
      const q = QUESTION_BY_ID[trigger.dataset.qid];
      if (!q) break;
      openModal({
        title: 'Lihat soal & pembahasan',
        wide: true,
        body: previewBody(q, { saved: state.bookmarks.includes(q.id) }),
      });
      break;
    }

    case 'practice-question': {
      const q = QUESTION_BY_ID[trigger.dataset.qid];
      if (!q) break;
      closeModal(true);
      const session = makeSession({
        kind: 'single',
        examId: q.exam,
        subjectId: q.subject,
        title: `Latihan: ${q.topic}`,
        mode: 'latihan',
        questionIds: [q.id],
        durationMin: 3,
      });
      startOrConfirm(session);
      break;
    }

    case 'toggle-bookmark':
      toggleBookmark(trigger.dataset.qid);
      break;

    case 'discard-active':
      if (!state.active) break;
      confirmModal({
        title: 'Batalkan sesi aktif?',
        message: `Jawaban pada sesi "${state.active.title}" akan hilang dan tidak masuk statistik.`,
        confirmLabel: 'Batalkan sesi',
        cancelLabel: 'Kembali',
        tone: 'danger',
        onConfirm: () => {
          stopTicker();
          state.active = null;
          saveState(state);
          toast('Sesi aktif dibatalkan.', 'default');
          render(false);
        },
      });
      break;

    case 'bank-exam': {
      const value = trigger.dataset.value;
      ui.bank.exam = value;
      ui.bank.limit = 12;
      if (value !== 'ALL' && ui.bank.subject !== 'ALL' && !EXAMS[value].subjects.some((s) => s.id === ui.bank.subject)) {
        ui.bank.subject = 'ALL';
      }
      render(false);
      break;
    }

    case 'bank-reset':
      ui.bank = defaultBankFilters();
      render(false);
      break;

    case 'bank-more':
      ui.bank.limit += 12;
      updateBankResults();
      break;

    case 'bookmark-filter':
      ui.bookmarkExam = trigger.dataset.value;
      render(false);
      break;

    case 'tryout-filter':
      ui.tryoutExam = trigger.dataset.value;
      render(false);
      break;

    case 'result-filter':
      ui.reviewFilter = trigger.dataset.value;
      render(false);
      break;

    case 'history-more':
      ui.historyLimit += 10;
      render(false);
      break;

    case 'delete-history': {
      const id = trigger.dataset.attempt;
      const attempt = findAttempt(state, id);
      if (!attempt) break;
      confirmModal({
        title: 'Hapus dari riwayat?',
        message: `Hasil "${attempt.title}" akan dihapus dari riwayat. Statistik yang sudah tercatat tetap tersimpan.`,
        confirmLabel: 'Hapus riwayat',
        cancelLabel: 'Batal',
        tone: 'danger',
        onConfirm: () => {
          removeAttempt(state, id);
          saveState(state);
          toast('Riwayat dihapus.', 'default');
          render(false);
        },
      });
      break;
    }

    case 'retry-attempt': {
      const attempt = findAttempt(state, trigger.dataset.attempt);
      if (!attempt) break;
      const session = makeRetrySession(attempt, QUESTION_BY_ID);
      if (!session) {
        toast('Semua jawaban di sesi ini sudah tepat!', 'success');
        break;
      }
      startOrConfirm(session);
      break;
    }

    case 'repeat-attempt': {
      const attempt = findAttempt(state, trigger.dataset.attempt);
      if (!attempt) break;
      startOrConfirm(makeSameSession(attempt));
      break;
    }

    case 'quiz-exit':
      confirmModal({
        title: 'Simpan & keluar dari kuis?',
        message: 'Jawabanmu tersimpan otomatis dan timer dijeda. Kamu bisa melanjutkan kapan saja dari beranda.',
        confirmLabel: 'Simpan & keluar',
        cancelLabel: 'Lanjut mengerjakan',
        onConfirm: () => go('#/'),
      });
      break;

    case 'select-option':
      selectOption(Number(trigger.dataset.index));
      break;

    case 'quiz-prev':
      moveQuiz(-1);
      break;

    case 'quiz-next':
      moveQuiz(1);
      break;

    case 'quiz-jump':
      jumpQuiz(Number(trigger.dataset.index));
      break;

    case 'quiz-flag':
      toggleFlag();
      break;

    case 'quiz-clear': {
      const ctx = currentQuestion();
      if (!ctx) break;
      delete ctx.session.answers[ctx.q.id];
      saveState(state);
      render(false);
      break;
    }

    case 'quiz-finish':
      requestFinish();
      break;

    case 'install-app':
      showInstallHelp();
      break;

    case 'export-data':
      exportData();
      break;

    case 'import-data': {
      const input = qs('#import-file');
      if (input) input.click();
      break;
    }

    case 'reset-data':
      resetAllData();
      break;

    default:
      break;
  }
}

// ---------------------------------------------------------------------------
// Input / change events
// ---------------------------------------------------------------------------
function handleInput(event) {
  const target = event.target;
  if (target.matches?.('[data-bank-search]')) {
    ui.bank.query = target.value;
    ui.bank.limit = 12;
    updateBankResults();
  }
}

function handleChange(event) {
  const target = event.target;
  if (target.matches?.('[data-bank-select]')) {
    const field = target.dataset.bankSelect;
    if (field === 'subject' || field === 'difficulty') {
      ui.bank[field] = target.value;
      ui.bank.limit = 12;
      updateBankResults();
    }
    return;
  }
  if (target.matches?.('[data-import-file]')) {
    const file = target.files?.[0];
    target.value = '';
    if (file) importDataFromFile(file);
  }
}

// ---------------------------------------------------------------------------
// Keyboard shortcuts
// ---------------------------------------------------------------------------
function handleKeydown(event) {
  if (isModalOpen() || route.name !== 'quiz' || !state.active) return;
  const t = event.target;
  if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (/^[a-e]$/.test(key)) {
    const ctx = currentQuestion();
    if (!ctx) return;
    const idx = key.charCodeAt(0) - 97;
    if (idx < ctx.q.options.length) {
      event.preventDefault();
      selectOption(idx);
    }
    return;
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    moveQuiz(-1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    moveQuiz(1);
  } else if (key === 'f') {
    event.preventDefault();
    toggleFlag();
  }
}

// ---------------------------------------------------------------------------
// Route change
// ---------------------------------------------------------------------------
function handleHashChange() {
  const previous = route;
  const next = parseRoute();
  if (previous.name === 'quiz' && next.name !== 'quiz' && next.name !== 'result') {
    if (pauseActiveIfNeeded()) return;
  }
  route = next;
  if (route.name === 'quiz') {
    if (!state.active) {
      history.replaceState(null, '', '#/');
      route = { name: 'home', param: null };
      applyRouteParams();
      render(true);
      return;
    }
    resumeActive();
    if (remainingSeconds(state.active) <= 0) {
      finishActive({ timedOut: true });
      return;
    }
  }
  applyRouteParams();
  render(true);
}

// ---------------------------------------------------------------------------
// PWA
// ---------------------------------------------------------------------------
function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
  navigator.serviceWorker
    .register('./sw.js')
    .then(() => {
      swReady = true;
      if (route.name === 'settings') render(false);
    })
    .catch(() => {
      swReady = false;
    });
}

function init() {
  bindGlobalEvents();
  applyTheme();

  route = parseRoute();
  if (route.name === 'quiz') {
    if (!state.active) {
      history.replaceState(null, '', '#/');
      route = { name: 'home', param: null };
      applyRouteParams();
      render(true);
    } else {
      resumeActive();
      if (remainingSeconds(state.active) <= 0) {
        finishActive({ timedOut: true });
      } else {
        applyRouteParams();
        render(true);
      }
    }
  } else {
    applyRouteParams();
    render(true);
  }
  registerServiceWorker();
}

let globalEventsBound = false;
function bindGlobalEvents() {
  if (globalEventsBound) return;
  globalEventsBound = true;
  document.addEventListener('click', handleClick);
  document.addEventListener('input', handleInput);
  document.addEventListener('change', handleChange);
  document.addEventListener('keydown', handleKeydown);
  window.addEventListener('hashchange', handleHashChange);
  window.addEventListener('scroll', updateTopbarScroll, { passive: true });
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (route.name === 'settings' && Date.now() - lastInstallRender > 500) {
      lastInstallRender = Date.now();
      render(false);
    }
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    toast('Darfin Tuntas berhasil dipasang di perangkat.', 'success');
    if (route.name === 'settings') render(false);
  });
}

init();
