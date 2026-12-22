import { EXAMS, EXAM_LIST, SUBJECT_BY_ID } from '../config.js';
import { TOTAL_QUESTIONS as TOTAL_BANK, getQuestionById, totalCountByExam } from '../data/index.js';
import { bankPage } from '../data/catalog.js';
import { MATERIALS } from '../data/materials.js';
import { icon, esc, formatCount } from '../ui.js';
import { getStreakCount } from '../store.js';
import {
  packagesForExam,
  dailyProgress,
  weakTopics,
  examDurationMinutes,
} from '../sessions.js';
import { bankCard, activeBanner, emptyState } from './parts.js';

const TOTAL_SUBJECTS = EXAM_LIST.reduce((sum, e) => sum + e.subjects.length, 0);
const EXAM_COUNTS = totalCountByExam();
const EXAM_ICONS = { UTBK: 'target', CPNS: 'medal', TKA: 'edit', SMP: 'school' };

// ---------------------------------------------------------------------------
// BERANDA
// ---------------------------------------------------------------------------
export function renderHome(state) {
  const daily = dailyProgress(state);
  const streak = getStreakCount(state);
  const stats = state.stats;
  const accuracy = stats.max ? Math.round((stats.earned / stats.max) * 100) : null;
  const weak = weakTopics(state, 3);
  const active = state.active;

  const examCards = EXAM_LIST.map((exam) => {
    const count = EXAM_COUNTS[exam.id] || 0;
    const facts =
      exam.id === 'CPNS'
        ? `<span class="pill pill-green">${icon('target', 14)} Ambang batas 311</span><span class="pill">${icon('clock', 14)} 100 menit</span>`
        : exam.id === 'UTBK'
          ? `<span class="pill pill-primary">${icon('sparkles', 14)} 7 subtes SNBT</span><span class="pill">${icon('clock', 14)} ${examDurationMinutes('UTBK')} menit</span>`
          : exam.id === 'SMP'
            ? `<span class="pill pill-sky">${icon('school', 14)} 6 mapel SMP/MTs</span><span class="pill">${icon('clock', 14)} ${examDurationMinutes('SMP')} menit</span>`
            : `<span class="pill pill-amber">${icon('edit', 14)} 4 mata pelajaran</span><span class="pill">${icon('clock', 14)} ${examDurationMinutes('TKA')} menit</span>`;
    const examIcon = EXAM_ICONS[exam.id] || 'bookOpen';
    return `<article class="exam-card" style="--exam-color:${exam.color}">
      <div class="exam-card-top">
        <span class="exam-icon">${icon(examIcon, 24)}</span>
        <span class="exam-kicker">${esc(exam.kicker)}</span>
      </div>
      <div>
        <h3>${esc(exam.name)}</h3>
        <p style="margin-top:5px">${esc(exam.description)}</p>
      </div>
      <div class="exam-facts">${facts}<span class="pill">${icon('layers', 14)} ${formatCount(count)} soal</span></div>
      <div class="exam-subjects">${exam.subjects.map((s) => `<span class="exam-subject-chip">${esc(s.code)}</span>`).join('')}</div>
      <div class="exam-card-actions">
        <a class="btn btn-primary btn-sm" href="#/tryout/${exam.id}">${icon('play', 15)} Mulai try out</a>
        <a class="btn-link" href="#/bank/${exam.id}">Bank soal ${icon('arrowRight', 14)}</a>
      </div>
    </article>`;
  }).join('');

  const materiTeasers = EXAM_LIST.map((exam) => {
    const materials = MATERIALS.filter((m) => SUBJECT_BY_ID[m.subjectId]?.examId === exam.id);
    const topics = materials.reduce((sum, m) => sum + m.topics.length, 0);
    return `<a class="materi-teaser" href="#/materi/${esc(exam.id)}" style="--exam-color:${exam.color}">
      <span class="materi-icon">${icon(EXAM_ICONS[exam.id] || 'bookOpen', 20)}</span>
      <span class="materi-teaser-body">
        <strong>${esc(exam.name)}</strong>
        <small>${materials.length} mapel · ${topics} topik</small>
      </span>
      ${icon('arrowRight', 18)}
    </a>`;
  }).join('');

  const weakBlock = weak.length
    ? `<div class="weak-list">${weak
        .map(
          (t) => `<div class="weak-item">
            <div class="weak-item-main">
              <div class="weak-item-title">${esc(t.topic)}</div>
              <div class="weak-item-sub">${esc(SUBJECT_BY_ID[t.subject]?.code || t.subject)} · ${esc(SUBJECT_BY_ID[t.subject]?.name || '')}</div>
            </div>
            ${`<div class="bar is-rose" role="progressbar" aria-label="Penguasaan ${esc(t.topic)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${t.pct}"><span style="width:${t.pct}%"></span></div>`}
            <span class="pill pill-rose">${t.pct}%</span>
            <button class="btn btn-secondary btn-sm" type="button" data-action="start-topic" data-subject="${esc(t.subject)}" data-topic="${esc(t.topic)}">${icon('target', 15)} Latih</button>
          </div>`,
        )
        .join('')}</div>`
    : `<div class="card card-pad" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <div style="font-weight:800">Belum ada topik lemah yang terdeteksi</div>
          <p style="color:var(--muted);font-size:0.9rem">Kerjakan target harian atau satu paket try out. Darfin Tuntas akan menunjukkan topik yang perlu diperkuat.</p>
        </div>
        <button class="btn btn-primary btn-sm" type="button" data-action="start-daily">${icon('sparkles', 15)} Mulai target harian</button>
      </div>`;

  return `<div class="container page">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-grid">
        <div>
          <span class="eyebrow is-light">${icon('sparkles', 15)} Gratis · Offline · Tanpa akun</span>
          <h1 id="hero-title">Belajar terarah, <em>ujian tuntas.</em></h1>
          <p class="hero-copy">Latihan soal UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs dari bank inti orisinal yang selaras kisi-kisi, ditambah variasi generator prosedural yang tak habis. Lengkap dengan timer, pembahasan, materi semua ujian, dan analisis kelemahan.</p>
          <div class="hero-cta">
            <button class="btn btn-accent btn-lg" type="button" data-action="start-daily">${icon('sparkles', 19)} Mulai target harian</button>
            <a class="btn btn-glass btn-lg" href="#/tryout">${icon('zap', 19)} Lihat try out</a>
          </div>
          <div class="hero-meta">
            <span>${icon('book', 15)} ${formatCount(TOTAL_BANK)} soal latihan orisinal</span>
            <span>${icon('layers', 15)} ${TOTAL_SUBJECTS} subtes & mapel</span>
            <span>${icon('device', 15)} Bisa dipakai offline</span>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="mini-float mini-float-a">${icon('chart', 16)} <span>Analisis skor<small>per topik & subtes</small></span></div>
          <div class="mini-quiz">
            <div class="mini-quiz-top">
              <div class="mini-quiz-dots"><i></i><i></i><i></i></div>
              <span class="mini-quiz-timer">${icon('clock', 13)} 00:42</span>
            </div>
            <div class="mini-quiz-q">Jika 3x + 6 = 21, berapakah nilai x?</div>
            <div class="mini-opt"><b>A</b> 3</div>
            <div class="mini-opt is-right"><b>B</b> 5 ${icon('check', 14)}</div>
            <div class="mini-opt"><b>C</b> 7</div>
          </div>
          <div class="mini-float mini-float-b">${icon('bulb', 16)} <span>Pembahasan<small>jelas & ringkas</small></span></div>
        </div>
      </div>
    </section>

    ${active ? activeBanner(active) : ''}

    <div class="daily-strip" aria-label="Ringkasan belajar">
      <div class="daily-card">
        <div class="daily-ring" style="--p:${daily.pct}"><span>${daily.pct}%</span></div>
        <div class="daily-body">
          <div class="daily-label">Target harian</div>
          <div class="daily-value">${daily.answered}/${daily.target} soal</div>
          <div class="daily-sub">${daily.done ? 'Target hari ini tercapai!' : `Kurang ${daily.remaining} soal lagi`}</div>
        </div>
      </div>
      <div class="daily-card">
        <span class="stat-icon is-orange" style="width:42px;height:42px;border-radius:13px">${icon('flame', 21)}</span>
        <div class="daily-body">
          <div class="daily-label">Streak belajar</div>
          <div class="daily-value">${streak} hari</div>
          <div class="daily-sub">${streak > 0 ? 'Terus jaga konsistensi' : 'Mulai hari ini'}</div>
        </div>
      </div>
      <div class="daily-card">
        <span class="stat-icon" style="width:42px;height:42px;border-radius:13px">${icon('book', 21)}</span>
        <div class="daily-body">
          <div class="daily-label">Total dikerjakan</div>
          <div class="daily-value">${stats.answered} soal</div>
          <div class="daily-sub">${stats.sessions} sesi selesai</div>
        </div>
      </div>
      <div class="daily-card">
        <span class="stat-icon is-green" style="width:42px;height:42px;border-radius:13px">${icon('target', 21)}</span>
        <div class="daily-body">
          <div class="daily-label">Akurasi skor</div>
          <div class="daily-value">${accuracy === null ? '—' : `${accuracy}%`}</div>
          <div class="daily-sub">${accuracy === null ? 'Belum ada data' : `${stats.earned} dari ${stats.max} poin`}</div>
        </div>
      </div>
    </div>

    <section class="section" aria-labelledby="exam-heading">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('compass', 15)} Pilih jalur belajarmu</span>
          <h2 id="exam-heading">Empat ujian, satu tempat latihan</h2>
          <p>Semua paket punya timer, pembahasan, dan analisis hasil.</p>
        </div>
        <a class="btn-link" href="#/tryout">Semua paket ${icon('arrowRight', 15)}</a>
      </div>
      <div class="exam-grid">${examCards}</div>
    </section>

    <section class="section" aria-labelledby="materi-heading">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('bookOpen', 15)} Materi semua ujian</span>
          <h2 id="materi-heading">Materi lengkap empat ujian</h2>
          <p>Ringkasan materi UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs beserta strategi dan contoh.</p>
        </div>
        <a class="btn-link" href="#/materi">Semua materi ${icon('arrowRight', 15)}</a>
      </div>
      <div class="materi-teaser-grid">${materiTeasers}</div>
    </section>

    <section class="section" aria-labelledby="weak-heading">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('chart', 15)} Analisis belajar</span>
          <h2 id="weak-heading">Fokus perbaiki yang lemah</h2>
          <p>Topik dengan penguasaan di bawah 80% muncul di sini setelah Anda berlatih.</p>
        </div>
        <a class="btn-link" href="#/stats">Lihat statistik ${icon('arrowRight', 15)}</a>
      </div>
      ${weakBlock}
    </section>

    <section class="section" aria-labelledby="feature-heading">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('sparkles', 15)} Fitur lengkap</span>
          <h2 id="feature-heading">Belajar lebih mudah, bukan sekadar banyak soal</h2>
        </div>
      </div>
      <div class="feature-grid">
        <div class="feature-card">
          <span class="feature-icon">${icon('bulb', 22)}</span>
          <div><h3>Pembahasan tiap soal</h3><p>Mode belajar langsung menampilkan kunci dan langkah berpikir. Simulasi menampilkannya di akhir.</p></div>
        </div>
        <div class="feature-card">
          <span class="feature-icon is-green">${icon('clock', 22)}</span>
          <div><h3>Timer & simulasi resmi</h3><p>Latih manajemen waktu dengan durasi subtes. Skor CPNS diskalakan ke ambang batas resmi.</p></div>
        </div>
        <div class="feature-card">
          <span class="feature-icon is-orange">${icon('chart', 22)}</span>
          <div><h3>Analisis skor & topik</h3><p>Lihat persentase per subtes, topik terlemah, dan riwayat semua percobaan Anda.</p></div>
        </div>
        <div class="feature-card">
          <span class="feature-icon is-sky">${icon('device', 22)}</span>
          <div><h3>Offline & tanpa akun</h3><p>Pasang sebagai aplikasi. Data belajar tersimpan lokal di perangkat dan bisa diekspor.</p></div>
        </div>
      </div>
    </section>

    <p class="notice" style="margin-top:28px">${icon('info', 18)}<span><strong>Catatan konten:</strong> bank berisi ${formatCount(TOTAL_BANK)} soal latihan orisinal yang mengikuti kisi-kisi UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs: soal inti hasil kurasi serta variasi prosedural dari generator. Semua soal bukan naskah resmi, bukan bocoran, dan bukan arsip soal tahun sebelumnya. Skor UTBK, TKA, dan SMP adalah persentase; skor CPNS adalah simulasi proporsional, bukan skor CAT resmi.</span></p>
  </div>`;
}

