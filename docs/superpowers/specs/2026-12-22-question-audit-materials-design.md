# Audit Bank Soal & Materi Semua Ujian — Design

## Intent

Menghilangkan kesalahan fatal pada seluruh bank soal Darfin Tuntas dan melengkapi menu **Materi** untuk semua ujian yang ada di aplikasi (UTBK-SNBT, CPNS SKD, TKA SMA, SMP/MTs), dengan tetap memakai arsitektur statis, offline-ready, gratis, tanpa akun, dan tanpa dependency baru.

## Why now

Bug generator `utbk-pm-perbandingan` menunjukkan satu salah rumus bisa membuat 6.000 varian soal menyesatkan. Generator sudah ditutup dengan oracle ekshaustif, tetapi 599 soal kurasi belum diaudit menyeluruh. Pada saat yang sama, halaman Materi baru berisi 24 topik SMP, padahal aplikasi punya 20 mapel/subtes dari empat ujian. Pengguna memilih pendekatan audit berlapis dan materi lengkap untuk 20 mapel/subtes yang sudah ada.

## Goals

1. Setiap dari 599 soal kurasi diperiksa isinya: stem, opsi, kunci/skor, pembahasan, passage, dan konsistensi topik.
2. Semua soal hitung/logika kurasi punya oracle independen yang menghitung ulang jawaban dari stem; soal verbal/reading/TKP/TWK direview manual.
3. Setiap temuan diperbaiki tanpa mengubah jumlah/id soal, dan diberi test regresi.
4. Menu Materi mencakup seluruh 20 mapel/subtes dari `EXAMS` dengan minimal 4 topik per mapel (≥80 topik), masing-masing berisi ringkasan, poin kunci, rumus/patokan bila relevan, contoh, strategi ujian, dan tombol latih topik.
5. Halaman `#/materi` bisa difilter per ujian lewat route `#/materi/<EXAM_ID>`; detail mapel tetap di `#/materi/<subjectId>`.
6. Beranda menampilkan pintasan materi untuk keempat ujian, bukan hanya SMP.

## Non-goals

- Tidak menambah ujian baru atau mapel SMA di luar TKA (Fisika, Kimia, Biologi, Ekonomi, Sejarah, Geografi, Sosiologi tidak masuk).
- Tidak menambah bank soal baru atau mengubah jumlah soal; hanya memperbaiki konten yang salah.
- Tidak mengubah generator selain jika audit menemukan bug baru (generator sudah diuji ekshaustif 27 template × 6.000 seed).
- Tidak mengubah `STORAGE_KEY = 'tuntas:v1'`, format backup, skema penyimpanan lokal, atau mekanisme skor.
- Tidak menambah dependency, backend, akun, atau aset video.

## Approaches considered

### Audit bank soal

- **A. Audit berlapis (dipilih):** invariant otomatis untuk semua 599 soal + oracle independen untuk semua soal hitung/logika + review manual semua soal verbal/reading/TKP/TWK + test regresi tiap perbaikan + laporan audit per ID.
- **B. Manual review 599 tanpa test tambahan:** menemukan typo, tetapi lambat dan tidak mencegah regresi.
- **C. Test otomatis saja:** cepat, tetapi kesalahan makna pada soal verbal/reading tidak terdeteksi.

### Materi

- **A. Lengkapi 20 mapel/subtes yang ada (dipilih):** 4 topik per mapel (80 topik), filter ujian, detail mapel, pintasan beranda, tiap topik terhubung ke bank.
- **B. Opsi A ditambah mapel SMA umum di luar TKA:** menambah cakupan bacaan, tetapi bank soal untuk mapel tersebut belum ada sehingga tombol latih tidak bermakna; tidak dipilih.

## Constraints

- Bahasa Indonesia; konten orisinal, bukan naskah resmi/bocoran.
- Aplikasi statis; tidak ada dependency baru; `package.json` tidak berubah.
- Semua route memakai router hash yang ada (`parseRoute` hanya dua segmen; tidak ada query string).
- `EXAMS` dan `SUBJECT_BY_ID` tetap sumber kebenaran daftar ujian/subtes.
- Jumlah bank tidak berubah: 162.599 total (599 kurasi + 162.000 varian generator).
- Service worker cache dinaikkan dari `darfin-tuntas-v9` ke `darfin-tuntas-v10` karena data materi dan view berubah.

## Part 1 — Audit bank soal

### Cakupan

