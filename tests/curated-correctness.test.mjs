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
    const seq = q.stem.match(/(\d+(?:,\s*\d+)+)/)[1].split(/\s*,\s*/).map(Number);
    assert.ok(seq.length >= 3, 'cannot parse number sequence from stem');
    assert.ok(seq.slice(1).every((n, i) => n === seq[i] * 2 - 1), 'stem sequence does not follow ×2−1');
    assertKeyText(q, String(seq.at(-1) * 2 - 1), q.id, '49×2−1=97');
  },
  'utbk-pu-07': (q) => {
    const people = ['A', 'B', 'C', 'D', 'E'];
    const perms = [];
    const permute = (rest, acc) => {
      if (!rest.length) return perms.push(acc);
      rest.forEach((p, i) => permute([...rest.slice(0, i), ...rest.slice(i + 1)], [...acc, p]));
    };
    permute(people, []);
    const valid = perms.filter((s) => s[2] === 'C' && s[1] === 'A' && s[4] === 'B' && s[0] !== 'D' && s[4] !== 'D');
    assert.equal(valid.length, 1, 'seat constraints from stem must have one solution');
    assertKeyText(q, valid[0][0], q.id, 'ujung kiri ditempati E');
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
    const edges = [
      ...[...q.stem.matchAll(/([A-E]) lebih tinggi daripada ([A-E])/g)].map((m) => [m[1], m[2]]),
      ...[...q.stem.matchAll(/([A-E]) lebih pendek daripada ([A-E])/g)].map((m) => [m[2], m[1]]),
    ];
    assert.ok(edges.length >= 3, 'cannot parse height relations from stem');
    const reaches = (from, to, seen = new Set()) =>
      edges.some(([a, b]) => b === to && (a === from || (!seen.has(a) && (seen.add(a), reaches(a, to, seen)))));
    const people = [...new Set(edges.flat())];
    const tallest = people.filter((p) => people.every((o) => o === p || reaches(p, o)));
    assert.equal(tallest.length, 1, 'tallest from stem relations must be unique');
    assertKeyText(q, tallest[0], q.id, 'D > A > B > C');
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
    const edges = [...q.stem.matchAll(/([A-Z]) > ([A-Z])/g)].map((m) => [m[1], m[2]]);
    assert.ok(edges.length >= 2, 'cannot parse order relations from stem');
    const closure = new Set(edges.map(([a, b]) => `${a}>${b}`));
    for (let changed = true; changed; ) {
      changed = false;
      for (const first of [...closure]) {
        const [a, b] = first.split('>');
        for (const second of [...closure]) {
          const [c, d] = second.split('>');
          if (b === c && !closure.has(`${a}>${d}`)) {
            closure.add(`${a}>${d}`);
            changed = true;
          }
        }
      }
    }
    assertKeyText(q, closure.has('P>R') ? 'P > R' : 'other', q.id, 'P > Q > R');
  },
  'tka-pen-09': (q) => {
    const value = (2 / 5) * 150;
    assertKeyText(q, String(value), q.id, '2 × 30 = 60');
  },
  'tka-pen-10': (q) => {
    const pairs = [
      ...[...q.stem.matchAll(/([A-Z][a-z]+) berada di depan ([A-Z][a-z]+)/g)].map((m) => [m[2], m[1]]),
      ...[...q.stem.matchAll(/([A-Z][a-z]+) berada di belakang ([A-Z][a-z]+)/g)].map((m) => [m[1], m[2]]),
    ];
    assert.ok(pairs.length >= 3, 'cannot parse queue relations from stem');
    const people = [...new Set(pairs.flat())];
    const last = people.filter((p) => !pairs.some(([, front]) => front === p));
    assert.equal(last.length, 1, 'last in queue from stem relations must be unique');
    assertKeyText(q, last[0], q.id, 'Rina, Sari, Tono, Dedi');
  },
  'smp-mat-01': (q) => {
    const value = -12 + 5 * -3;
    assertKeyText(q, minus(value), q.id, '−12 + (−15) = −27');
  },
  'smp-mat-02': (q) => {
    const value = 2 / 3 + 1 / 4;
    const num = value * 12;
    assertKeyText(q, `${num}/12`, q.id, 'Jumlahnya 11/12');
  },
  'smp-mat-03': (q) => assertKeyText(q, idNumber(3 / 8), q.id, '3 ÷ 8 = 0,375'),
  'smp-mat-04': (q) => {
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    assertKeyText(q, String((12 * 18) / gcd(12, 18)), q.id, '2² × 3² = 36');
  },
  'smp-mat-05': (q) => {
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    assertKeyText(q, String(gcd(24, 36)), q.id, 'FPB = 2² × 3 = 12');
  },
  'smp-mat-06': (q) => {
    const paid = 150000 * (1 - 0.2);
    assertKeyText(q, `Rp${fmtId(paid)}`, q.id, 'Rp150.000 − Rp30.000 = Rp120.000');
  },
  'smp-mat-07': (q) => {
    const sorted = [
      [3 / 8, '3/8'],
      [2 / 5, '2/5'],
      [0.45, '45%'],
      [0.5, '0,5'],
    ].sort((x, y) => x[0] - y[0]).map((item) => item[1]).join('; ');
    assertKeyText(q, sorted, q.id, '3/8; 2/5; 45%; 0,5');
  },
  'smp-mat-08': (q) => {
    const value = (-4) ** 3 + 2 ** 4;
    assertKeyText(q, minus(value), q.id, '−64 + 16 = −48');
  },
  'smp-mat-09': (q) => {
    const temp = -5 + 12 - 8;
    assertKeyText(q, `${minus(temp)}°C`, q.id, '−5 + 12 − 8 = −1');
  },
  'smp-mat-10': (q) => assertKeyText(q, String((14 + 7) / 3), q.id, '21 ÷ 3 = 7'),
  'smp-mat-11': (q) => assertKeyText(q, String(10 / 2 + 3), q.id, 'x = 5 + 3 = 8'),
  'smp-mat-12': (q) => {
    const smallest = Math.floor((18 - 3) / 5) + 1;
    assertKeyText(q, String(smallest), q.id, 'lebih dari 3 adalah 4');
  },
  'smp-mat-13': (q) => {
    const coef = 3 + 1;
    const constant = -2 + 5;
    assertKeyText(q, `${coef}a + ${constant}`, q.id, '4a + 3');
  },
  'smp-mat-14': (q) => {
    const pen = (39000 - 3 * 9000) / 2;
    assertKeyText(q, `Rp${fmtId(pen)}`, q.id, 'satu pulpen Rp6.000');
  },
  'smp-mat-15': (q) => assertKeyText(q, String((57 - 3) / 3), q.id, 'n = 18'),
  'smp-mat-16': (q) => assertKeyText(q, String((5 - 2) * 4), q.id, 'x = 12'),
  'smp-mat-17': (q) => {
    const perimeter = 2 * (14 + 8);
    assertKeyText(q, `${perimeter} cm`, q.id, '2 × (14 + 8) = 44 cm');
  },
  'smp-mat-18': (q) => {
    const area = 0.5 * 12 * 9;
    assertKeyText(q, `${area} cm²`, q.id, '½ × 12 × 9 = 54 cm²');
  },
  'smp-mat-19': (q) => {
    const volume = 10 * 6 * 4;
    assertKeyText(q, `${volume} cm³`, q.id, '10 × 6 × 4 = 240 cm³');
  },
  'smp-mat-20': (q) => {
    const other = Math.sqrt(13 ** 2 - 5 ** 2);
    assertKeyText(q, `${other} cm`, q.id, 'sisi lain = 12 cm');
  },
  'smp-mat-21': (q) => {
    const radius = 14 / 2;
    const area = (22 / 7) * radius ** 2;
    assertKeyText(q, `${area} cm²`, q.id, '22/7 × 7 × 7 = 154 cm²');
  },
  'smp-mat-22': (q) => {
    const volume = 7 ** 3;
    assertKeyText(q, `${volume} cm³`, q.id, '7 × 7 × 7 = 343 cm³');
  },
  'smp-mat-23': (q) => {
    const area = 6 * 5 ** 2;
    assertKeyText(q, `${area} cm²`, q.id, '6 × 5² = 6 × 25 = 150 cm²');
  },
  'smp-mat-24': (q) => {
    const liters = 4 * 3 * 1.5 * 1000;
    assertKeyText(q, `${fmtId(liters)} liter`, q.id, 'volumenya 18.000 liter');
  },
  'smp-mat-25': (q) => {
    const data = [6, 7, 8, 9, 10];
    const mean = data.reduce((sum, value) => sum + value, 0) / data.length;
    assertKeyText(q, String(mean), q.id, '40 ÷ 5 = 8');
  },
  'smp-mat-26': (q) => {
    const sorted = [4, 7, 5, 9, 6, 8, 7].sort((x, y) => x - y);
    assertKeyText(q, String(sorted[Math.floor(sorted.length / 2)]), q.id, 'data keempat, yaitu 7');
  },
  'smp-mat-27': (q) => {
    const data = [3, 5, 5, 7, 8, 5, 9];
    const counts = new Map();
    for (const value of data) counts.set(value, (counts.get(value) || 0) + 1);
    const [mode] = [...counts.entries()].sort((x, y) => y[1] - x[1])[0];
    assertKeyText(q, String(mode), q.id, 'sebanyak tiga kali');
  },
  'smp-mat-28': (q) => {
    const even = [1, 2, 3, 4, 5, 6].filter((n) => n % 2 === 0).length;
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(even, 6);
    assertKeyText(q, `${even / g}/${6 / g}`, q.id, '3/6 = 1/2');
  },
  'smp-mat-29': (q) => {
    const red = 4;
    const total = 4 + 6;
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(red, total);
    assertKeyText(q, `${red / g}/${total / g}`, q.id, '4/10 = 2/5');
  },
  'smp-mat-30': (q) => {
    const fifth = 5 * 78 - (70 + 80 + 75 + 85);
    assertKeyText(q, String(fifth), q.id, '390 − 310 = 80');
  },
  'smp-ipa-01': (q) => {
    const speed = 120 / 8;
    assertKeyText(q, `${speed} m/s`, q.id, '120 m ÷ 8 s = 15 m/s');
  },
  'smp-ipa-02': (q) => {
    const resultant = 12 - 8;
    assertKeyText(q, `${resultant} N`, q.id, '12 N − 8 N = 4 N');
  },
  'smp-ipa-04': (q) => {
    const resultant = 15 + 10;
    assertKeyText(q, `${resultant} N`, q.id, '15 N + 10 N = 25 N');
  },
  'smp-ipa-05': (q) => {
    const displacement = 400 - 400;
    assertKeyText(q, `${displacement} m`, q.id, 'perpindahannya 0 m');
  },
  'smp-ipa-07': (q) => {
    const acceleration = (20 - 0) / 5;
    assertKeyText(q, `${acceleration} m/s²`, q.id, '(20 − 0) ÷ 5 = 4 m/s²');
  },
  'smp-ipa-09': (q) => {
    const density = 200 / 25;
    assertKeyText(q, `${density} g/cm³`, q.id, '200 g ÷ 25 cm³ = 8 g/cm³');
  },
  'smp-ipa-11': (q) => {
    const volume = 70 - 50;
    assertKeyText(q, `${volume} mL`, q.id, '70 mL − 50 mL = 20 mL');
  },
  'smp-ipa-15': (q) => {
    const density = 450 / 150;
    assertKeyText(q, `${density} g/cm³`, q.id, '450 g ÷ 150 cm³ = 3 g/cm³');
  },
  'smp-ipa-24': (q) => {
    const voltage = 0.5 * 12;
    assertKeyText(q, `${voltage} V`, q.id, '0,5 A × 12 Ω = 6 V');
  },
  'smp-ipa-25': (q) => {
    const total = 4 + 6;
    assertKeyText(q, `${total} Ω`, q.id, '4 Ω + 6 Ω = 10 Ω');
  },
  'smp-ipa-26': (q) => {
    const total = 1 / (1 / 6 + 1 / 6);
    assertKeyText(q, `${total} Ω`, q.id, 'R = 3 Ω');
  },
  'smp-ipa-27': (q) => {
    const kwh = (100 / 1000) * 10;
    assertKeyText(q, `${kwh} kWh`, q.id, '0,1 × 10 = 1 kWh');
  },
  'smp-ips-01': (q) => {
    const km = (4 * 500000) / 100000;
    assertKeyText(q, `${km} km`, q.id, 'jaraknya = 20 km');
  },
  'smp-ips-02': (q) => {
    const cm = (60 * 100000) / 1000000;
    assertKeyText(q, `${cm} cm`, q.id, '6.000.000 ÷ 1.000.000 = 6 cm');
  },
  'smp-ips-08': (q) => {
    const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(4, 80 * 100000);
    assertKeyText(q, `1:${fmtId((80 * 100000) / g)}`, q.id, '1 : 2.000.000');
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

test('audit report records a reviewed status for every curated question', async () => {
  const { readFile } = await import('node:fs/promises');
  const report = await readFile(
    new URL('../docs/superpowers/audits/2026-12-22-curated-question-audit.md', import.meta.url),
    'utf8',
  );
  for (const q of CURATED) {
    const escaped = q.id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const row = new RegExp(`\\|\\s*${escaped}\\s*\\|\\s*(sesuai|diperbaiki)\\s*\\|`);
    assert.match(report, row, `audit report missing reviewed status for ${q.id}`);
  }
});
