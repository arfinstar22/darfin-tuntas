// Kumpulan ikon SVG inline (gaya garis, satu keluarga) dan helper UI kecil.

const PATHS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/>',
  book: '<path d="M12 6.5C10.5 5 8 4.5 4 5v14c4-.5 6.5 0 8 1.5 1.5-1.5 4-2 8-1.5V5c-4-.5-6.5 0-8 1.5Z"/><path d="M12 6.5v14"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.95a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  play: '<path d="m7 4 12 8-12 8Z"/>',
  rotate: '<path d="M3 12a9 9 0 0 1 15.5-6.3L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.3L3 16"/><path d="M3 21v-5h5"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  flame: '<path d="M12 22c4 0 7-2.8 7-6.5 0-2.5-1.4-4.6-3.2-6.3C14.5 7.8 13 5.8 12.5 3c-.6 2-1.3 3.5-2.6 5C8 9.8 5 12.2 5 15.5 5 19.2 8 22 12 22Z"/><path d="M12 18.5c1.5 0 2.6-1.1 2.6-2.5 0-1.1-.7-2-1.7-2.8-.5.8-1.2 1.4-2 2.2-.6.6-.9 1.2-.9 2 0 1 .9 1.1 2 1.1Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
  upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 20h16"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  alert: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 9v5M12 17h.01"/>',
  bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.4 1 2.3h6c0-.9.4-1.8 1-2.3A7 7 0 0 0 12 2Z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H4v2a4 4 0 0 0 4 4M16 6h4v2a4 4 0 0 1-4 4"/><path d="M12 13v4"/><path d="M8 21h8M9 17h6v4H9Z"/>',
  sparkles: '<path d="m12 3 1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3Z"/><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/>',
  filter: '<path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>',
  exit: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  medal: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/>',
  device: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/>',
  bookOpen: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H11v17H4.5A2.5 2.5 0 0 0 2 22V5.5Z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H13v17h6.5A2.5 2.5 0 0 1 22 22V5.5Z"/>',
  school: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11.5V16c2.5 2 7.5 2 10 0v-4.5"/><path d="M21 9v6"/>',
};

export function icon(name, size = 20, extraClass = '') {
  const body = PATHS[name] || PATHS.info;
  return `<svg class="icon ${extraClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

export function esc(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function formatCount(n) {
  return Number(n).toLocaleString('id-ID');
}

export const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function letterAt(i) {
  return LETTERS[i] || '?';
}

let toastTimer = null;
export function toast(message, tone = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  root.innerHTML = `<div class="toast toast-${tone}" role="status">${esc(message)}</div>`;
  const el = root.firstElementChild;
  requestAnimationFrame(() => el?.classList.add('is-in'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el?.classList.remove('is-in');
    setTimeout(() => {
      if (root.firstElementChild === el) root.innerHTML = '';
    }, 220);
  }, 2400);
}

// ---------- Modal ----------
let modalState = null;

export function isModalOpen() {
  return Boolean(modalState);
}

export function openModal({ title = '', body = '', wide = false, onClose = null } = {}) {
  closeModal(true);
  const root = document.getElementById('modal-root');
  const previousFocus = document.activeElement;
  root.innerHTML = `
    <div class="modal-backdrop" data-modal-backdrop>
      <div class="modal ${wide ? 'modal-wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title || 'Dialog')}" tabindex="-1">
        <div class="modal-head">
          <h2 class="modal-title">${esc(title)}</h2>
          <button class="icon-btn" type="button" data-action="modal-close" aria-label="Tutup dialog">${icon('x', 20)}</button>
        </div>
        <div class="modal-body">${body}</div>
      </div>
    </div>`;
  const backdrop = root.querySelector('[data-modal-backdrop]');
  const dialog = root.querySelector('.modal');
  const onBackdrop = (e) => {
    if (e.target === backdrop) closeModal();
  };
  backdrop.addEventListener('click', onBackdrop);
  const onKey = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = [...dialog.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')];
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };
  document.addEventListener('keydown', onKey);
  modalState = { previousFocus, onClose, onKey };
  document.body.classList.add('has-modal');
  requestAnimationFrame(() => {
    const auto = dialog.querySelector('[data-autofocus]');
    (auto || dialog).focus();
  });
  return dialog;
}

export function setModalBody(body) {
  const root = document.getElementById('modal-root');
  const bodyEl = root.querySelector('.modal-body');
  if (bodyEl) bodyEl.innerHTML = body;
}

export function closeModal(silent = false) {
  if (!modalState) {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
    document.body.classList.remove('has-modal');
    return;
  }
  const { previousFocus, onClose, onKey } = modalState;
  modalState = null;
  document.removeEventListener('keydown', onKey);
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
  document.body.classList.remove('has-modal');
  if (!silent && typeof onClose === 'function') onClose();
  if (!silent && previousFocus && typeof previousFocus.focus === 'function') {
    previousFocus.focus({ preventScroll: true });
  }
}

export function confirmModal({ title, message, confirmLabel = 'Ya, lanjutkan', cancelLabel = 'Batal', tone = 'primary', onConfirm }) {
  openModal({
    title,
    body: `
      <p class="modal-text">${esc(message)}</p>
      <div class="modal-actions">
        <button class="btn btn-ghost" type="button" data-action="modal-close">${esc(cancelLabel)}</button>
        <button class="btn ${tone === 'danger' ? 'btn-danger' : 'btn-primary'}" type="button" data-action="modal-confirm" data-autofocus>${esc(confirmLabel)}</button>
      </div>`,
    onClose: () => {
      modalState?.onCancel?.();
    },
  });
  const root = document.getElementById('modal-root');
  const btn = root.querySelector('[data-action="modal-confirm"]');
  btn.addEventListener('click', () => {
    closeModal(true);
    onConfirm?.();
  });
  return modalState;
}

export function qs(sel, el = document) {
  return el.querySelector(sel);
}
export function qsa(sel, el = document) {
  return [...el.querySelectorAll(sel)];
}
