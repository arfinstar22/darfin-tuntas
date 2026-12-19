# Materi & Bank Soal SMP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tambah jalur belajar SMP/MTs di Darfin Tuntas: exam SMP 6 mapel, 180 soal inti + 7 generator, try out, halaman Materi SMP 24 topik, dan pembaruan copy/offline.

**Architecture:** Memanfaatkan `EXAMS`/`SUBJECT_BY_ID` yang sudah ada untuk bank soal, try out, hasil, statistik, bookmark, dan sesi harian. Soal inti baru ada di `js/data/smp.js`; generator di `js/data/generators/smp.js`; materi di `js/data/materials.js`; view materi di `js/views/materials.js` dengan route `#/materi` dan `#/materi/<subjectId>`.

**Tech Stack:** JavaScript ESM, Node built-in test runner (`node --test`), HTML/CSS statis, service worker cache-first, Cloudflare Pages auto-deploy via push ke `main`.

**Spec:** `docs/superpowers/specs/2026-12-19-smp-exam-materials-design.md`

## Global Constraints

- Bahasa Indonesia untuk semua teks UI, soal, pembahasan, dan materi.
- Tanpa backend, akun, dependency baru, atau perubahan `STORAGE_KEY = 'tuntas:v1'`.
- Semua soal orisinal; bukan naskah resmi, bocoran, atau arsip soal.
- Setiap soal inti SMP: 5 opsi unik, `answer` 0..4, `explanation` > 10 karakter, `difficulty` salah satu `mudah|sedang|sulit`.
- Setiap template generator SMP: `count: 6000`, 5 opsi unik, stem unik untuk seed 1..6000, deterministik.
- Total katalog akhir: `TOTAL_QUESTIONS = 162599`; `EXAMS.SMP` 6 mapel; `GENERATED_TOTAL = 162000` (27 template × 6000); `GENERATED_CORE_TOTAL = 2025` (27 × 75); `GENERATED_LAZY_TOTAL = 159975`.
- TKA SMP 2026: Matematika & Bahasa Indonesia; 30 soal/75 menit per mapel; ANBK/AKM SMP: literasi & numerasi; Ujian Sekolah: 6 mapel.
- Halaman materi harus ringkas, akurat, dan setiap `practiceTopic` harus cocok dengan topik bank soal yang menghasilkan minimal 1 soal.
- Bottom nav mobile 6 kolom tanpa overflow pada lebar 375px; tidak ada error console; SW cache `darfin-tuntas-v8`.
- Push ke `main` memicu auto-deploy Cloudflare Pages.

## Review Focus

- Seed generator menghasilkan opsi duplikat atau stem duplikat (mis. jawaban sama dengan pengecoh) → test loop seed 1..150 + seed batas 6000 di task generator.
- Topik materi tidak cocok dengan topik bank soal sehingga tombol "Latih topik" gagal → test `pickCatalogQuestions` untuk setiap `practiceTopic` di task materi.
- Route `#/materi/<id>` tidak dikenal atau `param` kosong → test render fallback `notFoundPage` / list.
- Layout bottom nav 6 item melebar/terpotong di 375px → verifikasi browser + screenshot di task UI.
- Cache SW lama menyajikan modul tanpa file SMP → bump cache ke v8 dan verifikasi aset live setelah deploy.

---

### Task 1: Exam config SMP + 180 soal inti kurasi

**Files:**
- Modify: `js/config.js`
- Create: `js/data/smp.js`
- Modify: `js/data/index.js`
- Test: `tests/smp.test.mjs` (baru), update `tests/data.test.mjs`, `tests/generators.test.mjs`, `tests/sessions.test.mjs` ekspektasi exam list

**Interfaces:**
- Consumes: `EXAMS` pattern yang ada; `SUBJECT_BY_ID`.
- Produces: `EXAMS.SMP`; `smpQuestions` (array 180 soal, 30 per mapel); `js/data/index.js` memasukkan `...smpQuestions`.

- [ ] **Step 1: Write failing test** `tests/smp.test.mjs`: `EXAMS.SMP` ada, 6 subject id `smp-mat`, `smp-ind`, `smp-ing`, `smp-ipa`, `smp-ips`, `smp-ppkn`; setiap subject punya ≥30 soal `QUESTIONS` dengan `exam === 'SMP'`; semua lolos shape (5 opsi unik, answer valid, explanation > 10).
- [ ] **Step 2: Run** `node --test tests/smp.test.mjs` → FAIL `EXAMS.SMP` undefined.
- [ ] **Step 3: Implement** `EXAMS.SMP` (name `SMP/MTs`, short `SMP`, kicker `Ujian Sekolah & TKA SMP`, color `#0369A1`, tint `#E0F2FE`, scoring `persen`, subjects minutes 20/20/16/16/16/12) dan tulis 30 soal per mapel di `js/data/smp.js` dengan topik berikut:
  - `smp-mat`: Bilangan bulat & operasi, Persamaan linear satu variabel, Geometri & pengukuran, Data & peluang
  - `smp-ind`: Membaca teks informasi, Membaca teks fiksi, Ejaan & kebahasaan, Struktur & kebahasaan teks
  - `smp-ing`: Vocabulary, Grammar: tenses, Reading comprehension, Text types
  - `smp-ipa`: Gerak & gaya, Massa jenis & pengukuran, Sistem organ & ekosistem, Listrik & magnet
  - `smp-ips`: Skala & peta, Sejarah Indonesia, Kegiatan ekonomi, Interaksi sosial & globalisasi
  - `smp-ppkn`: Pancasila, Norma & konstitusi, Bhinneka Tunggal Ika, Hak & kewajiban