// ---------------------------------------------------------------------------
// BANK SOAL
// ---------------------------------------------------------------------------
export function bankResultsHtml(state, ui) {
  const page = bankPage(ui.bank);
  const saved = new Set(state.bookmarks);
  const query = (ui.bank.query || '').trim();
  const cards = page.items.map((q) => bankCard(q, saved.has(q.id))).join('');
  const meta = `<div class="filter-meta">
      <span>Menampilkan <strong>${formatCount(page.shown)}</strong> dari <strong>${formatCount(page.total)}</strong> soal${query ? ` untuk “${esc(query)}”` : ''} · ${formatCount(page.coreTotal)} inti + ${formatCount(page.lazyTotal)} variasi generator</span>
      ${page.total ? `<span>Klik “Lihat soal” untuk pembahasan</span>` : ''}
    </div>`;
  if (!page.total) {
    return `${meta}<div style="margin-top:14px">${emptyState({
      iconName: 'search',
      title: 'Soal tidak ditemukan',
      text: 'Coba kata kunci lain atau longgarkan filter ujian, subtes, dan kesulitan.',
      action: '<button class="btn btn-secondary btn-sm" type="button" data-action="bank-reset">' + icon('rotate', 15) + ' Reset filter</button>',
    })}</div>`;
  }
  return `${meta}
    <div class="bank-grid" style="margin-top:14px">${cards}</div>
    ${page.hasMore ? `<div class="bank-more"><button class="btn btn-secondary" type="button" data-action="bank-more">${icon('chevronDown', 17)} Muat ${Math.min(12, page.total - page.shown)} soal lagi</button></div>` : ''}`;
}

