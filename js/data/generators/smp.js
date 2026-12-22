import { createRng, makeOptions } from './engine.js';

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

export const smpTemplates = [
  {
    id: 'smp-mat-bilangan',
    subject: 'smp-mat',
    topic: 'Bilangan bulat & operasi',
    difficulty: 'mudah',
    keywords: ['bilangan', 'bulat', 'operasi', 'hitung'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const jawaban = 3 * (seed + 8) - 5;
      const opsi = makeOptions(jawaban, [3 * seed + 8 - 5, 3 * (seed + 8) + 5, 3 * seed + 8, jawaban + 3, jawaban - 3], rng);
      return {
        stem: `Hasil dari 3 × (${seed} + 8) − 5 adalah ...`,
        ...opsi,
        explanation: `Kerjakan dalam kurung lebih dulu: ${seed} + 8 = ${seed + 8}. Lalu 3 × ${seed + 8} = ${3 * (seed + 8)}, dan ${3 * (seed + 8)} − 5 = ${jawaban}.`,
      };
    },
  },
  {
    id: 'smp-mat-aljabar',
    subject: 'smp-mat',
    topic: 'Persamaan linear satu variabel',
    difficulty: 'sedang',
    keywords: ['aljabar', 'persamaan', 'linear', 'variabel'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const a = 3 + (seed % 5);
      const b = 10 + seed;
      const x = seed + 2;
      const c = a * x + b;
      const opsi = makeOptions(x, [c - b, c / a, (c + b) / a, x + 1, x - 1], rng);
      return {
        stem: `Nilai x yang memenuhi persamaan ${a}x + ${fmt(b)} = ${fmt(c)} adalah ...`,
        ...opsi,
        explanation: `Kurangi kedua ruas dengan ${fmt(b)}: ${a}x = ${fmt(c)} − ${fmt(b)} = ${fmt(a * x)}. Bagi kedua ruas dengan ${a}: x = ${fmt(x)}.`,
      };
    },
  },
  {
    id: 'smp-mat-geometri',
    subject: 'smp-mat',
    topic: 'Geometri & pengukuran',
    difficulty: 'sedang',
    keywords: ['geometri', 'persegi panjang', 'luas', 'pengukuran'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const p = 10 + seed;
      const l = 4 + (seed % 9);
      const luas = p * l;
      const opsi = makeOptions(
        luas,
        [p + l, (p + l) * 2, luas + p, luas - l, p * (l + 1)],
        rng,
        (v) => `${fmt(v)} cm²`,
      );
      return {
        stem: `Sebuah persegi panjang memiliki panjang ${fmt(p)} cm dan lebar ${l} cm. Luas persegi panjang tersebut adalah ...`,
        ...opsi,
        explanation: `Luas persegi panjang = panjang × lebar = ${fmt(p)} × ${l} = ${fmt(luas)} cm².`,
      };
    },
  },
  {
    id: 'smp-mat-data',
    subject: 'smp-mat',
    topic: 'Data & peluang',
    difficulty: 'mudah',
    keywords: ['data', 'rata-rata', 'statistika', 'mean'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const a = 5 + seed;
      const mean = a + 2;
      const opsi = makeOptions(mean, [mean + 1, mean - 1, mean + 2, mean - 2, a + 4], rng);
      return {
        stem: `Rata-rata dari data ${fmt(a)}, ${fmt(a + 1)}, ${fmt(a + 2)}, ${fmt(a + 3)}, ${fmt(a + 4)} adalah ...`,
        ...opsi,
        explanation: `Jumlah data = ${fmt(a)} + ${fmt(a + 1)} + ${fmt(a + 2)} + ${fmt(a + 3)} + ${fmt(a + 4)} = ${fmt(5 * mean)}. Rata-rata = ${fmt(5 * mean)} ÷ 5 = ${fmt(mean)}.`,
      };
    },
  },
  {
    id: 'smp-ipa-gerak',
    subject: 'smp-ipa',
    topic: 'Gerak & gaya',
    difficulty: 'mudah',
    keywords: ['gerak', 'kecepatan', 'jarak', 'waktu'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const v = 2 + (seed % 12);
      const t = 10 + seed;
      const jarak = v * t;
      const opsi = makeOptions(jarak, [v + t, jarak / v, jarak + v, jarak - v, jarak * 2], rng, (n) => `${fmt(n)} m`);
      return {
        stem: `Sebuah sepeda bergerak dengan kecepatan tetap ${v} m/s selama ${fmt(t)} sekon. Jarak yang ditempuh sepeda tersebut adalah ...`,
        ...opsi,
        explanation: `Jarak = kecepatan × waktu = ${v} m/s × ${fmt(t)} s = ${fmt(jarak)} m.`,
      };
    },
  },
  {
    id: 'smp-ipa-massa',
    subject: 'smp-ipa',
    topic: 'Massa jenis & pengukuran',
    difficulty: 'sedang',
    keywords: ['massa', 'jenis', 'volume', 'pengukuran'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const rho = 2 + (seed % 8);
      const volume = 10 + seed;
      const massa = rho * volume;
      const opsi = makeOptions(
        rho,
        [Math.round(massa / (volume + 1)), rho + 1, rho - 1, rho * 2, rho + 2, rho + 3],
        rng,
        (n) => `${n} g/cm³`,
      );
      return {
        stem: `Sebuah benda bermassa ${fmt(massa)} gram dan bervolume ${fmt(volume)} cm³. Massa jenis benda tersebut adalah ...`,
        ...opsi,
        explanation: `Massa jenis = massa ÷ volume = ${fmt(massa)} g ÷ ${fmt(volume)} cm³ = ${rho} g/cm³.`,
      };
    },
  },
  {
    id: 'smp-ips-peta',
    subject: 'smp-ips',
    topic: 'Skala & peta',
    difficulty: 'sedang',
    keywords: ['skala', 'peta', 'jarak', 'sebenarnya'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const skala = 100000 + seed * 20000;
      const jarakPeta = 5;
      const jarakSebenarnya = jarakPeta + seed;
      const cm = jarakPeta * skala;
      const opsi = makeOptions(
        jarakSebenarnya,
        [cm / 10000, Math.round(cm / 1000000), jarakSebenarnya + 1, jarakSebenarnya - 1, jarakSebenarnya + 5],
        rng,
        (n) => `${fmt(n)} km`,
      );
      return {
        stem: `Pada peta berskala 1:${fmt(skala)}, jarak dua kota adalah ${jarakPeta} cm. Jarak sebenarnya kedua kota tersebut adalah ...`,
        ...opsi,
        explanation: `Jarak sebenarnya = ${jarakPeta} cm × ${fmt(skala)} = ${fmt(cm)} cm. Karena 1 km = 100.000 cm, jaraknya = ${fmt(cm)} ÷ 100.000 = ${fmt(jarakSebenarnya)} km.`,
      };
    },
  },
];
