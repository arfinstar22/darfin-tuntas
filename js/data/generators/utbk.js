import { createRng, makeOptions } from './engine.js';

const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fraction = (n, d) => {
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
};

export const utbkTemplates = [
  {
    id: 'utbk-pk-persen',
    subject: 'utbk-pk',
    topic: 'Aritmetika sosial',
    difficulty: 'mudah',
    keywords: ['diskon', 'persen', 'harga', 'potongan'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const harga = 10000 + seed * 100;
      const diskon = 10 + (seed % 25);
      const potongan = (harga * diskon) / 100;
      const jawaban = harga - potongan;
      const opsi = makeOptions(
        jawaban,
        [harga, potongan, harga + potongan, jawaban - potongan, Math.round(harga * (1 - diskon / 200))],
        rng,
        (v) => `Rp${fmt(v)}`,
      );
      return {
        stem: `Sebuah barang berharga Rp${fmt(harga)} mendapat diskon ${diskon}%. Harga yang harus dibayar adalah ...`,
        ...opsi,
        explanation: `Diskon = ${diskon}% × Rp${fmt(harga)} = Rp${fmt(potongan)}. Harga bayar = Rp${fmt(harga)} − Rp${fmt(potongan)} = Rp${fmt(jawaban)}.`,
      };
    },
  },
  {
    id: 'utbk-pk-aljabar',
    subject: 'utbk-pk',
    topic: 'Aljabar',
    difficulty: 'sedang',
    keywords: ['persamaan', 'linear', 'variabel'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const x = 5 + seed;
      const a = 2 + (seed % 8);
      const b = 10 + (seed % 45);
      const c = a * x + b;
      const opsi = makeOptions(x, [c - b, c / a, (c + b) / a, x + 1, x - 1, x + 2], rng);
      return {
        stem: `Jika ${a}x + ${b} = ${c}, maka nilai x adalah ...`,
        ...opsi,
        explanation: `Kurangi kedua ruas dengan ${b}: ${a}x = ${c - b}. Bagi kedua ruas dengan ${a}: x = ${x}.`,
      };
    },
  },
  {
    id: 'utbk-pk-barisan',
    subject: 'utbk-pk',
    topic: 'Barisan & deret',
    difficulty: 'sedang',
    keywords: ['barisan', 'aritmetika', 'suku'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const awal = 3 + seed;
      const beda = 2 + (seed % 9);
      const n = 8 + (seed % 13);
      const jawaban = awal + (n - 1) * beda;
      const opsi = makeOptions(jawaban, [awal + n * beda, awal * n, jawaban - beda, jawaban + 1, jawaban - 1], rng);
      return {
        stem: `Suku ke-${n} dari barisan aritmetika ${awal}, ${awal + beda}, ${awal + 2 * beda}, ... adalah ...`,
        ...opsi,
        explanation: `Suku pertama a = ${awal}, beda b = ${beda}. U${n} = a + (n − 1)b = ${awal} + ${n - 1} × ${beda} = ${jawaban}.`,
      };
    },
  },
  {
    id: 'utbk-pk-peluang',
    subject: 'utbk-pk',
    topic: 'Peluang',
    difficulty: 'sulit',
    keywords: ['peluang', 'probabilitas', 'pecahan'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const total = 50 + seed;
      const laki = 1 + ((seed * 17) % (total - 1));
      const benar = fraction(laki, total);
      const pengecoh = [
        fraction(laki, total + 1),
        fraction(laki + 1, total),
        fraction(total - laki, total),
        fraction(laki, total - 1),
        fraction(laki + 1, total + 1),
        fraction(Math.max(1, laki - 1), total),
      ];
      const opsi = makeOptions(benar, pengecoh, rng, (v) => v);
      return {
        stem: `Dalam sebuah kelas terdapat ${total} siswa, ${laki} di antaranya laki-laki. Jika satu siswa dipilih secara acak, peluang terpilih siswa laki-laki adalah ...`,
        ...opsi,
        explanation: `Peluang = banyak siswa laki-laki / jumlah siswa = ${laki}/${total} = ${benar}.`,
      };
    },
  },
  {
    id: 'utbk-pu-deret',
    subject: 'utbk-pu',
    topic: 'Pola bilangan',
    difficulty: 'mudah',
    keywords: ['pola', 'barisan', 'deret', 'bilangan'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const awal = 2 + seed;
      const suku = [awal];
      for (let i = 1; i < 5; i++) suku.push(suku[i - 1] * 2 + 1);
      const jawaban = suku[4];
      const opsi = makeOptions(jawaban, [suku[3] * 2, suku[3] + 1, jawaban + 1, jawaban - 1, suku[3] * 3 + 1], rng);
      return {
        stem: `Perhatikan barisan bilangan: ${suku.slice(0, 4).join(', ')}, ... Bilangan berikutnya adalah ...`,
        ...opsi,
        explanation: `Setiap suku diperoleh dengan mengalikan suku sebelumnya dengan 2 lalu ditambah 1. Maka suku berikutnya = ${suku[3]} × 2 + 1 = ${jawaban}.`,
      };
    },
  },
  {
    id: 'utbk-pu-logika',
    subject: 'utbk-pu',
    topic: 'Logika urutan',
    difficulty: 'sedang',
    keywords: ['logika', 'urutan', 'transitif', 'perbandingan'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const p = 100 + seed;
      const q = 20 + (seed % 80);
      const r = 5 + (seed % 15);
      const benar = 'P > R';
      const opsi = makeOptions(benar, ['P < R', 'P = R', 'R > Q', 'Q = P', 'R > P'], rng, (v) => v);
      return {
        stem: `Diketahui P = ${p}, Q = ${q}, dan R = ${r}. Jika P > Q dan Q > R, pernyataan yang pasti benar adalah ...`,
        ...opsi,
        explanation: `Dari P > Q dan Q > R diperoleh rantai P > Q > R, sehingga P > R pasti benar.`,
      };
    },
  },
  {
    id: 'utbk-pm-perbandingan',
    subject: 'utbk-pm',
    topic: 'Perbandingan',
    difficulty: 'mudah',
    keywords: ['perbandingan', 'resep', 'senilai'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const perLoyang = 20 + seed;
      const loyangAwal = 2 + (seed % 8);
      const faktor = 2 + (seed % 4);
      const loyangBaru = loyangAwal * faktor;
      const totalAwal = perLoyang * loyangAwal;
      const jawaban = perLoyang * loyangBaru;
      const opsi = makeOptions(
        jawaban,
        [totalAwal, Math.round(totalAwal / faktor), jawaban + perLoyang, jawaban - perLoyang, totalAwal + perLoyang],
        rng,
      );
      return {
        stem: `Untuk membuat ${loyangAwal} loyang kue diperlukan ${fmt(totalAwal)} gram tepung. Jika ingin membuat ${loyangBaru} loyang kue, tepung yang diperlukan adalah ...`,
        ...opsi,
        explanation: `Tepung per loyang = ${fmt(totalAwal)} ÷ ${loyangAwal} = ${fmt(perLoyang)} gram. Untuk ${loyangBaru} loyang: ${loyangBaru} × ${fmt(perLoyang)} = ${fmt(jawaban)} gram.`,
      };
    },
  },
  {
    id: 'utbk-pm-kecepatan',
    subject: 'utbk-pm',
    topic: 'Kecepatan',
    difficulty: 'sedang',
    keywords: ['kecepatan', 'jarak', 'waktu'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const kecepatan = 40 + (seed % 41);
      const waktu = 1 + seed;
      const jawaban = kecepatan * waktu;
      const opsi = makeOptions(
        jawaban,
        [kecepatan + waktu, kecepatan * waktu + waktu, jawaban + kecepatan, jawaban - kecepatan, Math.round(kecepatan / waktu)],
        rng,
        (v) => `${fmt(v)} km`,
      );
      return {
        stem: `Sebuah kendaraan melaju dengan kecepatan ${kecepatan} km/jam selama ${waktu} jam. Jarak yang ditempuh adalah ...`,
        ...opsi,
        explanation: `Jarak = kecepatan × waktu = ${kecepatan} × ${waktu} = ${fmt(jawaban)} km.`,
      };
    },
  },
  {
    id: 'utbk-pm-geometri',
    subject: 'utbk-pm',
    topic: 'Geometri',
    difficulty: 'sedang',
    keywords: ['geometri', 'luas', 'persegi panjang'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const panjang = 10 + seed;
      const lebar = 4 + (seed % 15);
      const jawaban = panjang * lebar;
      const opsi = makeOptions(
        jawaban,
        [2 * (panjang + lebar), panjang + lebar, jawaban + panjang, jawaban - lebar, panjang * (lebar + 1)],
        rng,
        (v) => `${fmt(v)} cm²`,
      );
      return {
        stem: `Sebuah persegi panjang memiliki panjang ${panjang} cm dan lebar ${lebar} cm. Luas persegi panjang tersebut adalah ...`,
        ...opsi,
        explanation: `Luas = panjang × lebar = ${panjang} × ${lebar} = ${fmt(jawaban)} cm².`,
      };
    },
  },
];
