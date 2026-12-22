import { createRng, makeOptions } from './engine.js';

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fraction = (n, d) => {
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
};

const LOGIC_NAMES = ['Adi', 'Bima', 'Citra', 'Dedi', 'Eka'];

export const tkaTemplates = [
  {
    id: 'tka-mat-aljabar',
    subject: 'tka-mat',
    topic: 'Fungsi & persamaan',
    difficulty: 'mudah',
    keywords: ['fungsi', 'kuadrat', 'nilai', 'substitusi'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const a = 2 + (seed % 5);
      const b = 1 + (seed % 9);
      const c = 100 + seed;
      const x = 3 + (seed % 7);
      const jawaban = a * x * x + b * x + c;
      const opsi = makeOptions(jawaban, [a * x * x + b * x, a * x + b * x + c, a * x * x + b + c, jawaban + x, jawaban - x], rng);
      return {
        stem: `Diketahui f(x) = ${a}x² + ${b}x + ${c}. Nilai f(${x}) adalah ...`,
        ...opsi,
        explanation: `Substitusi x = ${x}: f(${x}) = ${a}(${x}²) + ${b}(${x}) + ${c} = ${a * x * x} + ${b * x} + ${c} = ${jawaban}.`,
      };
    },
  },
  {
    id: 'tka-mat-barisan',
    subject: 'tka-mat',
    topic: 'Barisan & deret',
    difficulty: 'sedang',
    keywords: ['geometri', 'barisan', 'rasio', 'suku'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const awal = 5 + seed;
      const rasio = 2 + (seed % 2);
      const jawaban = awal * rasio ** 4;
      const opsi = makeOptions(
        jawaban,
        [awal * rasio ** 3, awal * rasio ** 5, jawaban + awal, jawaban - awal, awal * 4],
        rng,
      );
      return {
        stem: `Barisan geometri: ${awal}, ${awal * rasio}, ${awal * rasio ** 2}, ... Suku ke-5 barisan tersebut adalah ...`,
        ...opsi,
        explanation: `Suku pertama ${awal}, rasio ${rasio}. Suku ke-5 = ${awal} × ${rasio}⁴ = ${awal} × ${rasio ** 4} = ${jawaban}.`,
      };
    },
  },
  {
    id: 'tka-mat-peluang',
    subject: 'tka-mat',
    topic: 'Peluang',
    difficulty: 'sedang',
    keywords: ['peluang', 'bola', 'pecahan', 'acak'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const merah = 1 + seed;
      const biru = 3 + (seed % 9);
      const total = merah + biru;
      const benar = fraction(merah, total);
      const pengecoh = [
        fraction(merah, total + 1),
        fraction(merah + 1, total),
        fraction(biru, total),
        fraction(merah, Math.max(2, total - 1)),
        fraction(biru, total + 1),
        fraction(Math.max(1, merah - 1), total),
      ];
      const opsi = makeOptions(benar, pengecoh, rng, (v) => v);
      return {
        stem: `Dalam sebuah kotak terdapat ${merah} bola merah dan ${biru} bola biru. Jika satu bola diambil secara acak, peluang terambil bola merah adalah ...`,
        ...opsi,
        explanation: `Jumlah bola = ${merah} + ${biru} = ${total}. Peluang bola merah = ${merah}/${total} = ${benar}.`,
      };
    },
  },
  {
    id: 'tka-mat-geometri',
    subject: 'tka-mat',
    topic: 'Bangun ruang',
    difficulty: 'sedang',
    keywords: ['balok', 'volume', 'bangun ruang'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const panjang = 10 + seed;
      const lebar = 3 + (seed % 7);
      const tinggi = 2 + (seed % 5);
      const jawaban = panjang * lebar * tinggi;
      const opsi = makeOptions(
        jawaban,
        [
          panjang * lebar,
          2 * (panjang * lebar + panjang * tinggi + lebar * tinggi),
          panjang + lebar + tinggi,
          jawaban + panjang * lebar,
          jawaban - lebar * tinggi,
        ],
        rng,
        (v) => `${fmt(v)} cm³`,
      );
      return {
        stem: `Sebuah balok memiliki panjang ${panjang} cm, lebar ${lebar} cm, dan tinggi ${tinggi} cm. Volume balok tersebut adalah ...`,
        ...opsi,
        explanation: `Volume balok = panjang × lebar × tinggi = ${panjang} × ${lebar} × ${tinggi} = ${fmt(jawaban)} cm³.`,
      };
    },
  },
  {
    id: 'tka-pen-logika',
    subject: 'tka-pen',
    topic: 'Logika urutan',
    difficulty: 'mudah',
    keywords: ['logika', 'peringkat', 'skor', 'tertinggi'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const winner = seed % LOGIC_NAMES.length;
      const scores = LOGIC_NAMES.map((_, i) => (i === winner ? 200 + seed : 10 + ((seed * 7 + i * 13) % 60)));
      const winnerName = LOGIC_NAMES[winner];
      const others = LOGIC_NAMES.filter((name) => name !== winnerName);
      const opsi = makeOptions(winnerName, others, rng, (v) => v);
      const listing = LOGIC_NAMES.map((name, i) => `${name} ${scores[i]}`).join(', ');
      return {
        stem: `Skor lima peserta lomba adalah ${listing}. Peserta dengan skor tertinggi adalah ...`,
        ...opsi,
        explanation: `Skor tertinggi adalah ${winnerName} dengan nilai ${scores[winner]}. Peserta lain memperoleh skor di bawah ${scores[winner]}.`,
      };
    },
  },
];
