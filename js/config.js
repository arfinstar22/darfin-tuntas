export const EXAMS = {
  UTBK: {
    id: 'UTBK',
    name: 'UTBK-SNBT',
    short: 'UTBK',
    kicker: 'Seleksi Nasional Berdasarkan Tes',
    description:
      'Latihan tujuh subtes SNBT: penalaran, pemahaman, kuantitatif, literasi, dan penalaran matematika.',
    color: '#5B3DF5',
    tint: '#EEEAFE',
    scoring: 'persen',
    subjects: [
      {
        id: 'utbk-pu',
        code: 'PU',
        name: 'Penalaran Umum',
        desc: 'Logika, silogisme, pola, dan analisis argumen.',
        minutes: 18,
      },
      {
        id: 'utbk-ppu',
        code: 'PPU',
        name: 'Pengetahuan & Pemahaman Umum',
        desc: 'Kosakata, kaidah bahasa, dan wawasan umum.',
        minutes: 12,
      },
      {
        id: 'utbk-pbm',
        code: 'PBM',
        name: 'Pemahaman Bacaan & Menulis',
        desc: 'Gagasan utama, simpulan, dan penyuntingan teks.',
        minutes: 12,
      },
      {
        id: 'utbk-pk',
        code: 'PK',
        name: 'Pengetahuan Kuantitatif',
        desc: 'Aljabar, geometri, statistika, dan peluang.',
        minutes: 14,
      },
      {
        id: 'utbk-lbi',
        code: 'LBI',
        name: 'Literasi Bahasa Indonesia',
        desc: 'Membaca kritis teks Indonesia yang beragam.',
        minutes: 18,
      },
      {
        id: 'utbk-lbing',
        code: 'LBIng',
        name: 'Literasi Bahasa Inggris',
        desc: 'Membaca kritis teks bahasa Inggris.',
        minutes: 14,
      },
      {
        id: 'utbk-pm',
        code: 'PM',
        name: 'Penalaran Matematika',
        desc: 'Matematika dalam konteks kehidupan sehari-hari.',
        minutes: 18,
      },
    ],
  },
  CPNS: {
    id: 'CPNS',
    name: 'CPNS SKD',
    short: 'CPNS',
    kicker: 'Seleksi Kompetensi Dasar',
    description:
      'Latihan TWK, TIU, dan TKP dengan penskoran resmi SKD serta simulasi ambang batas.',
    color: '#0F8A5F',
    tint: '#E4F7EE',
    scoring: 'cpns',
    passingText: 'Ambang batas resmi: TWK 65 · TIU 80 · TKP 166',
    subjects: [
      {
        id: 'cpns-twk',
        code: 'TWK',
        name: 'Tes Wawasan Kebangsaan',
        desc: 'Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika.',
        minutes: 12,
        officialMax: 150,
        passing: 65,
      },
      {
        id: 'cpns-tiu',
        code: 'TIU',
        name: 'Tes Intelegensia Umum',
        desc: 'Verbal, numerik, dan penalaran logis.',
        minutes: 14,
        officialMax: 175,
        passing: 80,
      },
      {
        id: 'cpns-tkp',
        code: 'TKP',
        name: 'Tes Karakteristik Pribadi',
        desc: 'Pelayanan publik, integritas, kerja sama, dan adaptasi.',
        minutes: 12,
        officialMax: 225,
        passing: 166,
        weighted: true,
      },
    ],
  },
  TKA: {
    id: 'TKA',
    name: 'TKA SMA',
    short: 'TKA',
    kicker: 'Tes Kemampuan Akademik',
    description:
      'Latihan Matematika, Bahasa Indonesia, Bahasa Inggris, dan penalaran akademik tingkat SMA.',
    color: '#C2410C',
    tint: '#FFEDE3',
    scoring: 'persen',
    subjects: [
      {
        id: 'tka-mat',
        code: 'MAT',
        name: 'Matematika',
        desc: 'Aljabar, kalkulus dasar, statistika, dan peluang.',
        minutes: 14,
      },
      {
        id: 'tka-ind',
        code: 'IND',
        name: 'Bahasa Indonesia',
        desc: 'Gagasan utama, majas, ejaan, dan jenis teks.',
        minutes: 12,
      },
      {
        id: 'tka-ing',
        code: 'ING',
        name: 'Bahasa Inggris',
        desc: 'Grammar, kosakata, dan pemahaman bacaan.',
        minutes: 12,
      },
      {
        id: 'tka-pen',
        code: 'PEN',
        name: 'Penalaran Akademik',
        desc: 'Pola, logika, data, dan inferensi.',
        minutes: 14,
      },
    ],
  },
  SMP: {
    id: 'SMP',
    name: 'SMP/MTs',
    short: 'SMP',
    kicker: 'Ujian Sekolah & TKA SMP',
    description:
      'Latihan enam mapel SMP/MTs: Matematika, Bahasa Indonesia, Bahasa Inggris, IPA, IPS, dan Pendidikan Pancasila.',
    color: '#0369A1',
    tint: '#E0F2FE',
    scoring: 'persen',
    subjects: [
      {
        id: 'smp-mat',
        code: 'MAT',
        name: 'Matematika',
        desc: 'Bilangan, aljabar, geometri, data, dan peluang.',
        minutes: 20,
      },
      {
        id: 'smp-ind',
        code: 'IND',
        name: 'Bahasa Indonesia',
        desc: 'Membaca teks, ejaan, dan struktur kebahasaan.',
        minutes: 20,
      },
      {
        id: 'smp-ing',
        code: 'ING',
        name: 'Bahasa Inggris',
        desc: 'Vocabulary, tenses, reading, dan jenis teks.',
        minutes: 16,
      },
      {
        id: 'smp-ipa',
        code: 'IPA',
        name: 'IPA',
        desc: 'Gerak, pengukuran, sistem organ, ekosistem, listrik, dan magnet.',
        minutes: 16,
      },
      {
        id: 'smp-ips',
        code: 'IPS',
        name: 'IPS',
        desc: 'Peta, sejarah Indonesia, ekonomi, dan interaksi sosial.',
        minutes: 16,
      },
      {
        id: 'smp-ppkn',
        code: 'PPKn',
        name: 'Pendidikan Pancasila',
        desc: 'Pancasila, norma, konstitusi, keberagaman, dan hak kewajiban.',
        minutes: 12,
      },
    ],
  },
};

export const EXAM_LIST = Object.values(EXAMS);

export const SUBJECT_BY_ID = {};
for (const exam of EXAM_LIST) {
  for (const subject of exam.subjects) {
    SUBJECT_BY_ID[subject.id] = { ...subject, examId: exam.id, examName: exam.name };
  }
}

export function examOfSubject(subjectId) {
  return SUBJECT_BY_ID[subjectId]?.examId || null;
}

export const CPNS_PASSING_TOTAL = 311;
export const DAILY_TARGET = 10;
