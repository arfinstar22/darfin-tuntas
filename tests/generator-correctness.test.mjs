import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GENERATOR_TEMPLATES,
  buildGeneratedQuestion,
} from '../js/data/generators/index.js';

const SEEDS = 6000;
const fmtId = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function parseIdNumber(text, label) {
  const match = String(text).match(/-?\d[\d.]*/);
  assert.ok(match, `cannot parse number from "${text}" (${label})`);
  return Number(match[0].replaceAll('.', ''));
}

function stemMatch(q, pattern, label) {
  const match = q.stem.match(pattern);
  assert.ok(match, `stem does not match expected pattern (${label}): ${q.stem}`);
  return match;
}

function assertNumericAnswer(q, expected, label, explanationNeedle) {
  assert.ok(Number.isFinite(expected), `non-finite expected answer (${label})`);
  const values = q.options.map((option) => parseIdNumber(option, label));
  const matches = values.flatMap((value, index) => (value === expected ? [index] : []));
  assert.equal(
    matches.length,
    1,
    `expected answer ${expected} must appear exactly once in options (${label}): ${JSON.stringify(q.options)}`,
  );
  assert.equal(
    q.answer,
    matches[0],
    `answer index does not point to ${expected} (${label}): index=${q.answer}, options=${JSON.stringify(q.options)}`,
  );
  assert.equal(values[q.answer], expected, `selected option is not the answer (${label})`);
  assert.ok(
    q.explanation.includes(explanationNeedle),
    `explanation does not show ${explanationNeedle} (${label}): ${q.explanation}`,
  );
}

function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}

function canonicalFraction(n, d) {
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
}

function assertFractionAnswer(q, numerator, denominator, label) {
  const expected = canonicalFraction(numerator, denominator);
  assert.equal(q.options[q.answer], expected, `selected fraction is wrong (${label}): ${JSON.stringify(q.options)}`);
  assert.equal(q.answer, q.options.indexOf(expected), `answer index is wrong (${label})`);
  const equalsExpected = q.options.filter((option) => {
    const match = /^(\d+)\/(\d+)$/.exec(option);
    assert.ok(match, `option is not a fraction (${label}): ${option}`);
    return Number(match[1]) * denominator === numerator * Number(match[2]);
  });
  assert.equal(
    equalsExpected.length,
    1,
    `expected fraction ${expected} must appear once (${label}): ${JSON.stringify(q.options)}`,
  );
  assert.ok(
    q.explanation.includes(`= ${expected}.`),
    `explanation does not show ${expected} (${label}): ${q.explanation}`,
  );
}

function evaluateComparison(statement, values, label) {
  const match = /^([A-Z]) ([<>=]) ([A-Z])$/.exec(statement);
  assert.ok(match, `bad comparison option (${label}): ${statement}`);
  const [, left, op, right] = match;
  const a = values[left];
  const b = values[right];
  assert.ok(a !== undefined && b !== undefined, `unknown symbol in ${statement} (${label})`);
  if (op === '<') return a < b;
  if (op === '>') return a > b;
  return a === b;
}

function assertUniqueTrueStatement(q, values, label, explanationNeedle) {
  const truth = q.options.map((option) => evaluateComparison(option, values, label));
  const trueIndexes = truth.flatMap((value, index) => (value ? [index] : []));
  assert.equal(
    trueIndexes.length,
    1,
    `expected exactly one true statement (${label}): ${JSON.stringify(q.options)} -> ${truth}`,
  );
  assert.equal(q.answer, trueIndexes[0], `answer index is not the true statement (${label})`);
  assert.ok(
    q.explanation.includes(explanationNeedle),
    `explanation does not show ${explanationNeedle} (${label}): ${q.explanation}`,
  );
}

function assertWeightedBest(q, bestPattern, worstPattern, label) {
  assert.equal(q.answer, undefined, `TKP must not have answer index (${label})`);
  assert.ok(Array.isArray(q.scores), `TKP scores missing (${label})`);
  assert.equal(q.scores.length, 5, `TKP score count (${label})`);
  assert.deepEqual([...q.scores].sort(), [1, 2, 3, 4, 5], `TKP scores not a permutation (${label})`);
  assert.equal(new Set(q.options).size, 5, `TKP duplicate options (${label})`);
  assert.match(q.options[q.scores.indexOf(5)], bestPattern, `TKP best option mismatch (${label})`);
  assert.match(q.options[q.scores.indexOf(1)], worstPattern, `TKP worst option mismatch (${label})`);
  assert.ok(q.explanation.length > 20, `TKP explanation missing (${label})`);
}