- [ ] **Step 4: Daftarkan** `import { smpQuestions } from './smp.js'` di `js/data/index.js` sebelum `extraQuestions`.
- [ ] **Step 5: Run** test dan pastikan lolos; test lama yang mengharap 3 exam diupdate bertahap di task 2/3 saat total berubah.

### Task 2: 7 template generator SMP + total katalog

**Files:**
- Create: `js/data/generators/smp.js`
- Modify: `js/data/generators/index.js`, `js/data/catalog.js` (bila perlu), tests `tests/generators.test.mjs`, `tests/data.test.mjs`, `tests/bank.test.mjs`

**Interfaces:**
- Consumes: `createRng`, `makeOptions` dari `./engine.js`.
- Produces: `smpTemplates` (7 template, `count: 6000`): `smp-mat-bilangan` (Bilangan bulat & operasi), `smp-mat-aljabar` (Persamaan linear satu variabel), `smp-mat-geometri` (Geometri & pengukuran), `smp-mat-data` (Data & peluang), `smp-ipa-gerak` (Gerak & gaya), `smp-ipa-massa` (Massa jenis & pengukuran), `smp-ips-peta` (Skala & peta).

- [ ] **Step 1: Update failing tests** ekspektasi: `GENERATOR_TEMPLATES.length === 27`, `GENERATED_TOTAL === 162000`, `GENERATED_CORE_TOTAL === 2025`, `GENERATED_LAZY_TOTAL === 159975`, `TOTAL_QUESTIONS === 162599`, `bankPage({}).lazyTotal === 159975`, `Object.keys(totalCountByExam()).sort()` = `['CPNS','SMP','TKA','UTBK']`, `matchingTemplates({examId:'SMP'}).length === 7`.
- [ ] **Step 2: Run** `node --test tests/generators.test.mjs tests/data.test.mjs tests/bank.test.mjs` → FAIL.
- [ ] **Step 3: Implement** 7 template di `js/data/generators/smp.js`. Setiap `make(seed)` memakai parameter yang memuat `seed` sehingga stem unik untuk 1..6000; jawaban dihitung benar; 5 opsi unik via `makeOptions` (tambahkan fallback pemilihan pengecoh unik bila perlu); `explanation` menjelaskan langkah. Topik dan keyword harus bisa dicari di bank.
- [ ] **Step 4: Daftarkan** `smpTemplates` di `GENERATOR_TEMPLATES` (`js/data/generators/index.js`).
- [ ] **Step 5: Run** `node --test tests/generators.test.mjs tests/data.test.mjs tests/bank.test.mjs` → PASS.

### Task 3: Sessions, packages, dan daily

**Files:**
- Modify: `js/sessions.js`
- Test: `tests/sessions.test.mjs`

**Interfaces:**
- Consumes: `EXAMS.SMP`, `pickCatalogQuestions`.
- Produces: `FULL_SECTION_COUNTS.SMP = 12`; `packagesForExam('SMP')` mengembalikan 1 paket `SMP-full` (72 soal, 12 per mapel, `durationMin: 100`, `featured: true`) + 6 paket mapel id = subject id (15 soal, latihan); `makeDailySession()` memilih 4 UTBK, 2 CPNS, 2 TKA, 2 SMP.

- [ ] **Step 1: Write failing tests** di `tests/sessions.test.mjs`: tambah `SMP: 12` per subject ke `FULL_SECTION_COUNTS` dan `SMP: 72` ke `FULL_TOTALS`; test daily mengharap `counts = { UTBK:4, CPNS:2, TKA:2, SMP:2 }`; test `examDurationMinutes('SMP') === 100`.
- [ ] **Step 2: Run** `node --test tests/sessions.test.mjs` → FAIL.
- [ ] **Step 3: Implement** tambah `SMP: 12` ke `FULL_SECTION_COUNTS`; di `packagesForExam` tambah deskripsi SMP untuk paket lengkap; di `makeDailySession` ubah pick menjadi `UTBK 4, CPNS 2, TKA 2, SMP 2`.
- [ ] **Step 4: Run** `node --test tests/sessions.test.mjs` → PASS.

### Task 4: Materi SMP data + view + routing/nav + CSS