599 soal kurasi (non-generator) dari:

- UTBK 184: `utbk-pu` 12, `utbk-ppu` 12, `utbk-pbm` 12, `utbk-pk` 12, `utbk-lbi` 12, `utbk-lbing` 112, `utbk-pm` 12.
- CPNS 95: `cpns-twk` 50, `cpns-tiu` 15, `cpns-tkp` 30 (weighted).
- TKA SMA 140: `tka-mat` 10, `tka-ind` 10, `tka-ing` 110, `tka-pen` 10.
- SMP 180: 30 per mapel untuk 6 mapel.

Sumber: `js/data/utbk.js`, `js/data/cpns.js`, `js/data/tka.js`, `js/data/smp.js`, `js/data/extra.js`.

### Metode

1. **Invariant otomatis seluruh 599 soal** di test baru `tests/curated-correctness.test.mjs`:
   - id unik; exam/subject cocok dengan `EXAMS`/`SUBJECT_BY_ID`; topic, difficulty, stem, explanation valid.
   - 5 opsi tidak kosong dan unik.
   - Soal non-TKP punya `answer` integer 0..4 tanpa `scores`; soal TKP punya `scores` permutasi 1..5 tanpa `answer`.
   - Soal yang stem-nya merujuk paragraf/teks/bacaan wajib punya `passage` (atau data teks yang memang disimpan di stem).
   - Tidak ada opsi benar ganda atau kunci di luar jangkauan.
2. **Oracle independen** untuk semua soal yang jawabannya dapat dihitung/diturunkan deterministik dari fakta di stem:
   - Test memuat oracle per ID/kelompok yang menghitung ulang jawaban dari fakta di stem (tanpa memakai `answer`, `options`, atau `explanation` tersimpan).
   - Oracle memastikan jawaban yang dihitung muncul tepat sekali di opsi, `answer` menunjuk opsi itu, dan pembahasan memuat nilai/nilai kunci yang dihitung.
   - Mencakup seluruh soal numerik/hitungan di `utbk-pk`, `utbk-pm`, `cpns-tiu`, `tka-mat`, `smp-mat`, `smp-ipa` (hitungan fisika/listrik), `smp-ips` (skala peta), ditambah soal hitung/deret/logika posisi deterministik di `utbk-pu` (pola bilangan/huruf, logika posisi, interpretasi data) dan `tka-pen` (pola, persentase, rata-rata, umur, urutan).
   - Soal verbal-logika yang tidak dapat dihitung deterministik dari stem (silogisme, analogi, melemahkan/menguatkan argumen, asumsi, inferensi, konsep IPA/IPS) tidak dibuatkan oracle dan direview manual di langkah 3.
3. **Review manual seluruh 599 soal**:
   - Dibaca per kelompok mapel/file, termasuk semua soal verbal, reading, TWK, TKP, dan soal konsep.
   - Fokus: kunci benar, opsi pengecoh tidak ikut benar, passage mendukung jawaban, pembahasan tidak bertentangan dengan kunci, ejaan/istilah yang mengubah makna.
   - Setiap soal diperiksa; temuan diperbaiki langsung di data dengan menjaga id dan jumlah soal.
   - **Ambang temuan (keputusan builder):** status `diperbaiki` hanya untuk cacat objektif: kunci/skor salah, lebih dari satu opsi benar, tidak ada opsi benar, passage/teks bertentangan dengan kunci, kesalahan fakta/aritmetika, typo yang mengubah makna, atau pembahasan bertentangan dengan kunci. Perbaikan subjektif (label kesulitan, gaya pengecoh, kedalaman pembahasan) tidak dilakukan; soal yang benar diberi status `sesuai`.
   - **Duplikat (keputusan builder):** duplikat stem/opsi dicatat di laporan sebagai observasi, tetapi tidak ditulis ulang bila kunci dan pembahasannya benar; duplikat hanya diperbaiki bila salah satunya mengandung cacat objektif.
   - **Topik (keputusan builder):** field `topic` soal tidak diubah massal. Perubahan hanya untuk typo jelas atau label yang factually salah; bila topik diubah, `practiceTopic` materi yang menunjuk topik lama ikut disesuaikan dan diuji.
4. **Laporan audit** di `docs/superpowers/audits/2026-12-22-curated-question-audit.md`:
   - Ringkasan cakupan dan metode.
   - Tabel per file/subject yang mencantumkan setiap ID soal dengan status `sesuai` atau `diperbaiki` dan catatan singkat untuk yang diperbaiki; observasi duplikat dicatat terpisah.
   - Ringkasan verifikasi ulang generator (test ekshaustif yang sudah ada).
