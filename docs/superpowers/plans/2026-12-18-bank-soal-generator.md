# Bank Soal Besar + Generator Prosedural Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memperluas bank soal Tuntas menjadi 120.000+ soal latihan orisinal (bank inti + variasi generator lazy) dan menyesuaikan try out serta sesi latihan.

**Architecture:** 20 template generator deterministik × 6.000 seed menghasilkan 120.000 varian. Seed 1–75 tiap template masuk bank inti yang dimaterialisasi; sisanya dibangun on-demand lewat lookup `Proxy` berdasarkan ID `gen-<template>-<seed>`. Paket try out, target harian, latihan topik, dan Bank Soal memilih dari bank inti + variasi lazy.

**Tech Stack:** ES modules statis, tanpa dependency/framework, Node test runner (`node --test`), localStorage, service worker cache-first.

**Spec:** `docs/superpowers/specs/2026-12-18-bank-soal-generator.md`

## Global Constraints

- Bahasa Indonesia untuk salinan UI; tidak ada klaim soal resmi, bocoran, atau arsip tahun sebelumnya.
- Semua soal orisinal; TKP memakai `scores` permutasi `1..5` tanpa `answer`; soal objektif punya 5 opsi unik dan satu `answer`.
- Tidak menambah dependency atau backend. Data tetap lokal dan offline.
- Angka besar ditampilkan dengan `toLocaleString('id-ID')`.
- Workspace bukan repo git; lewati langkah commit, verifikasi dengan test/check.
- Generator deterministik: input `(templateId, seed)` sama menghasilkan soal sama; jangan pakai `Math.random` di template.
- Total target: 20 template × 6.000 = 120.000 varian; bank inti ≥ 1.500; total katalog ≥ 100.000.

## Review Focus

- ID generator lazy yang tersimpan di bookmark/riwayat/sesi harus resolve setelah reload; test lookup `getQuestionById` dan `makeBookmarkSession` dengan ID lazy.
- Variasi generator tidak boleh punya opsi duplikat, ID duplikat, atau jawaban di luar rentang; test bentuk soal untuk sampel seed dan skrip cek 120.000 stem.
- Pagination Bank Soal tidak boleh duplikat atau melompati item saat `limit` bertambah; test prefix pagination dan total hasil.
- Simulasi CPNS 110 soal harus memuat TWK 30, TIU 35, TKP 45, dan tetap menghasilkan skor SKD 550; test komposisi dan `computeResults`.
- Ukuran sesi harus tetap terbatas meski katalog >100.000; test paket subtes ≤15 soal, topik ≤20, dan semua `sessionQuestions` resolve.

---

### Task 1: Generator Engine + Template UTBK

**Files:**
- Create: `js/data/generators/engine.js`
- Create: `js/data/generators/utbk.js`
- Test: `tests/generators.test.mjs`

**Interfaces:**
- Consumes: `shuffleArray` dari `js/quiz.js`, `DIFFICULTIES` dari `js/quiz.js`, `SUBJECT_BY_ID` dari `js/config.js`.
- Produces:
  - `engine.js`: `createRng(seed: number|string): () => number`, `hashString(s: string): number`, `makeOptions(answer: number, wrongValues: number[], rng: () => number, format?: (v:number)=>string): { options: string[], answer: number }` (melempar error jika <5 nilai unik).
  - `utbk.js`: `export const utbkTemplates` array 9 objek `{ id, subject, topic, difficulty, keywords, count: 6000, make(seed) }`. `make(seed)` mengembalikan `{ stem, options, answer, explanation }` atau TKP (tidak ada TKP di UTBK). ID soal dibentuk oleh index generator, bukan oleh template.
  - Topik/kesulitan sesuai tabel spec untuk 9 template UTBK: `utbk-pk-persen`, `utbk-pk-aljabar`, `utbk-pk-barisan`, `utbk-pk-peluang`, `utbk-pu-deret`, `utbk-pu-logika`, `utbk-pm-perbandingan`, `utbk-pm-kecepatan`, `utbk-pm-geometri`.