**Files:**
- Create: `js/data/materials.js` (export `SMP_MATERIALS`, array 6 objek `{ subjectId, title, summary, topics }`, total 24 topik; tiap topik `{ id, title, summary, points[3-4], formula?, example?, practiceTopic }`).
- Create: `js/views/materials.js` (export `renderMateri(state, param)`; `param` kosong → daftar 6 mapel; `param` = subject id valid → detail; tidak valid → `notFoundPage()`).
- Modify: `js/app.js` (route `materi` di `known` dan switch render), `js/views/parts.js` (NAV_ITEMS tambah `{ key:'materi', label:'Materi', href:'#/materi', icon:'bookOpen', short:'Materi' }` sebelum Try Out), `js/ui.js` (tambah ikon `bookOpen` dan `school`), `css/base.css` (bottom nav `repeat(6, 1fr)`), `css/pages.css` (gaya kartu materi/topik responsif), `js/views/home.js` (bagian "Materi SMP" di beranda + link mapel).
- Test: `tests/smp.test.mjs` (test data materi), `tests/sessions.test.mjs` atau test baru render string (`renderMateri` tidak throw, memuat judul, tombol `data-action="start-topic"`).

**Interfaces:**
- Consumes: `SMP_MATERIALS`, `EXAMS.SMP`, `notFoundPage`, `esc`, `icon`, `formatCount`, `SUBJECT_BY_ID`.
- Produces: route `#/materi` dan `#/materi/<subjectId>`; tombol latih mapel `data-action="start-package" data-package="<subjectId>"`; tombol latih topik `data-action="start-topic" data-subject="<subjectId>" data-topic="<practiceTopic>"`.

- [ ] **Step 1: Write failing tests**: 6 materi subject id = `EXAMS.SMP.subjects`; setiap mapel ≥4 topik; setiap topik punya `points.length >= 3`; setiap `practiceTopic` menghasilkan `pickCatalogQuestions({ subjectId, topic: practiceTopic, count: 1 }).length >= 1`; `renderMateri({}, '')` memuat semua judul mapel, `renderMateri({}, 'smp-mat')` memuat topik + tombol latih, `renderMateri({}, 'salah')` memuat "Halaman tidak ditemukan".
- [ ] **Step 2: Run** `node --test tests/smp.test.mjs` → FAIL.
- [ ] **Step 3: Implement data, view, routing, nav, ikon, CSS, dan seksi beranda.**
- [ ] **Step 4: Run** `node --test tests/smp.test.mjs` → PASS.

### Task 5: Copy, SEO, manifest, service worker

**Files:**
- Modify: `index.html`, `manifest.webmanifest`, `js/views/parts.js`, `js/views/home.js`, `js/views/stats.js` (bila ada teks 3 ujian), `sw.js`, `assets/og-image.png` (regenerate opsional memuat SMP)
- Test: `tests/smp.test.mjs` (cek file teks/cache) atau verifikasi grep.

**Interfaces:**
- Produces: semua copy menyebut UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs; SW `CACHE = 'darfin-tuntas-v8'`; `ASSETS` memuat `js/data/smp.js`, `js/data/materials.js`, `js/data/generators/smp.js`, `js/views/materials.js`.

- [ ] **Step 1: Update copy** title/meta/OG/Twitter description, manifest name/description, footer, hero, jumlah ujian (`Empat ujian`), fakta kartu SMP, kategori try out SMP, pengaturan tentang aplikasi.
- [ ] **Step 2: Update SW** daftar aset + bump `darfin-tuntas-v8`.
- [ ] **Step 3: Regenerate OG image** 1200×630 dengan logo + "Darfin Tuntas" + tagline + chip UTBK/CPNS/TKA/SMP; simpan `assets/og-image.png`.
- [ ] **Step 4: Run full test** `npm test` dan syntax check `for f in $(find js -name '*.js') sw.js server.mjs; do node --check "$f" || exit 1; done` → semua lulus.

### Task 6: Browser verification lokal + deploy

**Files:** tidak ada perubahan kode kecuali perbaikan bug dari verifikasi.

- [ ] **Step 1: Jalankan server lokal** `node server.mjs` di background (port 4173).
- [ ] **Step 2: Verifikasi browser** (Playwright/in-app browser): buka `http://127.0.0.1:4173/`; cek Beranda menampilkan kartu SMP & seksi Materi; buka `#/materi`, tiap `#/materi/<id>`; klik "Latih topik" memulai kuis; buka `#/tryout` filter SMP, mulai paket mapel atau full; bank soal filter SMP; tidak ada error console; cek lebar 375px tidak overflow dan bottom nav 6 item rapi (screenshot/full page).
- [ ] **Step 3: Commit** semua perubahan (termasuk spec dan plan) lalu `git push origin main`.
- [ ] **Step 4: Verifikasi live** tunggu deploy; `curl` `https://darfin-tuntas.pages.dev/`, `/sw.js`, `/js/data/smp.js`, `/js/data/materials.js`, `/js/views/materials.js`, `/assets/og-image.png` → 200; konten `sw.js` memuat `darfin-tuntas-v8`; title/meta memuat SMP.