export function renderBank(state, ui) {
  const f = ui.bank;
  const examChips = [`<button class="chip" type="button" data-action="bank-exam" data-value="ALL" aria-pressed="${f.exam === 'ALL'}">Semua <span class="chip-count">${formatCount(TOTAL_BANK)}</span></button>`]
    .concat(
      EXAM_LIST.map(
        (exam) =>
          `<button class="chip" type="button" data-action="bank-exam" data-value="${exam.id}" aria-pressed="${f.exam === exam.id}">${esc(exam.short)} <span class="chip-count">${formatCount(EXAM_COUNTS[exam.id] || 0)}</span></button>`,
      ),
    )
    .join('');

  const subjects = f.exam === 'ALL' ? Object.values(SUBJECT_BY_ID) : EXAMS[f.exam].subjects.map((s) => SUBJECT_BY_ID[s.id]);
  const subjectOptions = [`<option value="ALL">Semua subtes / mapel</option>`]
    .concat(subjects.map((s) => `<option value="${s.id}" ${f.subject === s.id ? 'selected' : ''}>${esc(s.code)} — ${esc(s.name)}</option>`))
    .join('');
  const diffOptions = [
    ['ALL', 'Semua tingkat'],
    ['mudah', 'Mudah'],
    ['sedang', 'Sedang'],
    ['sulit', 'Sulit'],
  ]
    .map(([value, label]) => `<option value="${value}" ${f.difficulty === value ? 'selected' : ''}>${label}</option>`)
    .join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('book', 15)} Bank soal</span>
        <h1>Jelajahi ${formatCount(TOTAL_BANK)} soal latihan</h1>
        <p class="lead">Gabungan soal inti orisinal yang selaras kisi-kisi dan variasi generator prosedural. Cari berdasarkan ujian, subtes, tingkat kesulitan, atau kata kunci, lalu simpan favorit untuk dilatih ulang.</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-secondary btn-sm" href="#/bookmarks">${icon('bookmark', 16)} Tersimpan (${state.bookmarks.length})</a>
      </div>
    </div>

    <div class="filter-panel">
      <div class="chip-row" role="group" aria-label="Filter ujian">${examChips}</div>
      <div class="filter-row filter-row-3">
        <div class="field">
          <label for="bank-subject">Subtes / mapel</label>
          <select class="select" id="bank-subject" data-bank-select="subject">${subjectOptions}</select>
        </div>
        <div class="field">
          <label for="bank-difficulty">Tingkat kesulitan</label>
          <select class="select" id="bank-difficulty" data-bank-select="difficulty">${diffOptions}</select>
        </div>
        <div class="field">
          <label for="bank-search">Cari kata kunci</label>
          <div class="search-wrap">
            <span>${icon('search', 18)}</span>
            <input class="input" id="bank-search" type="search" placeholder="Misal: silogisme, peluang, Pancasila" value="${esc(f.query)}" autocomplete="off" data-bank-search />
          </div>
        </div>
      </div>
    </div>

    <div id="bank-results">${bankResultsHtml(state, ui)}</div>
  </div>`;
}

// ---------------------------------------------------------------------------
// BOOKMARK
// ---------------------------------------------------------------------------
export function renderBookmarks(state, ui) {
  const all = state.bookmarks.map((id) => getQuestionById(id)).filter(Boolean);
  const filterExam = ui.bookmarkExam || 'ALL';
  const list = filterExam === 'ALL' ? all : all.filter((q) => q.exam === filterExam);
  const chips = [
    `<button class="chip" type="button" data-action="bookmark-filter" data-value="ALL" aria-pressed="${filterExam === 'ALL'}">Semua <span class="chip-count">${all.length}</span></button>`,
    ...EXAM_LIST.map(
      (exam) =>
        `<button class="chip" type="button" data-action="bookmark-filter" data-value="${exam.id}" aria-pressed="${filterExam === exam.id}">${esc(exam.short)} <span class="chip-count">${all.filter((q) => q.exam === exam.id).length}</span></button>`,
    ),
  ].join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('bookmark', 15)} Soal tersimpan</span>
        <h1>Soal yang ingin kamu kuasai</h1>
        <p class="lead">Simpan soal dari bank soal, sesi kuis, atau pembahasan hasil. Latih semuanya dalam satu sesi kapan saja.</p>
      </div>
      ${all.length ? `<button class="btn btn-primary" type="button" data-action="practice-bookmarks">${icon('play', 17)} Latih ${filterExam === 'ALL' ? all.length : list.length} soal tersimpan</button>` : ''}
    </div>
    ${all.length ? `<div class="chip-row" style="margin-bottom:16px" role="group" aria-label="Filter ujian">${chips}</div>` : ''}
    ${
      !all.length
        ? emptyState({
            iconName: 'bookmark',
            title: 'Belum ada soal tersimpan',
            text: 'Buka bank soal atau kerjakan kuis, lalu tekan ikon bookmark pada soal yang ingin diulang.',
            action: '<a class="btn btn-primary" href="#/bank">' + icon('book', 17) + ' Jelajahi bank soal</a>',
          })
        : !list.length
          ? emptyState({
              iconName: 'bookmark',
              title: 'Tidak ada soal tersimpan di ujian ini',
              text: 'Pilih filter ujian lain atau simpan soal baru dari bank soal.',
            })
          : `<div class="bank-grid">${list.map((q) => bankCard(q, true)).join('')}</div>`
    }
  </div>`;
}