- [ ] **Step 1: Write failing tests for engine and UTBK templates**

Di `tests/generators.test.mjs`:
- Test `createRng` deterministik: dua RNG dengan seed sama menghasilkan urutan 5 angka sama; seed string juga stabil.
- Test `makeOptions`: 5 opsi unik, `options[answer]` sama dengan nilai benar terformat, urutan berubah untuk seed berbeda, dan error jika nilai unik kurang dari 5.
- Test tiap template UTBK: metadata valid terhadap `SUBJECT_BY_ID` dan `DIFFICULTIES`; `make(seed)` untuk seed 1..150 menghasilkan stem unik dalam template, 5 opsi unik, `answer` integer valid, `explanation.length > 10`; `make(1)` dipanggil dua kali `deepEqual`.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test tests/generators.test.mjs`
Expected: FAIL karena modul `engine.js`/`utbk.js` belum ada.

- [ ] **Step 3: Implement engine and 9 UTBK templates**

`engine.js`:
- `hashString` FNV-1a 32-bit; `createRng` menerima number atau string (hash dulu jika string), lalu mulberry32.
- `makeOptions` memfilter nilai unik dari `wrongValues` setelah format, membuang yang sama dengan jawaban benar, mengambil maksimal 4 pengecoh unik, menggabungkan dengan jawaban benar, `shuffleArray` dengan rng, mengembalikan indeks jawaban benar setelah shuffle; lempar error jika total opsi unik < 5.

`utbk.js`:
- Setiap template memakai seed untuk parameter alami yang unik (mis. `seed` masuk ke nilai harga/panjang/usia) supaya stem unik untuk 6.000 seed.
- Pengecoh numerik dihitung dari jawaban benar dengan offset masuk akal; format angka memakai titik ribuan Indonesia bila perlu.
- Pembahasan menuliskan langkah perhitungan dan kunci.

- [ ] **Step 4: Run tests to verify pass**

Run: `node --test tests/generators.test.mjs`
Expected: PASS.

---

### Task 2: Template CPNS + TKA dan Index Generator

**Files:**
- Create: `js/data/generators/cpns.js`
- Create: `js/data/generators/tka.js`
- Create: `js/data/generators/index.js`
- Modify: `tests/generators.test.mjs`

**Interfaces:**
- Consumes: `hashString`, `createRng`, `makeOptions` dari `engine.js`; `utbkTemplates`; `SUBJECT_BY_ID` dari `config.js`.
- Produces (`js/data/generators/index.js`):
  - `export const CORE_SEEDS = 75`
  - `export const GENERATOR_TEMPLATES` (20 template, masing-masing `count: 6000`)
  - `export const GENERATED_TOTAL = 120000`
  - `export const GENERATED_CORE_TOTAL = 1500`
  - `export const GENERATED_LAZY_TOTAL = 118500`
  - `export function parseGeneratedId(id: string): { templateId: string, seed: number } | null`
  - `export function buildGeneratedQuestion(templateId: string, seed: number): object | null` — bentuk `{ id: 'gen-<templateId>-<seed>', exam, subject, topic, difficulty, source: 'generator', stem, options, answer|scores, explanation }`; `null` untuk template/seed tidak valid.
  - `export function generatedCoreQuestions(): object[]` — seed `1..CORE_SEEDS` semua template.
  - `export function matchingTemplates({ examId = null, subjectId = null, difficulty = null, topic = null, query = '' } = {}): object[]` — filter metadata; `query` dicocokkan case-insensitive ke `topic + keywords + id`.
- 6 template CPNS: `cpns-tiu-numerik`, `cpns-tiu-deret`, `cpns-tiu-perbandingan`, `cpns-tiu-logika`, `cpns-tkp-pelayanan`, `cpns-tkp-integritas`.
- 5 template TKA: `tka-mat-aljabar`, `tka-mat-barisan`, `tka-mat-peluang`, `tka-mat-geometri`, `tka-pen-logika`.
- Untuk dua template TKP: `make(seed)` mengembalikan `{ stem, options, scores, explanation }`; `options` 5 unik, `scores` permutasi `1..5` yang teracak bersama opsi. Kombinasi nama/tempat/masalah/nilai harus unik untuk 6.000 seed.

- [ ] **Step 1: Add failing tests for full generator catalog**

Tambahkan ke `tests/generators.test.mjs`:
- Katalog berisi 20 template, masing-masing `count === 6000`; total 120000; core 1500; lazy 118500; mencakup exam `UTBK`, `CPNS`, `TKA`; semua subject valid dan cocok dengan exam-nya.
- Bentuk soal valid untuk seed sampel `[1, 75, 76, 500, 6000]` tiap template; ID `gen-${id}-${seed}`; `buildGeneratedQuestion` deterministik; seed 0/6001/template salah -> `null`; `parseGeneratedId` roundtrip dan menolak format salah.
- Untuk tiap template, seed 1..150: stem unik dalam template; opsi unik; objective punya `answer` valid; TKP punya `scores` permutasi `[1,2,3,4,5]` dan `answer === undefined`.
- `matchingTemplates` memfilter exam/subject/difficulty/topic/query dengan benar.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test tests/generators.test.mjs`
Expected: FAIL karena modul CPNS/TKA/index belum lengkap.

