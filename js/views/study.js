import { EXAMS, SUBJECT_BY_ID, CPNS_PASSING_TOTAL } from '../config.js';
import { QUESTION_BY_ID } from '../data/index.js';
import {
  computeResults,
  gradeAnswer,
  formatTime,
  formatDuration,
  formatClock,
  DIFFICULTY_LABELS,
} from '../quiz.js';
import { icon, esc, letterAt } from '../ui.js';
import { sessionQuestions, MODE_LABELS, isFullCpnsAttempt } from '../sessions.js';
import {
  examTag,
  subjectTag,
  diffPill,
  optionsListHtml,
  explanationHtml,
  emptyState,
  activeBanner,
  scoreTone,
} from './parts.js';

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function quizKicker(session) {
  const exam = session.examId ? EXAMS[session.examId] : null;
  const label = exam ? exam.short : 'Campuran';
  return `${label} · ${MODE_LABELS[session.mode] || session.mode}`;
}

// ---------------------------------------------------------------------------
// KUIS
// ---------------------------------------------------------------------------
export function renderQuiz(state) {
  const session = state.active;
  if (!session) return '';
  const questions = sessionQuestions(session);
  if (!questions.length) return '';
  const index = Math.max(0, Math.min(session.current || 0, questions.length - 1));
  const q = questions[index];
  const selected = Number.isInteger(session.answers?.[q.id]) ? session.answers[q.id] : null;
  const saved = state.bookmarks.includes(q.id);
  const flagged = (session.flags || []).includes(q.id);
  const revealed = session.mode === 'latihan' && selected !== null;
  const grade = gradeAnswer(q, selected);
  const answeredCount = Object.keys(session.answers || {}).length;
  const flaggedCount = (session.flags || []).length;
  const unanswered = questions.length - answeredCount;
  const pct = Math.round(((index + 1) / questions.length) * 100);

  let feedback = '';
  if (revealed) {
    const weighted = Array.isArray(q.scores);
    let tone = 'notice-success';
    let text = '';
    if (weighted) {
      const earned = q.scores[selected];
      if (earned === 5) {
        text = `<strong>Respons paling tepat!</strong> Skor pilihanmu 5 dari 5.`;
      } else if (earned >= 4) {
        tone = 'notice';
        text = `<strong>Hampir tepat.</strong> Skor pilihanmu ${earned} dari 5. Pilihan berskor 5 adalah respons paling ideal.`;
      } else {
        tone = 'notice-rose';
        text = `<strong>Kurang tepat.</strong> Skor pilihanmu ${earned} dari 5. Pilihan berskor 5 adalah respons paling ideal.`;
      }
    } else if (grade.correct) {
      text = `<strong>Jawaban benar!</strong> Kunci: ${letterAt(q.answer)}.`;
    } else {
      tone = 'notice-rose';
      text = `<strong>Belum tepat.</strong> Jawabanmu ${letterAt(selected)}, kunci: ${letterAt(q.answer)}.`;
    }
    feedback = `<div class="notice ${tone}" style="margin-top:16px">${icon(tone === 'notice-rose' ? 'x' : 'check', 18)}<span>${text}</span></div>${explanationHtml(q, selected)}`;
  }

  const navNums = questions
    .map((item, i) => {
      const ans = session.answers?.[item.id];
      const hasAns = Number.isInteger(ans);
      const cls = ['nav-num'];
      if (hasAns) cls.push('is-answered');
      if (i === index) cls.push('is-current');
      if ((session.flags || []).includes(item.id)) cls.push('is-flagged');
      if (session.mode === 'latihan' && hasAns) {
        const g = gradeAnswer(item, ans);
        if (Array.isArray(item.scores)) {
          if (g.earned === 5) cls.push('is-correct');
          else if (g.earned < 4) cls.push('is-wrong');
        } else {
          cls.push(g.correct ? 'is-correct' : 'is-wrong');
        }
      }
      return `<button class="${cls.join(' ')}" type="button" data-action="quiz-jump" data-index="${i}" aria-label="Soal ${i + 1}${hasAns ? ', sudah dijawab' : ''}${i === index ? ', sedang dibuka' : ''}" ${i === index ? 'aria-current="true"' : ''}>${i + 1}</button>`;
    })
    .join('');

  const isLast = index === questions.length - 1;
  return `<div class="container quiz-page">
    <div class="quiz-top card">
      <button class="icon-btn" type="button" data-action="quiz-exit" aria-label="Simpan & keluar dari kuis">${icon('arrowLeft', 20)}</button>
      <div class="quiz-top-info">
        <div class="quiz-top-kicker">${esc(quizKicker(session))}</div>
        <div class="quiz-top-title">${esc(session.title)}</div>
      </div>
      <div class="quiz-timer" id="quiz-timer" role="timer" aria-label="Sisa waktu">
        ${icon('clock', 18)}<span id="quiz-time">${formatTime(session.durationSec)}</span>
      </div>
    </div>

    <div class="quiz-progress">
      <span class="quiz-progress-label">Soal ${index + 1} dari ${questions.length}</span>
      <div class="bar" role="progressbar" aria-label="Kemajuan soal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
      <span class="quiz-progress-label">${answeredCount} terjawab</span>
    </div>

    <div class="quiz-layout">
      <section class="quiz-main card" aria-label="Soal nomor ${index + 1}">
        <div class="quiz-q-head">
          <span class="quiz-q-num">${index + 1}</span>
          ${examTag(q.exam)} ${subjectTag(q.subject)} ${diffPill(q.difficulty)}
          <div class="q-card-actions">
            <button class="q-bookmark ${saved ? 'is-saved' : ''}" type="button" data-action="toggle-bookmark" data-qid="${esc(q.id)}" aria-label="${saved ? 'Hapus dari soal tersimpan' : 'Simpan soal'}" aria-pressed="${saved}" title="${saved ? 'Hapus dari tersimpan' : 'Simpan soal'}">${icon('bookmark', 17)}</button>
            <button class="q-bookmark ${flagged ? 'is-saved' : ''}" type="button" data-action="quiz-flag" aria-label="${flagged ? 'Hapus tanda ragu-ragu' : 'Tandai ragu-ragu'}" aria-pressed="${flagged}" title="${flagged ? 'Hapus tanda ragu-ragu' : 'Tandai ragu-ragu'}">${icon('flag', 17)}</button>
          </div>
        </div>
        <div class="quiz-q-topic" style="margin-bottom:10px">${esc(q.topic)}</div>
        ${q.passage ? `<div class="passage">${esc(q.passage)}</div>` : ''}
        <p class="q-stem">${esc(q.stem)}</p>
        ${optionsListHtml(q, { selected, reveal: revealed, interactive: !revealed, locked: revealed })}
        ${revealed ? '' : `<p class="quiz-answer-hint">${session.mode === 'latihan' ? `${icon('bulb', 14)} Pilih jawaban untuk melihat pembahasan langsung.` : `${icon('clock', 14)} Mode simulasi: jawaban bisa diubah, pembahasan muncul setelah selesai.`}</p>`}
        ${feedback}
        <div class="quiz-actions">
          <div class="quiz-actions-group">
            <button class="btn btn-secondary btn-sm" type="button" data-action="quiz-prev" ${index === 0 ? 'disabled' : ''}>${icon('chevronLeft', 17)} Sebelumnya</button>
            <button class="btn btn-ghost btn-sm" type="button" data-action="quiz-flag">${icon('flag', 15)} ${flagged ? 'Hapus ragu' : 'Ragu-ragu'}</button>
            ${session.mode === 'simulasi' && selected !== null ? `<button class="btn btn-ghost btn-sm" type="button" data-action="quiz-clear">${icon('rotate', 15)} Hapus jawaban</button>` : ''}
          </div>
          <div class="quiz-actions-group">
            ${isLast ? `<button class="btn btn-accent btn-sm" type="button" data-action="quiz-finish">${icon('check', 17)} Selesai & lihat hasil</button>` : `<button class="btn btn-primary btn-sm" type="button" data-action="quiz-next">Berikutnya ${icon('chevronRight', 17)}</button>`}
          </div>
        </div>
      </section>

      <aside class="quiz-side" aria-label="Navigasi soal">
        <div>
          <h2>Navigasi soal</h2>
          <p class="quiz-side-sub">${questions.length} soal · ${session.mode === 'simulasi' ? 'simulasi' : 'belajar'}</p>
        </div>
        <div class="nav-grid">${navNums}</div>
        <div class="quiz-legend">
          <span><i class="legend-dot is-answered"></i>Dijawab</span>
          <span><i class="legend-dot is-current"></i>Dibuka</span>
          <span><i class="legend-dot is-flag"></i>Ragu-ragu</span>
        </div>
        <hr class="divider" />
        <div class="quiz-side-summary"><span>Terjawab</span><strong>${answeredCount} / ${questions.length}</strong></div>
        <div class="quiz-side-summary"><span>Kosong</span><strong>${unanswered}</strong></div>
        <div class="quiz-side-summary"><span>Ragu-ragu</span><strong>${flaggedCount}</strong></div>
        <button class="btn btn-accent btn-block" type="button" data-action="quiz-finish">${icon('check', 18)} Selesai & lihat hasil</button>
        <p class="quiz-side-sub" style="text-align:center">Jawaban tersimpan otomatis di perangkat.</p>
      </aside>
    </div>
  </div>`;
}