// ---------------------------------------------------------------------------
// TRY OUT
// ---------------------------------------------------------------------------
function renderPackageCard(pkg, exam) {
  const tags = pkg.tags
    .map((tag, i) => {
      const cls = i === 0 ? 'pill pill-primary' : i === 1 ? 'pill pill-sky' : 'pill';
      return `<span class="${cls}">${esc(tag)}</span>`;
    })
    .join('');
  const meta = `<div class="package-meta">
      ${tags}
      <span class="pill ${pkg.mode === 'simulasi' ? 'pill-amber' : 'pill-green'}">${icon(pkg.mode === 'simulasi' ? 'clock' : 'bulb', 14)} ${pkg.mode === 'simulasi' ? 'Simulasi' : 'Belajar'}</span>
    </div>`;
  const title = pkg.kind === 'package' ? pkg.title : pkg.title;
  const desc = pkg.description;
  const btn = `<button class="btn ${pkg.featured ? 'btn-primary btn-lg' : 'btn-secondary'} btn-block" type="button" data-action="start-package" data-package="${esc(pkg.id)}">${icon('play', 17)} ${pkg.featured ? 'Mulai simulasi' : 'Latihan sekarang'}</button>`;
  return `<article class="package-card ${pkg.featured ? 'is-featured' : ''}">
    <div class="package-top">
      ${pkg.featured ? `<span class="pill pill-amber">${icon('trophy', 14)} Paket lengkap</span>` : `<span class="exam-tag" style="--exam-color:${exam.color}">${esc(pkg.code)}</span>`}
    </div>
    <h3>${esc(title)}</h3>
    <p>${esc(desc)}</p>
    ${meta}
    ${btn}
  </article>`;
}