5. **Test regresi** untuk setiap soal yang diperbaiki ditambahkan ke `tests/curated-correctness.test.mjs` (selain oracle bila soal hitung/logika).

### Yang tidak diubah

- ID soal, urutan, jumlah, dan topik bank tidak diubah kecuali typo topik yang jelas dan tetap menjaga cakupan latihan materi.
- Tidak ada perubahan pada mesin kuis/skor.

## Part 2 — Materi semua ujian

### Data

`js/data/materials.js`:

- Ganti `SMP_MATERIALS` menjadi `MATERIALS` (array 20 entri, urutan ujian sesuai `EXAM_LIST`: UTBK, CPNS, TKA, SMP, lalu urutan subtes/mapel sesuai `EXAMS`).
- Setiap entri: `{ subjectId, title, summary, topics[] }`.
- Setiap topik: `{ id, title, summary, points[], formula?, example, strategy, practiceTopic }`.
  - `id` unik global, format `<subjectId>-<slug>`.
  - `points` minimal 4 poin string bermakna.
  - `formula` opsional (wajib untuk topik berumus).
  - `example` dan `strategy` wajib string.
  - `practiceTopic` wajib persis salah satu nama topik bank soal pada `subjectId` yang sama dan menghasilkan ≥1 soal lewat `pickCatalogQuestions`.
- Total topik: 80 (4 per mapel/subtes). Topik SMP lama dipertahankan dan ditambah field `strategy`.
- Fokus materi per subtes/mapel:
  - UTBK: PU (deduktif/silogisme, induktif/pola, argumen, logika posisi & data); PPU (relasi makna, kata baku/morfologi/ejaan, kalimat efektif, idiom/majas/wawasan); PBM (gagasan utama, simpulan/sikap, rujukan/konjungsi, penyuntingan); PK (aljabar, fungsi/kuadrat/pertidaksamaan, geometri/aritmetika sosial, statistika/peluang/pencacahan); LBI (gagasan/inferensi, rujukan/hubungan kalimat, fungsi data, rekomendasi/evaluasi); LBIng (main idea/detail, vocabulary in context/inference, tone, strategi membaca); PM (model matematika, persentase/perbandingan/kecepatan, geometri/Pythagoras, statistika/peluang/analisis data).
  - CPNS: TWK (Pancasila, UUD 1945/lembaga negara, NKRI/Bhinneka/toleransi, sejarah kebangsaan/bela negara); TIU (verbal, numerik, logika/silogisme, soal cerita); TKP (pelayanan publik/empati, integritas/anti-radikalisme, kerja sama/komunikasi, adaptasi/inisiatif/teknologi/prioritas).
  - TKA: MAT (aljabar/fungsi, kalkulus dasar, trigonometri/logaritma/barisan, bangun ruang/statistika/peluang); IND (gagasan/makna kata, ejaan/kalimat efektif/konjungsi, struktur teks, majas/sudut pandang); ING (tenses/structure, conditional/passive/question tag/preposition, vocabulary/synonym/antonym, reading comprehension); PEN (logika/silogisme, pola bilangan, persentase/perbandingan/rata-rata/umur, data/inferensi/urutan).
  - SMP: enam mapel yang ada (4 topik masing-masing) dipertahankan, ditambah `strategy` dan dipastikan `practiceTopic` tetap valid.

### View & route

`js/views/materials.js`:

- `#/materi` menampilkan:
  - header "Materi lengkap semua ujian" + catatan singkat.
  - strip filter ujian: Semua, UTBK-SNBT, CPNS SKD, TKA SMA, SMP/MTs. Tiap filter berupa tautan ke `#/materi/<EXAM_ID>` (kecuali Semua ke `#/materi`).
  - kartu 20 mapel, dikelompokkan per ujian (judul bagian per ujian), atau hanya mapel ujian terpilih saat route `#/materi/<EXAM_ID>`.
  - kartu menampilkan ikon ujian, tag kode mapel dengan warna ujian (`exam.color`), judul, ringkasan, jumlah topik, jumlah soal bank, tombol "Buka materi" ke `#/materi/<subjectId>`, dan "Latihan" (`data-action="start-package"`).
