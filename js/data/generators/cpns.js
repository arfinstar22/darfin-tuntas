import { shuffleArray } from '../../quiz.js';
import { createRng, makeOptions } from './engine.js';

const fmt = (n) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const gcd = (a, b) => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const fraction = (n, d) => {
  const g = gcd(n, d);
  return `${n / g}/${d / g}`;
};

function weightedOptions(entries, rng) {
  const shuffled = shuffleArray(
    entries.map(([text, score]) => ({ text, score })),
    rng,
  );
  return { options: shuffled.map((item) => item.text), scores: shuffled.map((item) => item.score) };
}

const NAMES = [
  'Andi', 'Budi', 'Citra', 'Dewi', 'Eko', 'Fajar', 'Gita', 'Hana', 'Indra', 'Joko',
  'Kartika', 'Lestari', 'Maya', 'Nanda', 'Oki', 'Putri', 'Raka', 'Sari', 'Tono', 'Wulan',
];
const PLACES = [
  'kantor kecamatan', 'kantor kelurahan', 'puskesmas', 'perpustakaan daerah', 'terminal bus',
  'kantor pos', 'balai desa', 'kantor pajak', 'rumah sakit daerah', 'dinas kependudukan',
  'pusat layanan publik', 'kantor imigrasi', 'kantor pertahanan sipil', 'bank daerah', 'kantor polisi sektor',
];
const ISSUES = [
  'pembuatan kartu identitas', 'pengurusan surat domisili', 'perpanjangan izin usaha', 'pengaduan pelayanan',
  'permohonan bantuan sosial', 'pendaftaran sekolah', 'pengurusan sertifikat tanah', 'pembayaran pajak daerah',
  'permohonan izin keramaian', 'pengurusan surat nikah', 'pengaduan jalan rusak', 'pendaftaran vaksinasi',
  'permohonan air bersih', 'pengurusan izin bangunan', 'laporan kehilangan dokumen', 'pendaftaran koperasi',
  'permohonan kartu sehat', 'pengaduan sampah', 'pengurusan surat pindah', 'permohonan penerangan jalan',
];
const ITEMS = [
  'dompet', 'ponsel', 'tas kerja', 'kunci kendaraan', 'jam tangan', 'kacamata', 'dokumen penting', 'kartu identitas',
  'buku catatan', 'perangkat laptop', 'kotak perhiasan', 'kipas angin kecil', 'kalkulator', 'flashdisk', 'map berkas',
  'helm', 'payung', 'botol minum', 'power bank', 'paket kiriman',
];
const AMOUNTS = [
  'Rp50.000', 'Rp75.000', 'Rp100.000', 'Rp125.000', 'Rp150.000', 'Rp175.000', 'Rp200.000', 'Rp225.000', 'Rp250.000', 'Rp275.000',
  'Rp300.000', 'Rp350.000', 'Rp400.000', 'Rp450.000', 'Rp500.000', 'Rp600.000', 'Rp700.000', 'Rp800.000', 'Rp900.000', 'Rp1.000.000',
];