- [ ] **Step 3: Implement CPNS/TKA templates and generator index**

- TIU/TKA numerik/logika memakai parameter seed unik dan pola sama seperti template UTBK.
- TKP: ambil nama warga/tempat/masalah/barang/nominal dari array yang produk kombinasinya ≥ 6.000; bentuk 5 respons dengan skor 1..5, acak opsi+scores dengan `createRng` deterministik, tulis pembahasan yang menjelaskan respons skor 5.
- `generators/index.js` menggabungkan `utbkTemplates`, `cpnsTemplates`, `tkaTemplates`; menambahkan `exam` dari `SUBJECT_BY_ID[subject].examId`; ID/`source` ditambahkan di `buildGeneratedQuestion`.
- `parseGeneratedId` memakai `/^gen-([a-z0-9-]+)-(\d+)$/`; validasi seed integer `1..template.count`.

- [ ] **Step 4: Run tests to verify pass**

Run: `node --test tests/generators.test.mjs`
Expected: PASS.

---

### Task 3: Bank Statis Tambahan + Katalog Inti + Lookup Proxy

**Files:**
- Create: `js/data/extra.js`
- Modify: `js/data/index.js`
- Modify: `tests/data.test.mjs`

**Interfaces:**
- Consumes: `generatedCoreQuestions`, `GENERATED_TOTAL`, `GENERATED_CORE_TOTAL`, `GENERATED_LAZY_TOTAL` dari `generators/index.js`; `buildGeneratedQuestion`, `parseGeneratedId`; data UTBK/CPNS/TKA lama.
- Produces (`js/data/index.js`):
  - `export const QUESTIONS` = bank inti (169 lama + `extraQuestions` + `generatedCoreQuestions()`).
  - `export const TOTAL_QUESTIONS = QUESTIONS.length + GENERATED_LAZY_TOTAL` (≈120.419).
  - `export function getQuestionById(id: string): object | undefined` — cari di peta inti; jika tidak ada, parse ID generator dan bangun lazy; cache Map maksimal 1.000 entri (hapus cache saat penuh).
  - `export const QUESTION_BY_ID` = `Proxy` atas peta inti; `QUESTION_BY_ID[id]` memanggil `getQuestionById` untuk ID non-inti; properti non-string/simbol mengembalikan `undefined`.
  - `questionsByExam(examId)` / `questionsBySubject(subjectId)` tetap mengembalikan soal bank inti.
  - `totalCountByExam()` dan `totalCountBySubject()` menghitung bank inti + lazy; `countBySubject()` alias `totalCountBySubject()`.