const ORACLES = {
  'utbk-pk-persen': (q, label) => {
    const [, rawHarga, rawDiskon] = stemMatch(q, /^Sebuah barang berharga Rp([\d.]+) mendapat diskon (\d+)%\. Harga yang harus dibayar adalah \.\.\.$/, label);
    const harga = parseIdNumber(rawHarga, label);
    const diskon = Number(rawDiskon);
    assert.ok((harga * diskon) % 100 === 0, `discount not integer (${label})`);
    const expected = harga - (harga * diskon) / 100;
    assertNumericAnswer(q, expected, label, `= Rp${fmtId(expected)}.`);
  },

  'utbk-pk-aljabar': (q, label) => {
    const [, a, b, c] = stemMatch(q, /^Jika (\d+)x \+ (\d+) = (\d+), maka nilai x adalah \.\.\.$/, label).map(Number);
    assert.ok((c - b) % a === 0, `x is not integer (${label})`);
    const expected = (c - b) / a;
    assertNumericAnswer(q, expected, label, `x = ${expected}.`);
  },

  'utbk-pk-barisan': (q, label) => {
    const [, nRaw, a1Raw, a2Raw, a3Raw] = stemMatch(q, /^Suku ke-(\d+) dari barisan aritmetika (\d+), (\d+), (\d+), \.\.\. adalah \.\.\.$/, label);
    const [n, a1, a2, a3] = [nRaw, a1Raw, a2Raw, a3Raw].map(Number);
    assert.equal(a2 - a1, a3 - a2, `listed terms are not arithmetic (${label})`);
    const expected = a1 + (n - 1) * (a2 - a1);
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'utbk-pk-peluang': (q, label) => {
    const [, total, laki] = stemMatch(q, /^Dalam sebuah kelas terdapat (\d+) siswa, (\d+) di antaranya laki-laki\./, label).map(Number);
    assertFractionAnswer(q, laki, total, label);
  },

  'utbk-pu-deret': (q, label) => {
    const [, listed] = stemMatch(q, /^Perhatikan barisan bilangan: (.+), \.\.\. Bilangan berikutnya adalah \.\.\.$/, label);
    const terms = listed.split(', ').map((value) => parseIdNumber(value, label));
    assert.equal(terms.length, 4, `expected four listed terms (${label})`);
    for (let i = 1; i < terms.length; i++) {
      assert.equal(terms[i], terms[i - 1] * 2 + 1, `listed sequence does not follow pattern (${label})`);
    }
    const expected = terms[3] * 2 + 1;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'utbk-pu-logika': (q, label) => {
    const [, p, rawQ, rawR] = stemMatch(q, /^Diketahui P = (\d+), Q = (\d+), dan R = (\d+)\. Jika P > Q dan Q > R, pernyataan yang pasti benar adalah \.\.\.$/, label);
    const values = { P: Number(p), Q: Number(rawQ), R: Number(rawR) };
    assert.ok(values.P > values.Q && values.Q > values.R, `given values violate premises (${label})`);
    assertUniqueTrueStatement(q, values, label, 'P > R pasti benar');
  },

  'utbk-pm-perbandingan': (q, label) => {
    const [, rawAwal, rawTotal, rawBaru] = stemMatch(
      q,
      /^Untuk membuat (\d+) loyang kue diperlukan ([\d.]+) gram tepung\. Jika ingin membuat (\d+) loyang kue, tepung yang diperlukan adalah \.\.\.$/,
      label,
    );
    const awal = Number(rawAwal);
    const total = parseIdNumber(rawTotal, label);
    const baru = Number(rawBaru);
    assert.ok(total % awal === 0, `flour per pan not integer (${label})`);
    const expected = (total / awal) * baru;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} gram.`);
  },

  'utbk-pm-kecepatan': (q, label) => {
    const [, speed, time] = stemMatch(q, /^Sebuah kendaraan melaju dengan kecepatan (\d+) km\/jam selama (\d+) jam\. Jarak yang ditempuh adalah \.\.\.$/, label).map(Number);
    const expected = speed * time;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} km.`);
  },

  'utbk-pm-geometri': (q, label) => {
    const [, length, width] = stemMatch(q, /^Sebuah persegi panjang memiliki panjang (\d+) cm dan lebar (\d+) cm\. Luas persegi panjang tersebut adalah \.\.\.$/, label).map(Number);
    const expected = length * width;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} cm².`);
  },

  'cpns-tiu-numerik': (q, label) => {
    const [, a, b, c] = stemMatch(q, /^Hasil dari (\d+) × (\d+) − (\d+) adalah \.\.\.$/, label).map(Number);
    const expected = a * b - c;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'cpns-tiu-deret': (q, label) => {
    const [, listed, nRaw] = stemMatch(q, /^Perhatikan deret angka: (.+), \.\.\. Suku ke-(\d+) deret tersebut adalah \.\.\.$/, label);
    const terms = listed.split(', ').map((value) => parseIdNumber(value, label));
    assert.equal(terms.length, 4, `expected four listed terms (${label})`);
    const diff = terms[1] - terms[0];
    for (let i = 1; i < terms.length; i++) {
      assert.equal(terms[i] - terms[i - 1], diff, `listed series is not arithmetic (${label})`);
    }
    const expected = terms[0] + (Number(nRaw) - 1) * diff;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'cpns-tiu-perbandingan': (q, label) => {
    const [, r1Raw, r2Raw, rawAdi] = stemMatch(q, /^Uang Adi dan Bima berbanding (\d+) : (\d+)\. Jika uang Adi Rp([\d.]+), banyak uang Bima adalah \.\.\.$/, label);
    const r1 = Number(r1Raw);
    const r2 = Number(r2Raw);
    const adi = parseIdNumber(rawAdi, label);
    assert.ok(adi % r1 === 0, `ratio does not divide Adi's money (${label})`);
    const expected = (adi / r1) * r2;
    assertNumericAnswer(q, expected, label, `= Rp${fmtId(expected)}.`);
  },

  'cpns-tiu-logika': (q, label) => {
    const [, a, b, c] = stemMatch(q, /^Diketahui A = (\d+), B = (\d+), dan C = (\d+)\. Jika A > B dan B > C, simpulan yang pasti benar adalah \.\.\.$/, label).map(Number);
    const values = { A: a, B: b, C: c };
    assert.ok(values.A > values.B && values.B > values.C, `given values violate premises (${label})`);
    assertUniqueTrueStatement(q, values, label, 'A > C pasti benar');
  },

  'cpns-tkp-pelayanan': (q, label) => {
    assertWeightedBest(q, /^Menyapa warga, menjelaskan estimasi waktu/, /^Mengabaikan warga/, label);
  },

  'cpns-tkp-integritas': (q, label) => {
    assertWeightedBest(q, /^Mencatat temuan, mengamankan barang/, /^Mengambil barang/, label);
  },

  'tka-mat-aljabar': (q, label) => {
    const [, aRaw, bRaw, cRaw, xRaw] = stemMatch(q, /^Diketahui f\(x\) = (\d+)x² \+ (\d+)x \+ (\d+)\. Nilai f\((\d+)\) adalah \.\.\.$/, label);
    const [a, b, c, x] = [aRaw, bRaw, cRaw, xRaw].map(Number);
    const expected = a * x ** 2 + b * x + c;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'tka-mat-barisan': (q, label) => {
    const [, first, second, third] = stemMatch(q, /^Barisan geometri: (\d+), (\d+), (\d+), \.\.\. Suku ke-5 barisan tersebut adalah \.\.\.$/, label).map(Number);
    assert.equal(second * second, first * third, `listed terms are not geometric (${label})`);
    assert.equal(second % first, 0, `ratio is not integer (${label})`);
    const ratio = second / first;
    assert.equal(third, second * ratio, `listed terms do not share ratio (${label})`);
    const expected = first * ratio ** 4;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'tka-mat-peluang': (q, label) => {
    const [, merah, biru] = stemMatch(q, /^Dalam sebuah kotak terdapat (\d+) bola merah dan (\d+) bola biru\./, label).map(Number);
    assertFractionAnswer(q, merah, merah + biru, label);
  },

  'tka-mat-geometri': (q, label) => {
    const [, length, width, height] = stemMatch(q, /^Sebuah balok memiliki panjang (\d+) cm, lebar (\d+) cm, dan tinggi (\d+) cm\. Volume balok tersebut adalah \.\.\.$/, label).map(Number);
    const expected = length * width * height;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} cm³.`);
  },

  'tka-pen-logika': (q, label) => {
    const [, countWord, listing] = stemMatch(q, /^Skor (empat|lima) peserta lomba adalah (.+)\. Peserta dengan skor tertinggi adalah \.\.\.$/, label);
    const entries = [...listing.matchAll(/([A-Z][a-z]+) (\d+)/g)].map((match) => ({ name: match[1], score: Number(match[2]) }));
    assert.equal(countWord, 'lima', `stem must say five participants for five listed names (${label}): ${q.stem}`);
    assert.equal(entries.length, 5, `participant list must contain five names (${label}): ${listing}`);
    const topScore = Math.max(...entries.map((entry) => entry.score));
    const winners = entries.filter((entry) => entry.score === topScore);
    assert.equal(winners.length, 1, `scores must have one winner (${label})`);
    const winner = winners[0].name;
    const matchingOptions = q.options.filter((option) => option === winner);
    assert.equal(matchingOptions.length, 1, `winner must appear once in options (${label})`);
    assert.equal(q.options[q.answer], winner, `answer index is not the winner (${label})`);
    assert.equal(new Set(q.options).size, 5, `duplicate name options (${label})`);
    assert.ok(
      q.explanation.includes(`Skor tertinggi adalah ${winner} dengan nilai ${topScore}.`),
      `explanation does not match winner (${label}): ${q.explanation}`,
    );
  },

  'smp-mat-bilangan': (q, label) => {
    const [, seed] = stemMatch(q, /^Hasil dari 3 × \((\d+) \+ 8\) − 5 adalah \.\.\.$/, label).map(Number);
    const expected = 3 * (seed + 8) - 5;
    assertNumericAnswer(q, expected, label, `= ${expected}.`);
  },

  'smp-mat-aljabar': (q, label) => {
    const [, aRaw, rawB, rawC] = stemMatch(q, /^Nilai x yang memenuhi persamaan (\d+)x \+ ([\d.]+) = ([\d.]+) adalah \.\.\.$/, label);
    const a = Number(aRaw);
    const b = parseIdNumber(rawB, label);
    const c = parseIdNumber(rawC, label);
    assert.ok((c - b) % a === 0, `x is not integer (${label})`);
    const expected = (c - b) / a;
    assertNumericAnswer(q, expected, label, `x = ${fmtId(expected)}.`);
  },

  'smp-mat-geometri': (q, label) => {
    const [, rawLength, rawWidth] = stemMatch(q, /^Sebuah persegi panjang memiliki panjang ([\d.]+) cm dan lebar (\d+) cm\. Luas persegi panjang tersebut adalah \.\.\.$/, label);
    const expected = parseIdNumber(rawLength, label) * Number(rawWidth);
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} cm².`);
  },

  'smp-mat-data': (q, label) => {
    const [, listed] = stemMatch(q, /^Rata-rata dari data (.+) adalah \.\.\.$/, label);
    const values = listed.split(', ').map((value) => parseIdNumber(value, label));
    assert.equal(values.length, 5, `expected five data values (${label})`);
    const sum = values.reduce((total, value) => total + value, 0);
    assert.ok(sum % values.length === 0, `mean is not integer (${label})`);
    const expected = sum / values.length;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)}.`);
  },

  'smp-ipa-gerak': (q, label) => {
    const [, speed, rawTime] = stemMatch(q, /^Sebuah sepeda bergerak dengan kecepatan tetap (\d+) m\/s selama ([\d.]+) sekon\. Jarak yang ditempuh sepeda tersebut adalah \.\.\.$/, label);
    const expected = Number(speed) * parseIdNumber(rawTime, label);
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} m.`);
  },

  'smp-ipa-massa': (q, label) => {
    const [, rawMass, rawVolume] = stemMatch(q, /^Sebuah benda bermassa ([\d.]+) gram dan bervolume ([\d.]+) cm³\. Massa jenis benda tersebut adalah \.\.\.$/, label);
    const mass = parseIdNumber(rawMass, label);
    const volume = parseIdNumber(rawVolume, label);
    assert.ok(mass % volume === 0, `density is not integer (${label})`);
    const expected = mass / volume;
    assertNumericAnswer(q, expected, label, `= ${expected} g/cm³.`);
  },

  'smp-ips-peta': (q, label) => {
    const [, rawScale, rawMapDistance] = stemMatch(q, /^Pada peta berskala 1:([\d.]+), jarak dua kota adalah (\d+) cm\. Jarak sebenarnya kedua kota tersebut adalah \.\.\.$/, label);
    const scale = parseIdNumber(rawScale, label);
    const mapDistance = Number(rawMapDistance);
    const cm = mapDistance * scale;
    assert.equal(cm % 100000, 0, `distance is not whole kilometres (${label})`);
    const expected = cm / 100000;
    assertNumericAnswer(q, expected, label, `= ${fmtId(expected)} km.`);
  },
};

test('every generator template has an independent correctness oracle', () => {
  assert.deepEqual(
    GENERATOR_TEMPLATES.map((template) => template.id).sort(),
    Object.keys(ORACLES).sort(),
  );
});

for (const template of GENERATOR_TEMPLATES) {
  test(`${template.id}: every seed 1..${SEEDS} has a correct, unique, explained answer`, () => {
    const oracle = ORACLES[template.id];
    const stems = new Set();
    for (let seed = 1; seed <= SEEDS; seed++) {
      const label = `${template.id}#${seed}`;
      const question = buildGeneratedQuestion(template.id, seed);
      assert.ok(question, `question missing (${label})`);
      assert.ok(!stems.has(question.stem), `duplicate stem (${label}): ${question.stem}`);
      stems.add(question.stem);
      oracle(question, label);
    }
  });
}