export function renderTryout(state, ui) {
  const selected = ui.tryoutExam || 'ALL';
  const tabs = [
    `<button class="chip" type="button" data-action="tryout-filter" data-value="ALL" aria-pressed="${selected === 'ALL'}">Semua</button>`,
    ...EXAM_LIST.map(
      (exam) =>
        `<button class="chip" type="button" data-action="tryout-filter" data-value="${exam.id}" aria-pressed="${selected === exam.id}">${esc(exam.short)}</button>`,
    ),
  ].join('');

  const exams = selected === 'ALL' ? EXAM_LIST : EXAM_LIST.filter((e) => e.id === selected);
  const sections = exams
    .map((exam) => {
      const packages = packagesForExam(exam.id);
      const full = packages.find((p) => p.featured);
      const subjects = packages.filter((p) => !p.featured);
      const passing =
        exam.id === 'CPNS'
          ? `<span class="pill pill-green">${icon('target', 14)} Passing grade TWK 65 · TIU 80 · TKP 166</span>`
          : exam.id === 'UTBK'
            ? `<span class="pill pill-primary">${icon('info', 14)} Mengikuti 7 subtes SNBT terbaru</span>`
            : exam.id === 'SMP'
              ? `<span class="pill pill-sky">${icon('school', 14)} 6 mapel: Matematika, B. Indonesia, B. Inggris, IPA, IPS, PPKn</span>`
              : `<span class="pill pill-amber">${icon('info', 14)} Matematika, B. Indonesia, B. Inggris, Penalaran</span>`;
      return `<section class="tryout-exam" id="exam-${exam.id}" style="--exam-color:${exam.color}" aria-labelledby="tryout-${exam.id}">
        <div class="tryout-hero">
          <div class="tryout-hero-head">
            <span class="exam-icon">${icon(exam.id === 'CPNS' ? 'medal' : exam.id === 'UTBK' ? 'target' : exam.id === 'SMP' ? 'school' : 'edit', 24)}</span>
            <div>
              <h2 id="tryout-${exam.id}">${esc(exam.name)}</h2>
              <p>${esc(exam.description)}</p>
            </div>
          </div>
          <div class="tryout-hero-meta">
            <span class="pill">${icon('layers', 14)} ${formatCount(EXAM_COUNTS[exam.id] || 0)} soal</span>
            <span class="pill">${icon('clock', 14)} Simulasi ${examDurationMinutes(exam.id)} menit</span>
            ${passing}
          </div>
        </div>
        <div class="package-grid">
          ${renderPackageCard(full, exam)}
          ${subjects.map((p) => renderPackageCard(p, exam)).join('')}
        </div>
      </section>`;
    })
    .join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('zap', 15)} Try out & paket latihan</span>
        <h1>Pilih paket, mulai saat siap</h1>
        <p class="lead">Mode belajar menampilkan pembahasan setiap kali menjawab. Mode simulasi menyembunyikan pembahasan sampai selesai dan memakai timer ujian. Simulasi lengkap berisi 110 soal CPNS, 84 soal UTBK, 40 soal TKA, atau 72 soal SMP; paket subtes dan mapel berisi hingga 15 soal pilihan dari bank inti dan variasi generator.</p>
      </div>
      <a class="btn btn-secondary btn-sm" href="#/bank">${icon('book', 16)} Cari soal tertentu</a>
    </div>
    ${state.active ? activeBanner(state.active) : ''}
    <div class="chip-row" style="margin-top:${state.active ? '16px' : '0'}" role="group" aria-label="Filter ujian">${tabs}</div>
    ${sections}
    <p class="notice" style="margin-top:26px">${icon('info', 18)}<span><strong>Cara penilaian &amp; catatan konten:</strong> UTBK, TKA, dan SMP/MTs memakai persentase skor. CPNS SKD memakai skor proporsional ke maksimum resmi TWK 150, TIU 175, TKP 225 dengan ambang batas TWK 65, TIU 80, TKP 166, dan total 311; skor ini simulasi, bukan skor CAT resmi. Semua soal adalah latihan orisinal dari bank inti dan generator prosedural, bukan naskah resmi, bocoran, atau arsip soal tahun sebelumnya.</span></p>
  </div>`;
}

// ---------------------------------------------------------------------------
// PENGATURAN
// ---------------------------------------------------------------------------
export function renderSettings(state, { swReady = false, canInstall = false } = {}) {
  const theme = state.settings.theme || 'system';
  const themeBtn = (value, label, iconName) =>
    `<button class="theme-option" type="button" data-action="set-theme" data-value="${value}" aria-pressed="${theme === value}">${icon(iconName, 22)}<span>${label}</span></button>`;
  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('settings', 15)} Pengaturan</span>
        <h1>Atur pengalaman belajarmu</h1>
        <p class="lead">Darfin Tuntas bekerja tanpa akun. Semua pengaturan, riwayat, dan bookmark disimpan di perangkat ini.</p>
      </div>
    </div>
    <div class="settings-grid">
      <section class="settings-card" aria-labelledby="set-theme">
        <h2 id="set-theme">${icon('sun', 21)} Tampilan</h2>
        <p>Pilih tema yang nyaman untuk mata. Mode sistem mengikuti pengaturan perangkat.</p>
        <div class="theme-options" role="group" aria-label="Tema tampilan">
          ${themeBtn('light', 'Terang', 'sun')}
          ${themeBtn('dark', 'Gelap', 'moon')}
          ${themeBtn('system', 'Sistem', 'device')}
        </div>
      </section>

      <section class="settings-card" aria-labelledby="set-offline">
        <h2 id="set-offline">${icon('device', 21)} Aplikasi & offline</h2>
        <p>Pasang Darfin Tuntas di layar utama agar tampil seperti aplikasi dan tetap bisa dibuka tanpa internet setelah kunjungan pertama. Bisa juga unduh APK Android untuk dipasang langsung tanpa Play Store.</p>
        <div class="btn-row">
          <button class="btn btn-primary" type="button" data-action="install-app">${icon('download', 17)} ${canInstall ? 'Pasang aplikasi' : 'Cara pasang aplikasi'}</button>
          <a class="btn btn-secondary" href="android/DarfinTuntas.apk" download>${icon('download', 17)} Unduh APK Android</a>
        </div>
        <div class="notice ${swReady ? 'notice-success' : ''}" style="margin-top:14px">
          ${icon(swReady ? 'check' : 'info', 17)}
          <span>${swReady ? '<strong>Mode offline siap.</strong> Bank soal, font, dan tampilan sudah tersimpan di cache peramban.' : '<strong>Mode offline belum aktif.</strong> Buka lewat http://localhost atau HTTPS agar service worker dapat bekerja.'}</span>
        </div>
      </section>

      <section class="settings-card" aria-labelledby="set-data">
        <h2 id="set-data">${icon('layers', 21)} Data belajar</h2>
        <p>Cadangkan bookmark, riwayat, dan statistik ke file JSON, atau pulihkan dari cadangan di perangkat lain.</p>
        <div class="settings-actions">
          <button class="btn btn-secondary btn-sm" type="button" data-action="export-data">${icon('download', 16)} Ekspor data</button>
          <button class="btn btn-secondary btn-sm" type="button" data-action="import-data">${icon('upload', 16)} Impor data</button>
          <button class="btn btn-danger btn-sm" type="button" data-action="reset-data">${icon('trash', 16)} Reset semua data</button>
        </div>
        <input type="file" id="import-file" accept="application/json,.json" class="sr-only" data-import-file />
      </section>

      <section class="settings-card" aria-labelledby="set-keys">
        <h2 id="set-keys">${icon('zap', 21)} Pintasan saat mengerjakan</h2>
        <p>Percepat navigasi kuis saat memakai papan ketik.</p>
        <div class="kbd-row">
          <span><kbd>A</kbd>–<kbd>E</kbd> pilih jawaban</span>
          <span><kbd>←</kbd> <kbd>→</kbd> soal sebelumnya / berikutnya</span>
          <span><kbd>F</kbd> tandai ragu-ragu</span>
          <span><kbd>Esc</kbd> tutup dialog</span>
        </div>
      </section>

      <section class="settings-card is-wide" aria-labelledby="set-about">
        <h2 id="set-about">${icon('info', 21)} Tentang Darfin Tuntas & catatan konten</h2>
        <p>Darfin Tuntas adalah aplikasi latihan mandiri gratis untuk UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs. Tidak ada akun, iklan, atau pelacakan; seluruh data belajar tersimpan lokal di peramban.</p>
        <div class="notice">
          ${icon('info', 18)}
          <span><strong>Bank soal:</strong> ${formatCount(TOTAL_BANK)} soal latihan orisinal yang mengikuti kisi-kisi terbaru (${EXAM_LIST.map((e) => `${e.short} ${formatCount(EXAM_COUNTS[e.id] || 0)}`).join(' · ')}), yaitu gabungan soal inti kurasi dan variasi generator prosedural. Semua soal bukan naskah resmi, bukan bocoran, dan bukan arsip soal tahun sebelumnya. Skor CPNS adalah simulasi proporsional, bukan skor CAT resmi.</span>
        </div>
      </section>
    </div>
  </div>`;
}