- `extra.js`: `extraQuestions` 250 soal statis (`source: 'kurasi'`):
  - 35 TWK (`extra-twk-01..35`, `cpns-twk`, topik beragam, 5 opsi, answer, explanation).
  - 15 TKP (`extra-tkp-01..15`, `cpns-tkp`, 5 opsi, `scores` permutasi 1..5, explanation).
  - 200 kosakata Inggris dari 100 pasangan kata: 50 pasangan pertama → 2 arah untuk `tka-ing` (`extra-tkaing-001..100`), 50 berikutnya → 2 arah untuk `utbk-lbing` (`extra-lbing-001..100`); topik `Kosakata`, difficulty `mudah`.

- [ ] **Step 1: Update failing data tests**

Di `tests/data.test.mjs`:
- Faktorkan helper validasi bentuk soal; jalankan untuk semua `QUESTIONS` dan untuk sampel lazy tiap template (seed 76, 2500, 6000).
- Test `QUESTIONS.length >= 1500`, `TOTAL_QUESTIONS >= 100000`, `TOTAL_QUESTIONS === QUESTIONS.length + GENERATED_LAZY_TOTAL`, dan `QUESTIONS` memuat 1.500 soal inti generator.
- Test `totalCountByExam()` dan `totalCountBySubject()`: total per exam > jumlah bank inti; jumlah total subject = `TOTAL_QUESTIONS`; nilai CPNS minimal mencakup cabang TWK/TIU/TKP.
- Test `getQuestionById('gen-utbk-pk-persen-500')` mengembalikan soal valid dan sama dengan `buildGeneratedQuestion('utbk-pk-persen', 500)`; `QUESTION_BY_ID[...]` lazy resolve; ID tidak dikenal -> `undefined`; `QUESTION_BY_ID[Symbol.toStringTag]` -> `undefined`.
- Test tidak ada ID duplikat di `QUESTIONS` dan ID extra/generator tidak bentrok dengan ID lama.

- [ ] **Step 2: Run test to verify failure**

Run: `node --test tests/data.test.mjs`
Expected: FAIL karena `extra.js` dan ekspor baru belum ada.

- [ ] **Step 3: Implement extra bank and data index**

- Tulis 35 TWK, 15 TKP, dan tabel 100 pasangan kosakata Inggris–Indonesia; bangun opsi pengecoh dari pasangan lain secara deterministik, pastikan tidak duplikat.
- Validasi topik/kesulitan/subject konsisten.
- `data/index.js` membangun `CORE_MAP`, fungsi lookup, Proxy, dan fungsi hitung total; `totalCountByExam` menambahkan lazy per template memakai `template.count - CORE_SEEDS` ke exam subject template.

- [ ] **Step 4: Run tests to verify pass**

Run: `node --test tests/data.test.mjs`
Expected: PASS.

---

### Task 4: Pencarian Bank + Pemilihan Soal Katalog

**Files:**
- Create: `js/data/catalog.js`
- Create: `tests/bank.test.mjs`

**Interfaces:**
- Consumes: `QUESTIONS`, `getQuestionById` dari `data/index.js`; `matchingTemplates`, `CORE_SEEDS`, `buildGeneratedQuestion` dari `generators/index.js`; `shuffleArray` dari `quiz.js`.
- Produces:
  - `export function bankPage({ exam = 'ALL', subject = 'ALL', difficulty = 'ALL', query = '', limit = 12 } = {}): { items, total, coreTotal, lazyTotal, shown, hasMore }`
    - `coreTotal`: hasil filter penuh bank inti (stem/topic/passage/options untuk query).
    - `lazyTotal`: total seed `76..6000` dari template yang cocok filter + metadata query (exam/subject/difficulty/topic/keywords/id).
    - `items`: `min(limit, total)` item pertama dari urutan interleaving inti/lazy (inti, lazy, inti, lazy, ...); deterministik; tanpa duplikat.
  - `export function pickCatalogQuestions({ examId = null, subjectId = null, topic = null, count, rng = Math.random } = {}): object[]`
    - Kandidat inti difilter exam/subject/topic; kandidat lazy dari `matchingTemplates`.
    - Ambil bergantian inti/lazy sampai `count` atau kandidat habis; tiap lazy memilih template round-robin + seed acak `76..count` (hindari ID duplikat); semua hasil unik dan resolve.