// ---------------------------------------------------------------------------
// HASIL
// ---------------------------------------------------------------------------
function reviewStateOf(q, grade) {
  if (!grade.answered) return 'empty';
  if (Array.isArray(q.scores)) {
    if (grade.earned === 5) return 'correct';
    if (grade.earned >= 4) return 'partial';
    return 'wrong';
  }
  return grade.correct ? 'correct' : 'wrong';
}

function statusLabel(q, grade) {
  if (!grade.answered) return { text: 'Kosong', cls: 'is-empty', iconName: 'clock' };
  if (Array.isArray(q.scores)) {
    if (grade.earned === 5) return { text: 'Skor 5/5', cls: 'is-correct', iconName: 'check' };
    return { text: `Skor ${grade.earned}/5`, cls: grade.earned >= 4 ? 'is-partial' : 'is-wrong', iconName: 'edit' };
  }
  return grade.correct
    ? { text: 'Benar', cls: 'is-correct', iconName: 'check' }
    : { text: 'Salah', cls: 'is-wrong', iconName: 'x' };
}

function cpnsPanel(results) {
  const cards = EXAMS.CPNS.subjects
    .map((subject) => {
      const s = results.cpns.subjects[subject.id];
      if (!s) return '';
      const pct = Math.max(0, Math.min(100, (s.score / s.officialMax) * 100));
      const passLeft = Math.max(0, Math.min(100, (s.passing / s.officialMax) * 100));
      return `<div class="cpns-score-card ${s.pass ? 'is-pass' : 'is-fail'}">
        <div class="cpns-score-top">
          <span class="cpns-score-name">${esc(s.code)}</span>
          <span class="pill ${s.pass ? 'pill-green' : 'pill-rose'}">${icon(s.pass ? 'check' : 'x', 13)} ${s.pass ? 'Lolos' : 'Belum lolos'}</span>
        </div>
        <div class="cpns-score-value">${s.score} <small>/ ${s.officialMax}</small></div>
        <div class="bar ${s.pass ? 'is-green' : 'is-rose'}" style="margin-top:8px" role="progressbar" aria-label="Skor ${esc(s.code)}" aria-valuemin="0" aria-valuemax="${s.officialMax}" aria-valuenow="${s.score}">
          <span style="width:${pct}%"></span><i class="bar-marker" style="left:${passLeft}%" title="Ambang batas ${s.passing}"></i>
        </div>
        <div class="cpns-score-meta"><span>Ambang batas ${s.passing}</span><span>${s.answered}/${s.total} soal dijawab</span></div>
      </div>`;
    })
    .join('');
  return `<section class="panel" aria-labelledby="cpns-panel-title">
    <div class="panel-head">
      <div>
        <h2 id="cpns-panel-title">${icon('medal', 20)} Skor SKD</h2>
        <p>Skor proporsional ke maksimum resmi. Garis pada bar adalah ambang batas tiap subtes.</p>
      </div>
      <span class="pill ${results.cpns.passed ? 'pill-green' : 'pill-rose'}">${icon(results.cpns.passed ? 'trophy' : 'alert', 14)} ${results.cpns.totalScore} / 550 · ${results.cpns.passed ? 'Lolos ambang batas' : 'Belum lolos'}</span>
    </div>
    <div class="cpns-score-grid">${cards}</div>
  </section>`;
}