- `#/materi/<EXAM_ID>` (mis. `#/materi/UTBK`, `#/materi/TKA`, `#/materi/SMP`): daftar materi terfilter untuk ujian itu; tombol "Semua" kembali ke `#/materi`; tautan try out ujian terkait `#/tryout/<EXAM_ID>`.
- `#/materi/<subjectId>`: hero materi dengan warna ujian, eyebrow `KODE · Nama Ujian`, ikon ujian, ringkasan, jumlah topik, tombol "Latih mapel ini". Daftar topik menampilkan poin kunci, formula (jika ada), contoh, blok strategi ujian, dan tombol "Latih topik ini" (`data-action="start-topic"`).
- Back link detail menuju `#/materi/<examId>` dan `#/materi`; tombol bawah ke daftar materi dan try out ujian.
- `renderMateri(state, param)` urutan resolusi: kosong → daftar semua; `EXAMS[param]` → daftar terfilter; `MATERIAL_BY_SUBJECT.get(param)` → detail; lainnya → `notFoundPage()`.
- Bersihkan dead code yang ada (`materialTitle`, import `formatCount` yang tidak dipakai bila tidak diperlukan).

### Beranda & copy

- `js/views/home.js`: ganti teaser 6 mapel SMP menjadi 4 kartu ujian (`EXAM_LIST`) dengan ikon ujian, `N mapel · M topik`, tautan `#/materi/<examId>`. Copy hero "materi SMP" menjadi "materi semua ujian"; section heading/eyebrow/deskripsi diperbarui.
- `index.html`, `manifest.webmanifest`: ganti frasa "materi SMP" menjadi "materi semua ujian" (tetap menyebut empat ujian).
- `sw.js`: `CACHE = 'darfin-tuntas-v10'`; asset list sudah memuat `js/data/materials.js` dan `js/views/materials.js`; tidak ada file baru yang perlu ditambah kecuali jika implementasi memecah modul (hindari).
- CSS `css/pages.css`: generalisasi `.materi-*` agar memakai warna ujian (`--exam-color`), tambah style `.materi-strategy` (bisa memakai pola `.materi-example`), pastikan layout 375px tanpa overflow. Jangan hapus style yang masih dipakai.

## Data shapes

### Soal kurasi (tidak berubah bentuk)

`{ id, exam, subject, topic, difficulty, stem, passage?, options[5], answer | scores[], explanation, source? }`

### Materi

```js
export const MATERIALS = [
  {
    subjectId: 'utbk-pm',
    title: 'Penalaran Matematika',
    summary: '...',
    topics: [
      {
        id: 'utbk-pm-model',
        title: '...',
        summary: '...',
        points: ['...', '...', '...', '...'],
        formula: '...', // opsional
        example: '...',
        strategy: '...',
        practiceTopic: 'Model matematika',
      },
    ],
  },
];
```

## Testing & acceptance criteria

1. `npm test` lulus, termasuk:
   - `tests/curated-correctness.test.mjs`: invariant 599 soal, oracle independen soal hitung/logika, test regresi perbaikan.
   - `tests/materials.test.mjs`: 20 `MATERIALS` sesuai `EXAM_LIST`/`EXAMS`; 4 topik per mapel (total 80); field lengkap; `points.length >= 4`; id topik unik; setiap `practiceTopic` menghasilkan ≥1 soal; `renderMateri` untuk `''`, setiap `EXAM_ID`, setiap `subjectId`, dan param tidak dikenal; beranda memuat tautan `#/materi/<examId>`; copy index/manifest tidak lagi menyebut materi khusus SMP; SW v10 dan daftar aset lengkap.
   - Test lama yang relevan diperbarui (import `MATERIALS`, ekspektasi SW v10); test generator ekshaustif tetap lulus.
2. Audit report mencantumkan seluruh 599 ID soal.
3. Jumlah bank tidak berubah (599 kurasi, total 162.599).
4. `node --check` lulus untuk file yang diubah.
5. Verifikasi browser (Playwright/Chromium): `#/materi`, `#/materi/UTBK`, `#/materi/cpns-tkp`, `#/materi/tka-ing`, `#/materi/smp-mat` terbuka tanpa error console; tombol latih topik/mapel membuat sesi; lebar 375px tanpa overflow/overlap; beranda menampilkan 4 kartu materi.
6. `git push` ke `main` sukses; aset live mengembalikan 200; `/sw.js` live memuat `darfin-tuntas-v10` dan cache aktif memuat 38 aset.
