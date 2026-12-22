import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, SUBJECT_BY_ID } from '../js/config.js';
import { DIFFICULTIES } from '../js/quiz.js';
import { QUESTIONS } from '../js/data/index.js';

const CURATED = QUESTIONS.filter((q) => q.source !== 'generator');
const fmtId = (n) => String(n).replace(/\B(?=(?:\d{3})+(?!\d))/g, '.');

function parseIdNumber(text, label) {
  const match = String(text).replaceAll('−', '-').match(/-?\d[\d.]*(?:,\d+)?/);
  assert.ok(match, `cannot parse number from "${text}" (${label})`);
  return Number(match[0].replaceAll('.', '').replace(',', '.'));
}

function assertKeyText(q, expected, label, explanationNeedle = null) {
  const matches = q.options.flatMap((option, index) => (option === expected ? [index] : []));
  assert.equal(matches.length, 1, `expected option "${expected}" must appear once (${label}): ${JSON.stringify(q.options)}`);
  assert.equal(q.answer, matches[0], `answer index does not point to "${expected}" (${label})`);
  if (explanationNeedle) {
    assert.ok(q.explanation.includes(explanationNeedle), `explanation missing "${explanationNeedle}" (${label}): ${q.explanation}`);
  }
}

const ORACLES = {};
const idNumber = (n) => String(n).replace('.', ',');
const minus = (n) => String(n).replace('-', '−');