function subjectPanel(attempt, results, exam) {
  const orderedIds = exam ? exam.subjects.map((s) => s.id) : Object.keys(results.bySubject);
  const ids = orderedIds.filter((id) => results.bySubject[id]);
  for (const id of Object.keys(results.bySubject)) if (!ids.includes(id)) ids.push(id);
  const rows = ids
    .map((subjectId) => {
      const s = results.bySubject[subjectId];
      const subject = SUBJECT_BY_ID[subjectId];
      const pct = Math.round(s.pct);
      return `<div class="breakdown-row">
        <div class="breakdown-top">
          <span>${esc(subject?.code || '')} · ${esc(subject?.name || subjectId)}</span>
          <span>${s.correct}/${s.total} tepat · ${pct}%</span>
        </div>
        <div class="bar is-${scoreTone(pct)}" role="progressbar" aria-label="${esc(subject?.name || subjectId)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></div>
      </div>`;
    })
    .join('');
  return `<section class="panel" aria-labelledby="subject-panel-title">
    <div class="panel-head">
      <div>
        <h2 id="subject-panel-title">${icon('layers', 20)} Rincian per subtes</h2>
        <p>Persentase dihitung dari skor yang diperoleh dibanding skor maksimal tiap subtes.</p>
      </div>
    </div>
    <div class="breakdown-list">${rows}</div>
  </section>`;
}