- [ ] **Step 1: Write failing bank tests**

Di `tests/bank.test.mjs`:
- Default `bankPage({})`: `items.length === 12`, `total === 120419`, `coreTotal >= 1900`, `lazyTotal === 118500`, halaman pertama memuat minimal satu ID inti dan satu ID lazy.
- `bankPage({ limit: 12 })` adalah prefix dari `bankPage({ limit: 36 })`; 36 ID unik; `hasMore` benar; `bankPage({ limit: 0 })` atau limit wajar tidak crash.
- Filter `exam: 'CPNS'`, `subject: 'cpns-tiu'`, `difficulty: 'sedang'`: semua item cocok; total > 0. Filter ujian/subtes tidak dikenal -> total 0, items kosong.
- Query `silogisme` menemukan soal inti; query `peluang` menghasilkan core+lazy; query `zzzzzz` -> total 0.
- `pickCatalogQuestions({ subjectId: 'utbk-pk', count: 12, rng: createRng('x') })`: 12 item unik, semua subject `utbk-pk`, dua panggilan dengan seed sama `deepEqual` ID; `{ subjectId: 'cpns-twk', count: 15 }` mengembalikan 15 inti; `{ subjectId: 'tka-ind', count: 15 }` mengembalikan semua yang tersedia (10) tanpa error; `{ subjectId: 'cpns-tiu', topic: 'Deret angka', count: 20 }` semua topic cocok.

- [ ] **Step 2: Run test to verify failure**

Run: `node --test tests/bank.test.mjs`
Expected: FAIL karena `js/data/catalog.js` belum ada.

- [ ] **Step 3: Implement catalog helpers**

- Implementasi filter inti dan filter metadata template.
- Mapping indeks lazy: iterasi template cocok secara berurutan; untuk indeks lazy ke-`i`, kurangi `template.count - CORE_SEEDS` sampai ketemu template, seed = `CORE_SEEDS + 1 + sisa`; bangun lewat `getQuestionById('gen-...')`.
- Interleaving: untuk `i < 2 * min(coreTotal, lazyTotal)` genap → inti, ganjil → lazy; sisa diambil dari sumber yang masih ada.
- `pickCatalogQuestions` memakai `createRng`/`shuffleArray`; pencarian topic exact match.

- [ ] **Step 4: Run tests to verify pass**

Run: `node --test tests/bank.test.mjs`
Expected: PASS.

---

### Task 5: Integrasi Sesi, Try Out, dan Statistik

**Files:**
- Modify: `js/sessions.js`
- Modify: `tests/sessions.test.mjs`

**Interfaces:**
- Consumes: `getQuestionById`, `QUESTION_BY_ID`, `totalCountByExam`, `totalCountBySubject`, `pickCatalogQuestions` dari katalog; `createRng` dari `generators/engine.js`.
- Produces:
  - `countQuestionsByExam()` mengembalikan total katalog per exam (`totalCountByExam()`).
  - `packagesForExam(examId)`:
    - Full simulation counts: CPNS `{TWK:30, TIU:35, TKP:45}` total 110; UTBK 12/subtes total 84; TKA 10/mapel total 40. Durasi memakai `examDurationMinutes(examId)`. ID paket full tetap `${examId}-full`, `mode: 'simulasi'`, `featured: true`, `kind: 'package'`.
    - Paket subtes: maksimal 15 soal dari `pickCatalogQuestions`, duration `Math.max(subject.minutes, Math.ceil(qs.length * 1))`, `mode: 'latihan'`, `kind: 'subject'`, ID `subject.id`.
    - Pemilihan soal memakai `createRng('full-' + examId + '-' + subject.id)` / `createRng('subject-' + subject.id)` agar deterministik.
  - `makeDailySession`: 10 soal (5 UTBK, 3 CPNS, 2 TKA) dari `pickCatalogQuestions`.
  - `makeBookmarkSession`: validasi ID via `getQuestionById`.
  - `makeTopicSession(subjectId, topic)`: `pickCatalogQuestions({ subjectId, topic, count: 20, rng: Math.random })`; null jika kosong.
  - `sessionQuestions`: pakai `getQuestionById`.
  - `subjectMastery`: `total = totalCountBySubject(subject.id)`.
  - `isFullCpnsAttempt`: pakai `getQuestionById`.