Object.assign(ORACLES, {
  'utbk-pu-03': (q) => {
    let term = 4;
    for (let i = 0; i < 5; i++) term = term * 2 - 1;
    assertKeyText(q, String(term), q.id, '49×2−1=97');
  },
  'utbk-pu-07': (q) => {
    const seats = Array(5).fill(null);
    seats[2] = 'C';
    seats[1] = 'A';
    seats[4] = 'B';
    seats[3] = 'D';
    seats[0] = 'E';
    assertKeyText(q, seats[0], q.id, 'ujung kiri ditempati E');
  },
  'utbk-pu-11': (q) => {
    const codes = [...'BDGK'].map((ch) => ch.charCodeAt(0) - 64);
    const step = codes[codes.length - 1] - codes[codes.length - 2] + 1;
    const next = codes[codes.length - 1] + step;
    assertKeyText(q, String.fromCharCode(64 + next), q.id, 'P(16)');
  },
  'utbk-pu-12': (q) => {
    const passed = 400 * 0.6;
    const hired = passed * 0.25;
    assertKeyText(q, String(hired), q.id, '25% × 240 = 60');
  },
  'utbk-pk-01': (q) => {
    const [a, b, c] = [1, -5, 6];
    const disc = Math.sqrt(b * b - 4 * a * c);
    const p = (-b + disc) / (2 * a);
    const r = (-b - disc) / (2 * a);
    assertKeyText(q, String(p * p + r * r), q.id, '25 − 12 = 13');
  },
  'utbk-pk-02': (q) => assertKeyText(q, String(2026 % 7), q.id, '2026 − 2023 = 3'),
  'utbk-pk-03': (q) => {
    const a = (7 + 3) / 2;
    assertKeyText(q, String(2 * (2 * a) - 3), q.id, '2(10) − 3 = 17');
  },
  'utbk-pk-04': (q) => {
    const area = 0.5 * 6 * 8;
    assertKeyText(q, `${area} cm²`, q.id, '½ × 6 × 8 = 24');
  },
  'utbk-pk-05': (q) => {
    const data = [4, 6, 6, 8, 10];
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
    const median = [...data].sort((x, y) => x - y)[Math.floor(data.length / 2)];
    const diff = Number((mean - median).toFixed(1));
    assertKeyText(q, idNumber(diff), q.id, 'Selisih = 0,8');
  },
  'utbk-pk-06': (q) => {
    let favorable = 0;
    for (let d1 = 1; d1 <= 6; d1++) for (let d2 = 1; d2 <= 6; d2++) if (d1 + d2 === 8) favorable++;
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(favorable, 36);
    assertKeyText(q, `${favorable / g}/${36 / g}`, q.id, '5 dari 36');
  },
  'utbk-pk-07': (q) => {
    const [a, b, c] = [1, -1, -6];
    const disc = Math.sqrt(b * b - 4 * a * c);
    const roots = [(-b - disc) / (2 * a), (-b + disc) / (2 * a)].sort((x, y) => x - y);
    assertKeyText(q, `${minus(roots[0])} < x < ${roots[1]}`, q.id, '−2 < x < 3');
  },
  'utbk-pk-08': (q) => {
    const digits = [1, 2, 3, 4];
    const evenLast = digits.filter((d) => d % 2 === 0).length;
    let perms = 1;
    for (let i = 2; i <= digits.length - 1; i++) perms *= i;
    assertKeyText(q, String(evenLast * perms), q.id, '2 × 6 = 12');
  },
  'utbk-pk-09': (q) => {
    const days = Math.ceil((8 * 12) / 6);
    assertKeyText(q, `${days} hari`, q.id, '96 ÷ 6 = 16');
  },
  'utbk-pk-10': (q) => assertKeyText(q, String(49 - 2 * 6), q.id, '49 = a² + b² + 12'),
  'utbk-pk-11': (q) => {
    const slope = (7 - 3) / (4 - 2);
    const intercept = 3 - slope * 2;
    assertKeyText(q, `(0, ${minus(intercept)})`, q.id, 'y = 2x − 1');
  },
  'utbk-pk-12': (q) => {
    const either = 25 + 20 - 10;
    assertKeyText(q, String(40 - either), q.id, '40 − 35 = 5');
  },
  'utbk-pm-01': (q) => assertKeyText(q, String(Math.ceil(500000 / 80000)), q.id, 'minimal 7 tiket'),
  'utbk-pm-02': (q) => {
    const gb = (50000 - 20000) / (8000 - 5000);
    assertKeyText(q, `${gb} GB`, q.id, 'x = 10 GB');
  },
  'utbk-pm-03': (q) => {
    const width = (34 / 2 - 3) / 2;
    const length = width + 3;
    assertKeyText(q, `${width * length} cm²`, q.id, 'Luas = 7 × 10 = 70');
  },
  'utbk-pm-04': (q) => {
    const afterDiscount = 250000 * 0.8;
    const paid = afterDiscount - afterDiscount * 0.1;
    assertKeyText(q, `Rp${fmtId(paid)}`, q.id, '180.000');
  },
  'utbk-pm-05': (q) => {
    const avg = (60 * 2 + 90 * 2) / (2 + 2);
    assertKeyText(q, `${avg} km/jam`, q.id, '300 ÷ 4 = 75');
  },
  'utbk-pm-06': (q) => {
    const units = Math.ceil(200000 / (8000 - 5000));
    assertKeyText(q, String(units), q.id, 'minimal 67');
  },
  'utbk-pm-07': (q) => {
    const fifth = 5 * 84 - (75 + 80 + 85 + 90);
    assertKeyText(q, String(fifth), q.id, '420 − 330 = 90');
  },
  'utbk-pm-08': (q) => {
    const interest = 2000000 * 0.06 * (8 / 12);
    assertKeyText(q, `Rp${fmtId(interest)}`, q.id, 'Rp80.000');
  },
  'utbk-pm-09': (q) => {
    const prob = 0.4 * (1 - 0.5) + (1 - 0.4) * 0.5;
    assertKeyText(q, idNumber(Number(prob.toFixed(1))), q.id, '0,2 + 0,3 = 0,5');
  },
  'utbk-pm-10': (q) => {
    const base = (40 + 55 + 50 + 70) / 4;
    const pct = Math.round(((85 - base) / base) * 100);
    assertKeyText(q, `${pct}%`, q.id, 'sekitar 58%');
  },
  'utbk-pm-11': (q) => {
    const other = Math.sqrt(13 ** 2 - 5 ** 2);
    assertKeyText(q, `${5 + other + 13} cm`, q.id, 'Keliling = 5 + 12 + 13 = 30');
  },
  'utbk-pm-12': (q) => {
    const sugar = (400 / 250) * 26;
    assertKeyText(q, `${idNumber(Number(sugar.toFixed(1)))} gram`, q.id, '1,6 × 26 = 41,6');
  },
  'cpns-tiu-04': (q) => {
    let term = 3;
    let delta = 2;
    for (let i = 0; i < 4; i++) {
      term += delta;
      delta *= 2;
    }
    assertKeyText(q, String(term), q.id, '17 + 16 = 33');
  },
  'cpns-tiu-05': (q) => {
    const codes = [...'ACFJO'].map((ch) => ch.charCodeAt(0) - 64);
    const step = codes[codes.length - 1] - codes[codes.length - 2] + 1;
    const next = codes[codes.length - 1] + step;
    assertKeyText(q, String.fromCharCode(64 + next), q.id, 'U(21)');
  },
  'cpns-tiu-08': (q) => {
    const price = (45000 / 3) * 5;
    assertKeyText(q, `Rp${fmtId(price)}`, q.id, 'Rp75.000');
  },
  'cpns-tiu-09': (q) => {
    const days = 1 / (1 / 6 + 1 / 3);
    assertKeyText(q, `${days} hari`, q.id, 'Waktu = 2 hari');
  },
  'cpns-tiu-10': (q) => {
    const distance = (180 / 2.5) * 4;
    assertKeyText(q, `${distance} km`, q.id, '72 × 4 = 288');
  },
  'cpns-tiu-11': (q) => {
    const shift = 'L'.charCodeAt(0) - 'K'.charCodeAt(0);
    const encoded = [...'TES'].map((ch) => String.fromCharCode(ch.charCodeAt(0) + shift)).join('');
    assertKeyText(q, encoded, q.id, 'T→U, E→F, S→T');
  },
  'cpns-tiu-12': (q) => {
    const heights = { A: 2, B: 1, C: 0, D: 3 };
    const tallest = Object.entries(heights).sort((x, y) => y[1] - x[1])[0][0];
    assertKeyText(q, tallest, q.id, 'D > A > B > C');
  },
  'cpns-tiu-13': (q) => {
    const finalPrice = 200000 * 0.75 * 0.9;
    assertKeyText(q, `Rp${fmtId(finalPrice)}`, q.id, 'Rp135.000');
  },
  'cpns-tiu-14': (q) => {
    const neither = 50 - (30 + 25 - 10);
    assertKeyText(q, String(neither), q.id, '50 − 45 = 5');
  },
  'cpns-tiu-15': (q) => {
    const n = 6;
    assertKeyText(q, String(n * (n + 1)), q.id, '30 + 12 = 42');
  },
  'tka-mat-01': (q) => {
    const [a, b, c] = [1, -7, 10];
    const sum = -b / a;
    const product = c / a;
    assertKeyText(q, String(sum * sum - 2 * product), q.id, '49 − 20 = 29');
  },
  'tka-mat-02': (q) => {
    const limit = (2 * 2) / 1;
    assertKeyText(q, String(limit), q.id, 'x→2 = 4');
  },
  'tka-mat-03': (q) => {
    const value = 2 * 3 * 2 - 4;
    assertKeyText(q, String(value), q.id, '12 − 4 = 8');
  },
  'tka-mat-04': (q) => {
    const integral = 2 ** 2 - 0 ** 2;
    assertKeyText(q, String(integral), q.id, '2² − 0² = 4');
  },
  'tka-mat-05': (q) => {
    const total = Math.sin(Math.PI / 6) + Math.cos(Math.PI / 3);
    assertKeyText(q, String(total), q.id, 'Jumlahnya 1');
  },
  'tka-mat-06': (q) => assertKeyText(q, String(Math.log2(32)), q.id, '2⁵ = 32'),
  'tka-mat-07': (q) => {
    const a = 3;
    const b = 7 - 3;
    assertKeyText(q, String(a + 9 * b), q.id, '3 + 9(4) = 39');
  },
  'tka-mat-08': (q) => {
    const side = Math.sqrt(150 / 6);
    assertKeyText(q, `${side ** 3} cm³`, q.id, 's³ = 125 cm³');
  },
  'tka-mat-09': (q) => {
    const data = [3, 4, 4, 5, 6, 6, 6, 7];
    const counts = new Map();
    for (const value of data) counts.set(value, (counts.get(value) || 0) + 1);
    const [mode] = [...counts.entries()].sort((x, y) => y[1] - x[1])[0];
    assertKeyText(q, String(mode), q.id, 'Angka 6 muncul tiga kali');
  },
  'tka-mat-10': (q) => {
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(4, 52);
    assertKeyText(q, `${4 / g}/${52 / g}`, q.id, '4/52 = 1/13');
  },
  'tka-pen-01': (q) => assertKeyText(q, String(6 ** 2), q.id, '6² = 36'),
  'tka-pen-03': (q) => {
    const value = 0.15 * 240;
    assertKeyText(q, String(value), q.id, '0,15 × 240 = 36');
  },
  'tka-pen-04': (q) => {
    const data = [6, 7, 8, 9, 10];
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
    assertKeyText(q, String(mean), q.id, '40 ÷ 5 = 8');
  },
  'tka-pen-06': (q) => {
    let term = 81;
    for (let i = 0; i < 4; i++) term /= 3;
    assertKeyText(q, String(term), q.id, '3 ÷ 3 = 1');
  },
  'tka-pen-07': (q) => {
    const citra = 20;
    const budi = citra - 3;
    const andi = budi + 4;
    assertKeyText(q, `${andi} tahun`, q.id, '17 + 4 = 21');
  },
  'tka-pen-08': (q) => {
    const order = { P: 3, Q: 2, R: 1 };
    assert.ok(order.P > order.Q && order.Q > order.R);
    const relation = order.P > order.R ? 'P > R' : 'other';
    assertKeyText(q, relation, q.id, 'P > Q > R');
  },
  'tka-pen-09': (q) => {
    const value = (2 / 5) * 150;
    assertKeyText(q, String(value), q.id, '2 × 30 = 60');
  },
  'tka-pen-10': (q) => {
    const queue = ['Rina'];
    queue.push('Sari');
    queue.push('Tono');
    queue.push('Dedi');
    assertKeyText(q, queue[queue.length - 1], q.id, 'Rina, Sari, Tono, Dedi');
  },
});