function topicsPanel(results) {
  const topics = Object.values(results.byTopic).sort((a, b) => a.pct - b.pct);
  const chips = topics
    .map((t) => {
      const pct = Math.round(t.pct);
      const cls = pct < 50 ? 'is-weak' : pct < 75 ? 'is-mid' : 'is-strong';
      return `<span class="topic-chip ${cls}">${esc(t.topic)} <b>${pct}%</b></span>`;
    })
    .join('');
  const weakest = topics.filter((t) => t.pct < 75).slice(0, 3);
  const focus =
    weakest.length > 0
      ? `<div class="notice notice-warn" style="margin-top:14px">${icon('target', 18)}<span><strong>Prioritas perbaikan:</strong> ${weakest.map((t) => esc(t.topic)).join(', ')}. Ulangi soal yang belum tepat atau latih topik ini dari bank soal.</span></div>`
      : `<div class="notice notice-success" style="margin-top:14px">${icon('sparkles', 18)}<span><strong>Mantap!</strong> Semua topik di sesi ini sudah di atas 75%. Pertahankan dengan try out berikutnya.</span></div>`;
  return `<section class="panel" aria-labelledby="topic-panel-title">
    <div class="panel-head">
      <div>
        <h2 id="topic-panel-title">${icon('compass', 20)} Peta penguasaan topik</h2>
        <p>Merah di bawah 50% · kuning 50–74% · hijau 75% ke atas.</p>
      </div>
    </div>
    <div class="topic-chips">${chips}</div>
    ${focus}
  </section>`;
}

function reviewCard(q, index, grade, attempt) {
  const st = statusLabel(q, grade);
  const saved = Boolean(q._saved);
  return `<details class="review-card" data-review-qid="${esc(q.id)}">
    <summary class="review-summary">
      <span class="review-status ${st.cls}" aria-hidden="true">${st.iconName === 'edit' ? grade.earned : icon(st.iconName, 16)}</span>
      <span class="review-summary-body">
        <span class="review-summary-meta">
          <span>Soal ${index + 1}</span>${subjectTag(q.subject)}<span>${esc(q.topic)}</span><span class="pill ${st.cls === 'is-correct' ? 'pill-green' : st.cls === 'is-wrong' ? 'pill-rose' : st.cls === 'is-partial' ? 'pill-amber' : ''}">${st.text}</span>
        </span>
        <span class="review-summary-stem">${esc(q.stem)}</span>
      </span>
      ${icon('chevronDown', 18, 'review-chevron')}
    </summary>
    <div class="review-body">
      ${q.passage ? `<div class="passage">${esc(q.passage)}</div>` : ''}
      <p class="q-stem">${esc(q.stem)}</p>
      ${optionsListHtml(q, { selected: grade.selected, reveal: true, interactive: false })}
      <div class="review-answer-note">
        <span>Jawabanmu: <strong>${grade.selected === null ? 'tidak dijawab' : letterAt(grade.selected)}</strong></span>
        ${Array.isArray(q.scores) ? `<span>Skor: <strong>${grade.earned}/5</strong></span>` : `<span>Kunci: <strong>${letterAt(q.answer)}</strong></span>`}
        ${attempt.flags?.includes(q.id) ? '<span class="pill pill-amber">' + icon('flag', 13) + ' Ragu-ragu</span>' : ''}
      </div>
      ${explanationHtml(q, grade.selected, { rose: st.cls === 'is-wrong' })}
      <div class="modal-actions">
        <button class="btn btn-secondary btn-sm" type="button" data-action="toggle-bookmark" data-qid="${esc(q.id)}">${icon('bookmark', 15)} ${saved ? 'Hapus dari tersimpan' : 'Simpan soal'}</button>
        <button class="btn btn-primary btn-sm" type="button" data-action="practice-question" data-qid="${esc(q.id)}">${icon('play', 15)} Latihan soal ini</button>
      </div>
    </div>
  </details>`;
}