- [ ] **Step 1: Update failing session tests**

Di `tests/sessions.test.mjs`:
- Ganti angka lama: `countQuestionsByExam()` sama dengan `totalCountByExam()`; `TOTAL_QUESTIONS >= 100000`; CPNS full length 110 dan durasi 100 menit; UTBK 84; TKA 40.
- Test paket: full memuat semua subtes, ID unik, semua resolve via `getQuestionById`; CPNS full punya jumlah TWK 30/TIU 35/TKP 45 dan `isFullCpnsAttempt` true; `sessionQuestions(sessionFromPackage(full))` length 110. Paket subtes: 1..15 soal, durasi ≥ `subject.minutes`, semua subject cocok, ID unik.
- Test skor CPNS 110 soal: `computeResults` dengan semua jawaban tepat (TKP pilih opsi berskor 5) pada `packageById('CPNS-full').questionIds` menghasilkan `totalScore === 550`, `passed === true`, dan subtes TWK/TIU/TKP masing-masing mencapai `officialMax`.
- `sessionFromPackage` CPNS full durationSec 6000 dan questionIds sama.
- Daily session 10 unik, semua resolve, ketiga exam hadir.
- Bookmark test menyertakan ID lazy `gen-utbk-pk-persen-500`, ID inti, dan ID invalid; hanya valid yang masuk.
- Topic session: `makeTopicSession('utbk-pu', topic)` mengembalikan 1..20 soal semua topic cocok dan memuat soal inti topic tsb; topik tidak ada -> null.
- `subjectMastery`: total baris `utbk-pu` dan `tka-mat` sama dengan `totalCountBySubject`, nilainya > 1000.
- `isFullCpnsAttempt` dengan TIU/TKP generator lazy + TWK inti tetap true.

- [ ] **Step 2: Run tests to verify failure**

Run: `node --test tests/sessions.test.mjs`
Expected: FAIL karena sesi masih memakai perilaku lama.

- [ ] **Step 3: Implement session/package changes**

- Tambah konstanta `FULL_COUNTS` internal; helper `fullQuestionIds(examId, exam)` memilih per subtes dengan RNG deterministik.
- Pastikan CPNS full cukup soal: TWK bank inti ≥ 50, TIU/TKP inti + generator.
- Hitung ulang total masteri dari katalog; pastikan `packageById` tetap mengembalikan paket yang sama untuk ID sama.

- [ ] **Step 4: Run all tests to verify pass**

Run: `npm test`
Expected: seluruh test PASS.

---

### Task 6: UI, Salinan, Cache PWA, dan Verifikasi Browser

**Files:**
- Modify: `js/ui.js`
- Modify: `js/views/home.js`
- Modify: `js/views/parts.js`
- Modify: `js/views/study.js`
- Modify: `js/views/stats.js`
- Modify: `sw.js`
- Possibly modify: `css/pages.css` atau `css/components.css` hanya jika uji 110 soal/mobile menemukan masalah layout.