export const cpnsTemplates = [
  {
    id: 'cpns-tiu-numerik',
    subject: 'cpns-tiu',
    topic: 'Operasi bilangan',
    difficulty: 'mudah',
    keywords: ['hitung', 'operasi', 'perkalian', 'pengurangan'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const a = 10 + seed;
      const b = 3 + (seed % 9);
      const c = 5 + (seed % 20);
      const jawaban = a * b - c;
      const opsi = makeOptions(jawaban, [a * b, a * (b - c), a * b + c, jawaban + b, jawaban - 1], rng);
      return {
        stem: `Hasil dari ${a} × ${b} − ${c} adalah ...`,
        ...opsi,
        explanation: `Kerjakan perkalian lebih dahulu: ${a} × ${b} = ${a * b}. Kemudian ${a * b} − ${c} = ${jawaban}.`,
      };
    },
  },
  {
    id: 'cpns-tiu-deret',
    subject: 'cpns-tiu',
    topic: 'Deret angka',
    difficulty: 'sedang',
    keywords: ['deret', 'barisan', 'aritmetika', 'pola angka'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const awal = 5 + seed;
      const beda = 3 + (seed % 8);
      const jawaban = awal + 6 * beda;
      const opsi = makeOptions(
        jawaban,
        [awal * 7, jawaban + beda, jawaban - beda, jawaban + 2 * beda, jawaban - 2 * beda, awal + 3 * beda],
        rng,
      );
      return {
        stem: `Perhatikan deret angka: ${awal}, ${awal + beda}, ${awal + 2 * beda}, ${awal + 3 * beda}, ... Suku ke-7 deret tersebut adalah ...`,
        ...opsi,
        explanation: `Deret aritmetika dengan suku pertama ${awal} dan beda ${beda}. Suku ke-7 = ${awal} + 6 × ${beda} = ${jawaban}.`,
      };
    },
  },
  {
    id: 'cpns-tiu-perbandingan',
    subject: 'cpns-tiu',
    topic: 'Perbandingan',
    difficulty: 'sedang',
    keywords: ['perbandingan', 'rasio', 'uang', 'senilai'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const r1 = 2 + (seed % 5);
      const r2 = r1 + 1 + (seed % 4);
      const base = 10000 + seed * 100;
      const adi = r1 * base;
      const bima = r2 * base;
      const opsi = makeOptions(
        bima,
        [adi, bima + base, bima - base, adi + bima, bima + 2 * base, bima - 2 * base],
        rng,
        (v) => `Rp${fmt(v)}`,
      );
      return {
        stem: `Uang Adi dan Bima berbanding ${r1} : ${r2}. Jika uang Adi Rp${fmt(adi)}, banyak uang Bima adalah ...`,
        ...opsi,
        explanation: `Uang Bima = (${r2}/${r1}) × Rp${fmt(adi)} = ${r2} × Rp${fmt(base)} = Rp${fmt(bima)}.`,
      };
    },
  },
  {
    id: 'cpns-tiu-logika',
    subject: 'cpns-tiu',
    topic: 'Penalaran logis',
    difficulty: 'sulit',
    keywords: ['logika', 'simpulan', 'urutan', 'transitif'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const a = 100 + seed;
      const b = 20 + (seed % 70);
      const c = 5 + (seed % 15);
      const opsi = makeOptions('A > C', ['A < C', 'A = C', 'C > B', 'B = A', 'C > A'], rng, (v) => v);
      return {
        stem: `Diketahui A = ${a}, B = ${b}, dan C = ${c}. Jika A > B dan B > C, simpulan yang pasti benar adalah ...`,
        ...opsi,
        explanation: `Dari A > B dan B > C diperoleh A > B > C, sehingga A > C pasti benar.`,
      };
    },
  },
  {
    id: 'cpns-tkp-pelayanan',
    subject: 'cpns-tkp',
    topic: 'Pelayanan publik',
    difficulty: 'sedang',
    keywords: ['pelayanan', 'warga', 'antrean', 'petugas'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const idx = seed - 1;
      const nama = NAMES[idx % NAMES.length];
      const tempat = PLACES[Math.floor(idx / NAMES.length) % PLACES.length];
      const urusan = ISSUES[Math.floor(idx / (NAMES.length * PLACES.length)) % ISSUES.length];
      const entries = [
        ['Menyapa warga, menjelaskan estimasi waktu, lalu memproses layanan sesuai antrean.', 5],
        ['Melayani dengan ramah sambil meminta warga menunggu sebentar karena petugas sedang sibuk.', 4],
        ['Meminta warga mengisi formulir lalu menunggu tanpa penjelasan tambahan.', 3],
        ['Menyarankan warga kembali pada hari lain agar antrean berkurang.', 2],
        ['Mengabaikan warga karena antrean sedang panjang.', 1],
      ];
      return {
        stem: `Seorang warga bernama ${nama} datang ke ${tempat} untuk ${urusan}. Saat sedang menunggu, petugas tampak sibuk dan antrean cukup panjang. Sikap Anda sebagai petugas adalah ...`,
        ...weightedOptions(entries, rng),
        explanation: 'Pelayanan publik terbaik tetap komunikatif, menjelaskan kondisi antrean, dan memproses layanan sesuai urutan tanpa mengabaikan warga.',
      };
    },
  },
  {
    id: 'cpns-tkp-integritas',
    subject: 'cpns-tkp',
    topic: 'Integritas',
    difficulty: 'sedang',
    keywords: ['integritas', 'kejujuran', 'temuan', 'barang'],
    count: 6000,
    make(seed) {
      const rng = createRng(`${this.id}:${seed}`);
      const idx = seed - 1;
      const barang = ITEMS[idx % ITEMS.length];
      const tempat = PLACES[Math.floor(idx / ITEMS.length) % PLACES.length];
      const nilai = AMOUNTS[Math.floor(idx / (ITEMS.length * PLACES.length)) % AMOUNTS.length];
      const entries = [
        ['Mencatat temuan, mengamankan barang, dan melaporkannya kepada atasan atau petugas berwenang.', 5],
        ['Melaporkan barang kepada petugas keamanan tanpa membukanya.', 4],
        ['Menyimpan sementara sambil menunggu pemilik datang mencari.', 3],
        ['Membagikan informasinya ke grup agar pemilik mengetahui.', 2],
        ['Mengambil barang tersebut karena tidak ada pemilik yang terlihat.', 1],
      ];
      return {
        stem: `Saat membersihkan ${tempat}, Anda menemukan ${barang} senilai ${nilai}. Tidak ada orang lain di sekitar. Sikap Anda adalah ...`,
        ...weightedOptions(entries, rng),
        explanation: 'Integritas berarti menjaga barang temuan, mencatatnya, dan menyerahkannya kepada pihak berwenang tanpa memanfaatkannya untuk diri sendiri.',
      };
    },
  },
];