export function renderResult(state, attempt, ui) {
  if (!attempt) {
    return `<div class="container">${emptyState({
      iconName: 'search',
      title: 'Hasil tidak ditemukan',
      text: 'Riwayat percobaan ini tidak ada di perangkat. Mungkin data sudah dihapus atau direset.',
      action: '<a class="btn btn-primary" href="#/stats">' + icon('chart', 17) + ' Lihat statistik</a>',
    })}</div>`;
  }
  const exam = attempt.examId ? EXAMS[attempt.examId] : null;
  const results = computeResults(attempt, QUESTION_BY_ID, exam);
  const isCpns = Boolean(results.cpns) && isFullCpnsAttempt(attempt);
  const passed = isCpns ? results.cpns.passed : null;
  const heroClass = isCpns ? (passed ? 'is-pass' : 'is-fail') : '';
  const ringPct = isCpns ? Math.min(100, Math.round((results.cpns.totalScore / 550) * 100)) : Math.round(results.pct);
  const ringValue = isCpns ? results.cpns.totalScore : `${Math.round(results.pct)}%`;
  const ringLabel = isCpns ? 'dari 550' : 'skor';
  const durationMs = Math.max(0, (attempt.finishedAt || Date.now()) - (attempt.startedAt || Date.now()));
  const title = attempt.title || exam?.name || 'Hasil latihan';
  const kicker = exam ? `${exam.name} · ${MODE_LABELS[attempt.mode] || 'Latihan'}` : MODE_LABELS[attempt.mode] || 'Latihan';
  const summaryLine = isCpns
    ? passed
      ? 'Selamat! Skor simulasi SKD melewati ambang batas TWK, TIU, TKP, dan total 311.'
      : 'Belum melewati ambang batas. Periksa subtes yang skornya di bawah passing grade, lalu perbaiki soal yang belum tepat.'
    : Math.round(results.pct) >= 75
      ? 'Hasil bagus! Pertahankan dengan memperbaiki topik yang masih kuning atau merah.'
      : 'Terus berlatih. Fokuskan dulu pada topik dengan penguasaan terendah di bawah.';

  const reviewItems = attempt.questionIds
    .map((qid) => ({ q: QUESTION_BY_ID[qid], grade: results.grades[qid] }))
    .filter((item) => item.q && item.grade);
  const reviewStates = reviewItems.map((item) => reviewStateOf(item.q, item.grade));
  const counts = {
    all: reviewItems.length,
    correct: reviewStates.filter((s) => s === 'correct').length,
    wrong: reviewStates.filter((s) => s === 'wrong' || s === 'partial').length,
    empty: reviewStates.filter((s) => s === 'empty').length,
    flagged: reviewItems.filter((item) => attempt.flags?.includes(item.q.id)).length,
  };
  const filter = ui.reviewFilter || 'all';
  const filtered = reviewItems
    .map((item, i) => ({ ...item, index: i, state: reviewStates[i] }))
    .filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'wrong') return item.state === 'wrong' || item.state === 'partial';
      if (filter === 'correct') return item.state === 'correct';
      if (filter === 'empty') return item.state === 'empty';
      if (filter === 'flagged') return attempt.flags?.includes(item.q.id);
      return true;
    });
  const filterDefs = [
    ['all', 'Semua'],
    ['wrong', 'Belum tepat'],
    ['correct', 'Tepat'],
    ['empty', 'Kosong'],
    ['flagged', 'Ragu-ragu'],
  ];
  const filterChips = filterDefs
    .map(
      ([key, label]) =>
        `<button class="chip" type="button" data-action="result-filter" data-value="${key}" aria-pressed="${filter === key}">${label} <span class="chip-count">${counts[key]}</span></button>`,
    )
    .join('');
  const attemptWithSaved = { ...attempt };
  const reviewHtml = filtered.length
    ? filtered.map((item) => reviewCard({ ...item.q, _saved: state.bookmarks.includes(item.q.id) }, item.index, item.grade, attemptWithSaved)).join('')
    : emptyState({
        iconName: 'check',
        title: 'Tidak ada soal di filter ini',
        text: 'Coba pilih filter lain untuk melihat pembahasan soal.',
      });

  return `<div class="container page">
    <section class="result-hero ${heroClass}" aria-labelledby="result-title">
      <div class="result-hero-main">
        <span class="eyebrow">${icon('trophy', 15)} Hasil ${esc(exam?.short || 'Latihan')} · ${esc(formatClock(attempt.finishedAt))}</span>
        <h1 id="result-title">${esc(title)}</h1>
        <p class="result-hero-sub">${esc(summaryLine)}</p>
        <div class="result-hero-tags">
          ${attempt.examId ? examTag(attempt.examId) : ''}
          <span class="pill">${icon(attempt.mode === 'simulasi' ? 'clock' : 'bulb', 14)} ${MODE_LABELS[attempt.mode] || 'Latihan'}</span>
          <span class="pill">${icon('clock', 14)} Waktu ${formatDuration(durationMs)}</span>
          ${attempt.timedOut ? '<span class="pill pill-rose">Waktu habis</span>' : ''}
        </div>
        <div class="result-actions">
          ${counts.wrong > 0 ? `<button class="btn btn-secondary" type="button" data-action="retry-attempt" data-attempt="${esc(attempt.id)}">${icon('rotate', 17)} Perbaiki ${counts.wrong} soal belum tepat</button>` : ''}
          <button class="btn btn-ghost" type="button" data-action="repeat-attempt" data-attempt="${esc(attempt.id)}">${icon('rotate', 17)} Ulangi sesi</button>
          <a class="btn btn-ghost" href="#/">${icon('home', 17)} Beranda</a>
        </div>
      </div>
      <div class="result-score">
        <div class="score-ring" style="--p:${ringPct}" role="img" aria-label="${isCpns ? `Skor total ${results.cpns.totalScore} dari 550` : `Skor ${Math.round(results.pct)} persen`}">
          <div class="score-ring-inner">
            <span class="score-ring-value">${ringValue}</span>
            <span class="score-ring-label">${ringLabel}</span>
          </div>
        </div>
        <div class="score-summary-list">
          <div><strong>${results.correct}</strong> dari ${results.total} tepat / skor penuh</div>
          <div><strong>${results.answered}</strong> dijawab · ${results.unanswered} kosong</div>
          ${isCpns ? `<div><strong>${results.cpns.totalScore}</strong> / 550 skor SKD simulasi</div>` : `<div><strong>${results.earned}</strong> / ${results.max} poin</div>`}
          <div><strong>${counts.flagged}</strong> ditandai ragu-ragu</div>
        </div>
      </div>
    </section>

    <div class="result-layout">
      ${isCpns ? cpnsPanel(results) : subjectPanel(attempt, results, exam)}
      ${isCpns ? subjectPanel(attempt, results, exam) : topicsPanel(results)}
    </div>
    ${isCpns ? `<div class="result-layout" style="grid-template-columns:1fr">${topicsPanel(results)}</div>` : ''}

    <section class="review-section" aria-labelledby="review-heading">
      <div class="section-head" style="margin-bottom:12px">
        <div>
          <span class="eyebrow">${icon('bulb', 15)} Pembahasan</span>
          <h2 id="review-heading">Tinjau jawaban & pelajari kuncinya</h2>
          <p>Buka tiap soal untuk melihat jawabanmu, kunci, dan langkah penyelesaian.</p>
        </div>
      </div>
      <div class="review-toolbar">
        <div class="chip-row" role="group" aria-label="Filter pembahasan">${filterChips}</div>
        <span class="pill">${filtered.length} soal ditampilkan</span>
      </div>
      <div class="review-list" id="review-list">${reviewHtml}</div>
    </section>
  </div>`;
}
