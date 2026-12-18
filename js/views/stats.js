import { EXAMS, SUBJECT_BY_ID } from '../config.js';
import { QUESTION_BY_ID, TOTAL_QUESTIONS } from '../data/index.js';
import { computeResults, formatClock, formatDuration } from '../quiz.js';
import { getLast7Days, getStreakCount } from '../store.js';
import { icon, esc, formatCount } from '../ui.js';
import { topicMastery, subjectMastery, MODE_LABELS, isFullCpnsAttempt } from '../sessions.js';
import { examTag, barHtml, emptyState, scoreTone } from './parts.js';

function historySummary(attempt) {
  const exam = attempt.examId ? EXAMS[attempt.examId] : null;
  const results = computeResults(attempt, QUESTION_BY_ID, exam);
  if (results.cpns && isFullCpnsAttempt(attempt)) {
    return {
      main: `${results.cpns.totalScore}`,
      sub: `/550 · ${results.cpns.passed ? 'Lolos' : 'Belum lolos'}`,
      tone: results.cpns.passed ? 'pill-green' : 'pill-rose',
    };
  }
  const pct = Math.round(results.pct);
  return { main: `${pct}%`, sub: `${results.correct}/${results.total} tepat`, tone: `pill-${scoreTone(pct)}` };
}