**Interfaces:**
- Consumes: `TOTAL_QUESTIONS`, `totalCountByExam`, `getQuestionById` dari data; `bankPage` dari `data/catalog.js`; `formatCount` baru di `ui.js`.
- Produces:
  - `js/ui.js`: `export function formatCount(n: number): string` → `Number(n).toLocaleString('id-ID')`.
  - `js/views/home.js`:
    - `TOTAL_BANK = TOTAL_QUESTIONS`, `EXAM_COUNTS = totalCountByExam()`.
    - `bankResultsHtml` memakai `bankPage(ui.bank)`; meta menampilkan jumlah tampil/total + rincian inti & generator; tombol muat lagi memakai `hasMore`.
    - `renderBank` judul/chip memakai total katalog dan formatCount; lead menjelaskan bank inti + variasi generator.
    - `renderBookmarks` memetakan `state.bookmarks` lewat `getQuestionById` (bukan `QUESTIONS.filter`).
    - `renderHome`, `renderTryout`, `renderSettings` memakai formatCount dan salinan baru (termasuk disclaimer bukan soal resmi/arsip tahun lalu).
  - `js/views/parts.js`: `bankCard` dan `previewBody` menampilkan pill `Generator` untuk `q.source === 'generator'`.
  - `js/views/study.js`: hapus import `QUESTIONS` yang tidak dipakai; lookup tetap lewat `QUESTION_BY_ID` proxy.
  - `js/views/stats.js`: import `TOTAL_QUESTIONS` + `formatCount`; teks "soal dari ... bank soal" memakai total katalog.
  - `sw.js`: `CACHE = 'tuntas-v4'`; tambahkan `./js/data/extra.js`, `./js/data/catalog.js`, `./js/data/generators/engine.js`, `./js/data/generators/utbk.js`, `./js/data/generators/cpns.js`, `./js/data/generators/tka.js`, `./js/data/generators/index.js` ke `ASSETS`.

- [ ] **Step 1: Implement UI/copy/cache changes**

- Ganti semua `QUESTIONS.length` di UI dengan total katalog; tidak ada angka hardcode 169/120419 di view (pakai ekspor/formatCount).
- Perbarui teks disclaimer: bank soal berisi soal inti orisinal + variasi generator, bukan soal resmi/bocoran/arsip tahun sebelumnya; skor CPNS simulasi.
- Pastikan `formatCount` dipakai konsisten di beranda, bank, try out, statistik, pengaturan.

- [ ] **Step 2: Run automated checks**

Run:
```bash
npm test
for f in $(find js -name '*.js') sw.js server.mjs; do node --check "$f" || exit 1; done
```
Expected: semua test PASS dan tidak ada error sintaks.

- [ ] **Step 3: Verify full 120k generator uniqueness and capacity**

Run skrip Node sekali jalan (via `node --input-type=module -e ...`) yang:
- membangun semua 20 template × seed 1..6000,
- memastikan ID unik, stem unik per template, opsi unik, jawaban valid,
- mencetak total varian dan total katalog.
Expected: 120000 varian, 0 duplikat, total katalog 120419.

- [ ] **Step 4: Server and browser smoke test**

- Pastikan server lokal berjalan di `http://127.0.0.1:4173` (mulai `node server.mjs` bila perlu).
- Di browser: unregister service worker lama + hapus cache, reload.
- Cek beranda menampilkan total katalog; Bank Soal menampilkan campuran inti/generator, filter ujian/subtes/kesulitan, cari `peluang`, muat lagi, preview variasi generator, bookmark variasi generator, lalu buka halaman bookmark.
- Mulai try out CPNS full: pastikan 110 soal, timer 100 menit, jawab beberapa (termasuk TKP), selesaikan, cek skor SKD/hasil/pembahasan.
- Cek Statistik dan Pengaturan menampilkan total terbaru.
- Cek viewport mobile 375px tanpa overflow horizontal dan navigasi 110 soal tetap bisa dipakai.
- Cek console browser bersih dan service worker cache `tuntas-v4` aktif.
- Bersihkan state browser uji jika perlu sebelum selesai.

- [ ] **Step 5: Final test run**

Run: `npm test`
Expected: seluruh test PASS.