test('curated calculation/logic oracles match independent answers', () => {
  for (const [id, oracle] of Object.entries(ORACLES)) {
    const q = CURATED.find((item) => item.id === id);
    assert.ok(q, `oracle references missing question ${id}`);
    oracle(q);
  }
});

test('all 599 curated questions satisfy structural invariants', () => {
  assert.equal(CURATED.length, 599);
  assert.equal(new Set(CURATED.map((q) => q.id)).size, 599, 'duplicate curated id');
  for (const q of CURATED) {
    assert.ok(EXAMS[q.exam], `unknown exam on ${q.id}`);
    assert.ok(SUBJECT_BY_ID[q.subject], `unknown subject on ${q.id}`);
    assert.equal(SUBJECT_BY_ID[q.subject].examId, q.exam, `subject/exam mismatch on ${q.id}`);
    assert.ok(DIFFICULTIES.includes(q.difficulty), `bad difficulty on ${q.id}`);
    assert.ok(typeof q.topic === 'string' && q.topic.length > 2, `bad topic on ${q.id}`);
    assert.ok(typeof q.stem === 'string' && q.stem.length > 5, `bad stem on ${q.id}`);
    assert.ok(typeof q.explanation === 'string' && q.explanation.length > 10, `bad explanation on ${q.id}`);
    assert.equal(q.options.length, 5, `options count on ${q.id}`);
    assert.equal(new Set(q.options).size, 5, `duplicate options on ${q.id}`);
    assert.ok(q.options.every((option) => typeof option === 'string' && option.trim()), `empty option on ${q.id}`);
    if (Array.isArray(q.scores)) {
      assert.equal(q.answer, undefined, `weighted question has answer on ${q.id}`);
      assert.deepEqual([...q.scores].sort(), [1, 2, 3, 4, 5], `weighted scores invalid on ${q.id}`);
    } else {
      assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 5, `bad answer on ${q.id}`);
    }
    if (/(paragraf|teks|bacaan|kutipan)\s+(tersebut|berikut|di atas|di bawah)/i.test(q.stem)) {
      assert.ok(typeof q.passage === 'string' && q.passage.length > 0, `passage missing on ${q.id}`);
    }
  }
});