export function renderStats(state, ui) {
  const stats = state.stats;
  const accuracy = stats.max ? Math.round((stats.earned / stats.max) * 100) : null;
  const streak = getStreakCount(state);
  const days = getLast7Days(state);
  const maxAnswered = Math.max(10, ...days.map((d) => d.answered));
  const weak = topicMastery(state).filter((t) => t.pct < 80).slice(0, 5);
  const masteryRows = subjectMastery(state);
  const history = state.history || [];
  const limit = ui.historyLimit || 10;
  const visible = history.slice(0, limit);

  const chartCols = days
    .map((d) => {
      const height = d.answered > 0 ? Math.max(8, Math.round((d.answered / maxAnswered) * 100)) : 4;
      return `<div class="chart-col ${d.isToday ? 'is-today' : ''}" aria-label="${esc(d.label)}, ${d.dateNum}: ${d.answered} soal">
        <span class="chart-count">${d.answered || '–'}</span>
        <div class="chart-track"><div class="chart-fill" style="--h:${height}%"></div></div>
        <span class="chart-day">${d.label}</span>
        <span class="chart-date">${d.dateNum}</span>
      </div>`;
    })
    .join('');

  const weakRows = weak.length
    ? `<div class="weak-list">${weak
        .map(
          (t) => `<div class="weak-item">
            <div class="weak-item-main">
              <div class="weak-item-title">${esc(t.topic)}</div>
              <div class="weak-item-sub">${esc(SUBJECT_BY_ID[t.subject]?.code || t.subject)} · ${esc(SUBJECT_BY_ID[t.subject]?.name || '')} · ${t.answered} soal dikerjakan</div>
            </div>
            ${barHtml(t.pct, 'rose')}
            <span class="pill pill-rose">${t.pct}%</span>
            <button class="btn btn-secondary btn-sm" type="button" data-action="start-topic" data-subject="${esc(t.subject)}" data-topic="${esc(t.topic)}">${icon('play', 14)} Latih</button>
          </div>`,
        )
        .join('')}</div>`
    : `<div class="notice notice-success">${icon('sparkles', 18)}<span>${stats.answered ? '<strong>Semua topik yang dilatih sudah di atas 80%.</strong> Coba simulasi penuh untuk uji kemampuan.' : '<strong>Belum ada data topik.</strong> Selesaikan satu sesi latihan untuk melihat analisis topik.'}</span></div>`;

  const masteryCards = masteryRows
    .map((row) => {
      const exam = EXAMS[row.examId];
      const pct = row.pct;
      const tone = pct === null ? '' : scoreTone(pct);
      return `<div class="mastery-card">
        <div class="mastery-top">
          <span class="mastery-name">${examTag(row.examId)} <span>${esc(row.name)}</span></span>
          <span class="mastery-pct" style="color:${pct === null ? 'var(--muted)' : `var(--${tone === 'green' ? 'accent-ink' : tone === 'amber' ? 'amber-ink' : 'rose-ink'})`}">${pct === null ? 'Belum' : `${pct}%`}</span>
        </div>
        ${pct === null ? `<div class="bar" aria-hidden="true"><span style="width:0%"></span></div>` : barHtml(pct, tone)}
        <div class="mastery-sub">${pct === null ? 'Belum dilatih' : `${row.answered} soal dijawab · ${row.earned}/${row.max} poin`} · total ${formatCount(row.total)} soal tersedia</div>
      </div>`;
    })
    .join('');

  const historyItems = visible
    .map((attempt) => {
      const summary = historySummary(attempt);
      const duration = Math.max(0, (attempt.finishedAt || 0) - (attempt.startedAt || 0));
      return `<div class="history-item">
        ${attempt.examId ? examTag(attempt.examId) : ''}
        <div class="history-main">
          <div class="history-title">${esc(attempt.title || 'Latihan')}</div>
          <div class="history-meta">
            <span>${icon('clock', 13)} ${esc(formatClock(attempt.finishedAt))}</span>
            <span>${MODE_LABELS[attempt.mode] || 'Latihan'}</span>
            <span>${formatDuration(duration)}</span>
          </div>
        </div>
        <div class="history-score">
          <strong>${summary.main}</strong>
          <span>${summary.sub}</span>
        </div>
        <div class="history-actions">
          <a class="icon-btn" href="#/result/${esc(attempt.id)}" aria-label="Lihat hasil ${esc(attempt.title || '')}" title="Lihat hasil">${icon('eye', 18)}</a>
          <button class="icon-btn" type="button" data-action="delete-history" data-attempt="${esc(attempt.id)}" aria-label="Hapus riwayat ${esc(attempt.title || '')}" title="Hapus dari riwayat">${icon('trash', 18)}</button>
        </div>
      </div>`;
    })
    .join('');

  return `<div class="container page">
    <div class="page-head">
      <div>
        <span class="eyebrow">${icon('chart', 15)} Statistik belajar</span>
        <h1>Pantau perkembanganmu</h1>
        <p class="lead">Lihat konsistensi harian, subtes yang kuat, topik yang perlu diperbaiki, dan seluruh riwayat percobaan.</p>
      </div>
      <button class="btn btn-primary" type="button" data-action="start-daily">${icon('sparkles', 17)} Mulai target harian</button>
    </div>

    <div class="stat-grid">
      <div class="stat-tile">
        <div class="stat-tile-top"><span>Total dikerjakan</span><span class="stat-icon">${icon('book', 17)}</span></div>
        <div class="stat-value">${stats.answered}</div>
        <div class="stat-sub">soal dari ${formatCount(TOTAL_QUESTIONS)} bank soal</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-top"><span>Akurasi skor</span><span class="stat-icon is-green">${icon('target', 17)}</span></div>
        <div class="stat-value">${accuracy === null ? '—' : `${accuracy}%`}</div>
        <div class="stat-sub">${accuracy === null ? 'belum ada data' : `${stats.earned} / ${stats.max} poin`}</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-top"><span>Sesi selesai</span><span class="stat-icon is-sky">${icon('check', 17)}</span></div>
        <div class="stat-value">${stats.sessions}</div>
        <div class="stat-sub">latihan & simulasi</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-top"><span>Streak belajar</span><span class="stat-icon is-orange">${icon('flame', 17)}</span></div>
        <div class="stat-value">${streak} hari</div>
        <div class="stat-sub">${streak ? 'jaga momentum!' : 'mulai hari ini'}</div>
      </div>
    </div>

    <div class="stats-top" style="margin-top:16px">
      <section class="chart-card" aria-labelledby="chart-title">
        <div class="panel-head" style="margin-bottom:0">
          <div>
            <h2 id="chart-title" style="font-size:1.2rem">${icon('chart', 20)} Aktivitas 7 hari terakhir</h2>
            <p>Jumlah soal yang dijawab per hari. Target harian: 10 soal.</p>
          </div>
          <span class="pill pill-primary">${icon('flame', 14)} ${days.reduce((sum, d) => sum + d.answered, 0)} soal minggu ini</span>
        </div>
        <div class="chart-bars" role="img" aria-label="Grafik batang jumlah soal per hari selama tujuh hari terakhir">${chartCols}</div>
      </section>

      <section class="chart-card" aria-labelledby="weak-stats-title">
        <div class="panel-head" style="margin-bottom:12px">
          <div>
            <h2 id="weak-stats-title" style="font-size:1.2rem">${icon('target', 20)} Topik perlu perhatian</h2>
            <p>Diurutkan dari penguasaan terendah di bawah 80%.</p>
          </div>
        </div>
        ${weakRows}
      </section>
    </div>

    <section class="section" aria-labelledby="mastery-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('layers', 15)} Penguasaan subtes</span>
          <h2 id="mastery-title">Kekuatan tiap subtes & mapel</h2>
          <p>Persentase skor dari seluruh latihan yang pernah dikerjakan di Darfin Tuntas.</p>
        </div>
      </div>
      <div class="mastery-grid">${masteryCards}</div>
    </section>

    <section class="section" aria-labelledby="history-title">
      <div class="section-head">
        <div>
          <span class="eyebrow">${icon('clock', 15)} Riwayat</span>
          <h2 id="history-title">Percobaan terakhir</h2>
          <p>${history.length ? `${history.length} percobaan tersimpan di perangkat ini.` : 'Belum ada percobaan yang selesai.'}</p>
        </div>
      </div>
      ${
        history.length
          ? `<div class="history-list">${historyItems}</div>
             ${visible.length < history.length ? `<div class="bank-more"><button class="btn btn-secondary" type="button" data-action="history-more">${icon('chevronDown', 17)} Tampilkan ${Math.min(10, history.length - visible.length)} riwayat lagi</button></div>` : ''}`
          : emptyState({
              iconName: 'chart',
              title: 'Belum ada riwayat',
              text: 'Selesaikan satu paket latihan atau simulasi. Hasil lengkap dan pembahasan akan tersimpan di sini.',
              action: '<a class="btn btn-primary" href="#/tryout">' + icon('zap', 17) + ' Mulai try out</a>',
            })
      }
    </section>
  </div>`;
}
