# Audit Bank Soal & Materi Semua Ujian Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mengaudit seluruh 599 soal kurasi agar tidak ada kunci/pembahasan salah, lalu melengkapi menu Materi untuk 20 mapel/subtes dari empat ujian.

**Architecture:** Audit dilakukan berlapis: invariant struktural + oracle hitung independen di `tests/curated-correctness.test.mjs`, review manual per batch dengan laporan per ID, dan test regresi tiap perbaikan. Materi diperluas di `js/data/materials.js` menjadi `MATERIALS` untuk semua ujian, lalu view/route/beranda digeneralisasi.

**Tech Stack:** JavaScript ES modules statis, Node test runner (`node --test`), Playwright/Chromium untuk verifikasi browser, service worker cache-first.

**Spec:** `docs/superpowers/specs/2026-12-22-question-audit-materials-design.md`

## Global Constraints

- Tidak ada dependency baru; `package.json` tidak berubah.
- Tidak ada backend/akun; `STORAGE_KEY = 'tuntas:v1'` dan format backup tidak berubah.
- Jumlah bank tidak berubah: 599 soal kurasi, 27 template generator × 6.000 seed, total 162.599.
- Semua soal dan materi orisinal; bukan naskah resmi/bocor.
- Materi wajib mencakup 20 mapel/subtes sesuai `EXAM_LIST` dan `EXAMS`, 4 topik per mapel (total 80).
- Setiap topik materi wajib punya `id`, `title`, `summary`, `points` (≥4), `example`, `strategy`, `practiceTopic`; `formula` opsional. `practiceTopic` harus cocok topik bank soal pada `subjectId` yang sama.
- Route yang dipakai: `#/materi`, `#/materi/<EXAM_ID>`, `#/materi/<subjectId>`. Tidak ada perubahan router.
- Service worker cache akhir: `darfin-tuntas-v10`.
- Bahasa Indonesia untuk copy aplikasi dan laporan audit.

## Review Focus

- **Tombol latih topik pada CPNS TKP (weighted):** `makeTopicSession(subjectId, practiceTopic)` harus mengembalikan sesi berisi soal berbobot skor, bukan null/error. Ditest di Task 15.
- **Tabrakan route `#/materi/<EXAM_ID>` vs `#/materi/<subjectId>`:** ID ujian uppercase, subject lowercase; param tak dikenal harus `notFoundPage()`. Ditest di Task 16.
- **Teks materi panjang/berkarakter khusus pada lebar 375px:** judul, rumus, dan strategi tidak boleh overflow horizontal dan harus ter-escape. Ditest di Task 16 (escape) dan Task 19 (viewport 375px).
- **Soal reading/verbal dengan passage hilang atau tidak mendukung kunci:** invariant passage hanya menangkap pola stem umum; review manual Task 2–9 wajib memeriksa isi passage. Dilaporkan per ID di Task 10.
- **ID topik materi ganda/urutan salah setelah 56 topik baru ditambah:** test matriks penuh di Task 15 memeriksa urutan `EXAM_LIST`, 80 topik, dan ID unik.

---

## Phase A — Audit Bank Soal

### Task 1: Scaffold invariant test, oracle helpers, dan laporan audit

**Files:**
- Create: `tests/curated-correctness.test.mjs`
- Create: `docs/superpowers/audits/2026-12-22-curated-question-audit.md`

**Interfaces:**
- Produces:
  - `CURATED` = `QUESTIONS.filter((q) => q.source !== 'generator')` (599 soal).
  - `assertKeyText(q, expected, label, explanationNeedle?)` memastikan `expected` muncul tepat sekali di `q.options`, `q.answer` menunjuk opsi itu, dan penjelasan memuat needle bila diberikan.
  - `parseIdNumber(text, label)` membaca angka format Indonesia (`1.234`, `−5`, desimal koma) atau melempar assertion.
  - `fmtId(n)` memformat angka dengan pemisah ribuan titik.
  - `ORACLES` object map `id -> (q) => void`, tempat Task 2–9 menambah oracle.
  - Laporan audit dengan tabel baris `| ID | Status | Catatan |` dan status awal `belum`.

- [ ] **Step 1: Tulis test invariant dan helper di `tests/curated-correctness.test.mjs`**

```js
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
```

- [ ] **Step 2: Jalankan test**

Run: `node --test tests/curated-correctness.test.mjs`
Expected: PASS bila data awal bersih; bila ada kegagalan nyata, catat sebagai temuan batch terkait dan perbaiki dengan test regresi sebelum lanjut.

- [ ] **Step 3: Buat laporan audit dengan tabel semua ID soal kurasi berstatus `belum`**

File `docs/superpowers/audits/2026-12-22-curated-question-audit.md` diawali:

```markdown
# Audit Bank Soal Kurasi — 2026-12-22

## Ruang lingkup
599 soal kurasi non-generator: UTBK 184, CPNS 95, TKA SMA 140, SMP/MTs 180.
Generator 27 template × 6.000 seed tetap diverifikasi oleh `tests/generator-correctness.test.mjs`.

## Metode
Invariant struktural + oracle hitung/logika independen di `tests/curated-correctness.test.mjs`; review manual seluruh soal verbal/reading/TWK/TKP/konsep; test regresi untuk setiap soal yang diperbaiki.

## Status per soal

| ID | Status | Catatan |
|---|---|---|
```

Generate satu baris untuk setiap ID di `CURATED`, dikelompokkan dengan heading per file sumber (`js/data/utbk.js`, `js/data/cpns.js`, `js/data/tka.js`, `js/data/smp.js`, `js/data/extra.js`), status awal `belum`, catatan `-`. Contoh baris: `| utbk-pu-01 | belum | - |`. Tambahkan bagian `## Observasi duplikat` di akhir.

- [ ] **Step 4: Commit**

```bash
git add tests/curated-correctness.test.mjs docs/superpowers/audits/2026-12-22-curated-question-audit.md
git commit -m "Add curated question audit scaffold and report"
```

### Task 2–9: Audit batch per kelompok soal

**Files (per task):**
- Modify: `tests/curated-correctness.test.mjs`
- Modify: source data sesuai batch
- Modify: `docs/superpowers/audits/2026-12-22-curated-question-audit.md`

**Workflow wajib untuk setiap batch:**
1. Ekstrak dan baca semua soal batch (stem, passage, opsi, kunci/skor, pembahasan). Periksa objektif sesuai spec: kunci benar, tidak ada opsi benar ganda, passage mendukung, pembahasan konsisten, fakta/aritmetika/ejaan tidak salah.
2. Tambah oracle untuk ID yang diwajibkan task ke `ORACLES` di `tests/curated-correctness.test.mjs`. Oracle menghitung ulang jawaban dari fakta di stem tanpa membaca `q.answer`/`q.explanation` tersimpan, lalu memanggil `assertKeyText(q, expected, label, needle?)`. Tambahkan test:

```js
test('curated calculation/logic oracles match independent answers', () => {
  for (const [id, oracle] of Object.entries(ORACLES)) {
    const q = CURATED.find((item) => item.id === id);
    assert.ok(q, `oracle references missing question ${id}`);
    oracle(q);
  }
});
```

3. Untuk setiap cacat objektif non-oracle (verbal/reading/TKP/TWK/konsep): tulis test regresi lebih dulu di `tests/curated-correctness.test.mjs` yang mengunci kunci/opsi/pembahasan benar, jalankan test dan pastikan FAIL, perbaiki sumber data, jalankan lagi sampai PASS.
4. Perbarui baris laporan untuk semua ID batch: `sesuai` atau `diperbaiki` + catatan singkat alasan. Catat duplikat di `## Observasi duplikat` (tidak ditulis ulang bila benar).
5. Jalankan `npm test`; expected `fail 0`. Commit source, test, laporan dengan pesan `Audit ...`.

#### Task 2: UTBK inti (`js/data/utbk.js`, 84 soal)

- [ ] Review semua 84 soal `utbk-pu`, `utbk-ppu`, `utbk-pbm`, `utbk-pk`, `utbk-lbi`, `utbk-lbing`, `utbk-pm`.
- [ ] Tambah oracle untuk: `utbk-pu-03`, `utbk-pu-07`, `utbk-pu-11`, `utbk-pu-12`, `utbk-pk-01`..`utbk-pk-12`, `utbk-pm-01`..`utbk-pm-12`.
- [ ] Update laporan, test hijau, commit `Audit UTBK core curated questions`.

#### Task 3: UTBK LBIng ekstra (`js/data/extra.js`, `extra-lbing-001`..`100`)

- [ ] Review 100 soal kosakata/reading `extra-lbing-*`; fokus pada stem, opsi, kunci, penjelasan, dan konsistensi kosakata.
- [ ] Tambah test regresi untuk setiap cacat objektif yang ditemukan (tidak ada oracle hitung untuk batch ini).
- [ ] Update laporan, test hijau, commit `Audit UTBK English literacy extra questions`.

#### Task 4: CPNS TWK (`js/data/cpns.js` + `js/data/extra.js`, 50 soal)

- [ ] Review `cpns-twk-*` (15 soal core) dan `extra-twk-01`..`extra-twk-35` (35 soal); periksa fakta sejarah/konstitusi dan kunci.
- [ ] Tambah test regresi untuk setiap cacat objektif.
- [ ] Update laporan, test hijau, commit `Audit CPNS TWK curated questions`.

#### Task 5: CPNS TIU + TKP (`js/data/cpns.js` + `js/data/extra.js`, 45 soal)

- [ ] Review `cpns-tiu-01`..`15`; tambah oracle untuk `cpns-tiu-04`, `05`, `08`, `09`, `10`, `11`, `12`, `13`, `14`, `15`.
- [ ] Review `cpns-tkp-*` + `extra-tkp-*` (30 soal weighted): pastikan `scores` permutasi 1..5, opsi terbaik jelas, penjelasan mendukung skor; tambah test regresi untuk cacat objektif.
- [ ] Update laporan, test hijau, commit `Audit CPNS TIU and TKP curated questions`.

#### Task 6: TKA non-Inggris (`js/data/tka.js`, 30 soal)

- [ ] Review `tka-mat-01`..`10`, `tka-ind-01`..`10`, `tka-pen-01`..`10`.
- [ ] Tambah oracle untuk semua `tka-mat-01..10` dan `tka-pen-01`, `03`, `04`, `06`, `07`, `08`, `09`, `10`.
- [ ] Update laporan, test hijau, commit `Audit TKA math, Indonesian, and reasoning questions`.

#### Task 7: TKA Bahasa Inggris (`js/data/tka.js` + `js/data/extra.js`, 110 soal)

- [ ] Review `tka-ing-01`..`10` dan `extra-tkaing-001`..`100`; fokus grammar, kosakata, dan kunci.
- [ ] Tambah test regresi untuk setiap cacat objektif.
- [ ] Update laporan, test hijau, commit `Audit TKA English curated questions`.

#### Task 8: SMP Matematika + IPA (`js/data/smp.js`, 60 soal)

- [ ] Review `smp-mat-01`..`30` dan `smp-ipa-01`..`30`.
- [ ] Tambah oracle untuk semua `smp-mat-01..30` dan `smp-ipa-01`, `02`, `04`, `05`, `07`, `09`, `11`, `15`, `24`, `25`, `26`, `27`.
- [ ] Update laporan, test hijau, commit `Audit SMP math and science questions`.

#### Task 9: SMP Indonesia, Inggris, IPS, PPKn (`js/data/smp.js`, 120 soal)

- [ ] Review `smp-ind-*`, `smp-ing-*`, `smp-ips-*`, `smp-ppkn-*` masing-masing 30 soal.
- [ ] Tambah oracle untuk `smp-ips-01`, `smp-ips-02`, `smp-ips-08`.
- [ ] Tambah test regresi untuk setiap cacat objektif.
- [ ] Update laporan, test hijau, commit `Audit SMP Indonesian, English, social, and civics questions`.

### Task 10: Finalisasi laporan audit dan verifikasi cakupan 599 ID

**Files:**
- Modify: `tests/curated-correctness.test.mjs`
- Modify: `docs/superpowers/audits/2026-12-22-curated-question-audit.md`

**Interfaces:**
- Consumes `CURATED` dan laporan dari Task 1–9.

- [ ] **Step 1: Tambah test cakupan laporan**

```js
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
```

- [ ] **Step 2: Lengkapi semua baris laporan yang masih `belum`, isi ringkasan temuan/duplikat, lalu jalankan test**

Run: `node --test tests/curated-correctness.test.mjs`
Expected: PASS.

- [ ] **Step 3: Verifikasi jumlah bank tidak berubah dan seluruh suite hijau**

Run: `node --input-type=module -e "import { QUESTIONS, TOTAL_QUESTIONS } from './js/data/index.js'; console.log(QUESTIONS.filter(q=>q.source!=='generator').length, TOTAL_QUESTIONS)"`
Expected: `599 162599`.

Run: `npm test`
Expected: `fail 0`.

- [ ] **Step 4: Commit**

```bash
git add tests/curated-correctness.test.mjs docs/superpowers/audits/2026-12-22-curated-question-audit.md
git commit -m "Complete curated question audit report and coverage test"
```

---

## Phase B — Materi Semua Ujian

### Task 11: Generalisasi export `MATERIALS` dan tambah `strategy` topik SMP

**Files:**
- Modify: `js/data/materials.js`
- Modify: `js/views/materials.js`
- Modify: `js/views/home.js`
- Modify: `tests/smp.test.mjs`

**Interfaces:**
- Produces: `export const MATERIALS = [...]` (untuk sementara tetap 6 mapel SMP); setiap topik SMP punya `strategy`.
- Consumes: 24 topik SMP yang sudah ada.

- [ ] **Step 1: Update test SMP lebih dulu**

Di `tests/smp.test.mjs`: ganti import `SMP_MATERIALS` menjadi `MATERIALS`; di test materi buat `const SMP_MATERIALS = MATERIALS.filter((m) => SUBJECT_BY_ID[m.subjectId]?.examId === 'SMP');` sebelum assertion; tambah dalam loop topik `assert.ok(typeof topic.strategy === 'string' && topic.strategy.length > 20, topic.id);`.

Run: `node --test tests/smp.test.mjs`
Expected: FAIL (export `MATERIALS` belum ada / `strategy` belum ada).

- [ ] **Step 2: Implementasi data dan import**

Di `js/data/materials.js`: rename `export const SMP_MATERIALS` menjadi `export const MATERIALS`; tambah field `strategy` (satu kalimat praktis ≥20 karakter) pada setiap 24 topik SMP. Di `js/views/materials.js` dan `js/views/home.js`: ganti import dan referensi `SMP_MATERIALS` menjadi `MATERIALS` tanpa mengubah perilaku lain.

- [ ] **Step 3: Jalankan test**

Run: `node --test tests/smp.test.mjs`
Expected: PASS.

- [ ] **Step 4: Commit**

```bash
git add js/data/materials.js js/views/materials.js js/views/home.js tests/smp.test.mjs
git commit -m "Generalize materials export and add SMP topic strategies"
```

### Task 12: Tambah materi UTBK (7 subtes, 28 topik)

**Files:**
- Create: `tests/materials.test.mjs`
- Modify: `js/data/materials.js`

**Interfaces:**
- Consumes: `MATERIALS`, `EXAMS`, `SUBJECT_BY_ID`, `pickCatalogQuestions`.
- Produces: helper test `assertMaterialShape(material)` dan 7 entri `MATERIALS` UTBK (`utbk-pu`, `utbk-ppu`, `utbk-pbm`, `utbk-pk`, `utbk-lbi`, `utbk-lbing`, `utbk-pm`) masing-masing 4 topik.

- [ ] **Step 1: Tulis test UTBK dan helper**

Di `tests/materials.test.mjs`:

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMS, EXAM_LIST, SUBJECT_BY_ID } from '../js/config.js';
import { MATERIALS } from '../js/data/materials.js';
import { pickCatalogQuestions } from '../js/data/catalog.js';
import { makeTopicSession } from '../js/sessions.js';
import { defaultState } from '../js/store.js';

function assertMaterialShape(material) {
  const subject = SUBJECT_BY_ID[material.subjectId];
  assert.ok(subject, `unknown subject ${material.subjectId}`);
  assert.equal(material.title, subject.name, `title mismatch ${material.subjectId}`);
  assert.ok(typeof material.summary === 'string' && material.summary.length > 20, `summary ${material.subjectId}`);
  assert.ok(Array.isArray(material.topics) && material.topics.length >= 4, `topics ${material.subjectId}`);
  for (const topic of material.topics) {
    assert.ok(topic.id && topic.id.startsWith(`${material.subjectId}-`), `topic id ${topic.id}`);
    assert.ok(typeof topic.title === 'string' && topic.title.length > 2, topic.id);
    assert.ok(typeof topic.summary === 'string' && topic.summary.length > 20, topic.id);
    assert.ok(Array.isArray(topic.points) && topic.points.length >= 4, `points ${topic.id}`);
    assert.ok(topic.points.every((p) => typeof p === 'string' && p.length > 8), `points content ${topic.id}`);
    assert.ok(typeof topic.example === 'string' && topic.example.length > 10, `example ${topic.id}`);
    assert.ok(typeof topic.strategy === 'string' && topic.strategy.length > 20, `strategy ${topic.id}`);
    if (topic.formula !== undefined) assert.ok(typeof topic.formula === 'string' && topic.formula.length > 0, `formula ${topic.id}`);
    assert.ok(typeof topic.practiceTopic === 'string' && topic.practiceTopic.length > 0, `practiceTopic ${topic.id}`);
    const found = pickCatalogQuestions({
      subjectId: material.subjectId,
      topic: topic.practiceTopic,
      count: 1,
      rng: () => 0.42,
    });
    assert.ok(found.length >= 1, `${material.subjectId}/${topic.practiceTopic} has no bank questions`);
  }
}

function assertExamMaterials(examId) {
  const subjects = EXAMS[examId].subjects.map((s) => s.id);
  for (const subjectId of subjects) {
    const material = MATERIALS.find((m) => m.subjectId === subjectId);
    assert.ok(material, `missing material ${subjectId}`);
    assert.equal(material.topics.length, 4, `expected 4 topics for ${subjectId}`);
    assertMaterialShape(material);
  }
}

test('UTBK materials cover seven subtests with four complete practice-linked topics each', () => {
  assertExamMaterials('UTBK');
});
```

- [ ] **Step 2: Jalankan test untuk memastikan FAIL**

Run: `node --test tests/materials.test.mjs`
Expected: FAIL `missing material utbk-pu`.

- [ ] **Step 3: Tambah 28 topik UTBK di `js/data/materials.js` sebelum entri SMP**

Ikuti fokus topik di spec bagian Part 2 — Data. Semua 4 topik per subtes wajib punya `formula` bila topik berumus, `example`, `strategy`, dan `practiceTopic` yang cocok nama topik bank (mis. `utbk-pu` → `Silogisme`, `Pola bilangan`, `Melemahkan argumen`, `Logika posisi`; `utbk-lbing` → `Main idea`, `Vocabulary in context`, `Inference`, `Tone`; `utbk-pk` → `Aljabar`, `Persamaan kuadrat`, `Geometri`, `Peluang`).

- [ ] **Step 4: Jalankan test**

Run: `node --test tests/materials.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add js/data/materials.js tests/materials.test.mjs
git commit -m "Add UTBK materials for all seven subtests"
```

### Task 13: Tambah materi CPNS (3 subtes, 12 topik)

**Files:**
- Modify: `js/data/materials.js`
- Modify: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `assertExamMaterials` dari Task 12.
- Produces: 3 entri `MATERIALS` CPNS (`cpns-twk`, `cpns-tiu`, `cpns-tkp`) masing-masing 4 topik, disisipkan setelah UTBK dan sebelum SMP.

- [ ] **Step 1: Tambah test CPNS**

```js
test('CPNS materials cover TWK, TIU, and TKP with four complete practice-linked topics each', () => {
  assertExamMaterials('CPNS');
});
```

Run: `node --test tests/materials.test.mjs`
Expected: FAIL `missing material cpns-twk`.

- [ ] **Step 2: Tambah 12 topik CPNS**

Ikuti fokus topik spec: TWK (Pancasila, UUD 1945/lembaga negara, NKRI/Bhinneka/toleransi, sejarah kebangsaan/bela negara); TIU (verbal, numerik, logika/silogisme, soal cerita); TKP (pelayanan publik/empati, integritas/anti-radikalisme, kerja sama/komunikasi, adaptasi/inisiatif/teknologi/prioritas). `practiceTopic` harus nama topik bank yang ada, mis. TWK `Pancasila`, `UUD 1945`, `Bhinneka Tunggal Ika`, `Sejarah kebangsaan`; TIU `Analogi`, `Deret angka`, `Silogisme`, `Perbandingan`; TKP `Pelayanan publik`, `Integritas`, `Kerja sama`, `Adaptasi`.

- [ ] **Step 3: Jalankan test dan commit**

Run: `node --test tests/materials.test.mjs`
Expected: PASS.

```bash
git add js/data/materials.js tests/materials.test.mjs
git commit -m "Add CPNS materials for TWK, TIU, and TKP"
```

### Task 14: Tambah materi TKA SMA (4 mapel, 16 topik)

**Files:**
- Modify: `js/data/materials.js`
- Modify: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `assertExamMaterials` dari Task 12.
- Produces: 4 entri `MATERIALS` TKA (`tka-mat`, `tka-ind`, `tka-ing`, `tka-pen`) masing-masing 4 topik, disisipkan setelah CPNS dan sebelum SMP.

- [ ] **Step 1: Tambah test TKA**

```js
test('TKA materials cover four subjects with four complete practice-linked topics each', () => {
  assertExamMaterials('TKA');
});
```

Run: `node --test tests/materials.test.mjs`
Expected: FAIL `missing material tka-mat`.

- [ ] **Step 2: Tambah 16 topik TKA**

Ikuti fokus topik spec: MAT (aljabar/fungsi, kalkulus dasar, trigonometri/logaritma/barisan, bangun ruang/statistika/peluang); IND (gagasan/makna kata, ejaan/kalimat efektif/konjungsi, struktur teks, majas/sudut pandang); ING (tenses/structure, conditional/passive/question tag/preposition, vocabulary, reading comprehension); PEN (logika/silogisme, pola bilangan, persentase/rata-rata/umur, data/inferensi/urutan). `practiceTopic` mengikuti topik bank yang ada pada mapel tersebut.

- [ ] **Step 3: Jalankan test dan commit**

Run: `node --test tests/materials.test.mjs`
Expected: PASS.

```bash
git add js/data/materials.js tests/materials.test.mjs
git commit -m "Add TKA SMA materials for four subjects"
```

### Task 15: Matriks cakupan 20 mapel, 80 topik, dan sesi latih topik

**Files:**
- Modify: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `MATERIALS`, `EXAM_LIST`, `assertMaterialShape`, `makeTopicSession`.
- Produces: test matriks penuh yang mengunci urutan, jumlah, ID unik, dan sesi latih topik (termasuk TKP weighted).

- [ ] **Step 1: Tambah test matriks penuh**

```js
test('materials cover all 20 subjects in order with 80 unique topics and working topic sessions', () => {
  const expected = EXAM_LIST.flatMap((exam) => exam.subjects.map((subject) => subject.id));
  assert.deepEqual(MATERIALS.map((m) => m.subjectId), expected);
  const ids = new Set();
  let total = 0;
  for (const material of MATERIALS) {
    assert.equal(material.topics.length, 4, material.subjectId);
    assertMaterialShape(material);
    for (const topic of material.topics) {
      assert.ok(!ids.has(topic.id), `duplicate topic id ${topic.id}`);
      ids.add(topic.id);
      total++;
      const session = makeTopicSession(material.subjectId, topic.practiceTopic);
      assert.ok(session, `topic session missing for ${material.subjectId}/${topic.practiceTopic}`);
      assert.ok(session.questionIds.length >= 1, `empty topic session for ${topic.id}`);
    }
  }
  assert.equal(total, 80);
});
```

- [ ] **Step 2: Jalankan semua test materi dan perbaiki bila ada yang gagal**

Run: `node --test tests/materials.test.mjs tests/smp.test.mjs`
Expected: PASS. Bila urutan/jumlah/mapping gagal, perbaiki `js/data/materials.js` sampai lulus.

- [ ] **Step 3: Commit**

```bash
git add tests/materials.test.mjs
git commit -m "Add full materials coverage and topic session tests"
```

### Task 16: Generalisasi view materi, filter ujian, detail topik, dan CSS

**Files:**
- Modify: `js/views/materials.js`
- Modify: `css/pages.css`
- Modify: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `EXAMS`, `EXAM_LIST`, `SUBJECT_BY_ID`, `MATERIALS`, `totalCountBySubject`, `icon`, `esc`, `notFoundPage`.
- Produces: `renderMateri(state, param)` resolution: `''` → semua materi; `EXAMS[param]` → daftar terfilter; subject di `MATERIALS` → detail; lainnya → `notFoundPage()`. Detail merender `strategy` dalam `.materi-strategy`.

- [ ] **Step 1: Tambah test view di `tests/materials.test.mjs`**

Import `renderMateri` dari `../js/views/materials.js` dan `esc` dari `../js/ui.js`. Tambah test:

```js
test('renderMateri supports all-materials, exam filter, subject detail, strategy, and not-found', () => {
  const state = defaultState();
  const all = renderMateri(state, '');
  assert.ok(all.includes('Materi lengkap semua ujian'));
  for (const exam of EXAM_LIST) {
    assert.ok(all.includes(`href="#/materi/${exam.id}"`), `missing exam filter ${exam.id}`);
  }
  for (const material of MATERIALS) {
    assert.ok(all.includes(`href="#/materi/${material.subjectId}"`), `missing detail link ${material.subjectId}`);
  }
  for (const exam of EXAM_LIST) {
    const filtered = renderMateri(state, exam.id);
    for (const subject of exam.subjects) {
      assert.ok(filtered.includes(`href="#/materi/${subject.id}"`), `${exam.id} missing ${subject.id}`);
    }
    for (const other of EXAM_LIST.filter((item) => item.id !== exam.id)) {
      for (const subject of other.subjects) {
        assert.ok(!filtered.includes(`href="#/materi/${subject.id}"`), `${exam.id} leaks ${subject.id}`);
      }
    }
  }
  for (const material of MATERIALS) {
    const subject = SUBJECT_BY_ID[material.subjectId];
    const examId = subject.examId;
    const detail = renderMateri(state, material.subjectId);
    assert.ok(detail.includes(esc(material.title)), `detail title ${material.subjectId}`);
    assert.ok(detail.includes(`data-action="start-package"`));
    assert.ok(detail.includes(`data-package="${material.subjectId}"`));
    assert.ok(detail.includes(`#/tryout/${examId}`), `tryout link ${material.subjectId}`);
    for (const topic of material.topics) {
      assert.ok(detail.includes(esc(topic.title)), `missing topic ${topic.id}`);
      assert.ok(detail.includes('data-action="start-topic"'));
      assert.ok(detail.includes(`data-topic="${esc(topic.practiceTopic)}"`), `missing practice topic ${topic.id}`);
      assert.ok(detail.includes(esc(topic.strategy)), `missing strategy ${topic.id}`);
      assert.ok(detail.includes('materi-strategy'));
    }
  }
  assert.ok(renderMateri(state, 'tidak-ada').includes('Halaman tidak ditemukan'));
});
```

- [ ] **Step 2: Jalankan test untuk memastikan FAIL**

Run: `node --test tests/materials.test.mjs`
Expected: FAIL pada heading/route/filter/strategy.

- [ ] **Step 3: Implementasi `js/views/materials.js`**

- Hapus konstanta `SMP_EXAM`; buat `MATERIAL_BY_SUBJECT = new Map(MATERIALS.map((m) => [m.subjectId, m]))`; hapus dead code `materialTitle` dan import `formatCount` bila tidak dipakai.
- Ikon ujian helper: `UTBK: 'target'`, `CPNS: 'medal'`, `TKA: 'edit'`, `SMP: 'school'` (fallback `bookOpen`).
- `renderMateriList(examId = null)`: header h1 `Materi lengkap semua ujian`; strip filter tautan Semua (`#/materi`) + tiap `EXAM_LIST` (`#/materi/${exam.id}`) dengan penanda aktif; bila `examId` tampilkan hanya mapel ujian itu, selain itu kelompokkan kartu per ujian dengan heading nama ujian; kartu memakai `style="--exam-color:${exam.color}"`, ikon ujian, tag kode mapel, jumlah topik, jumlah soal, tombol buka materi (`#/materi/${subjectId}`) dan latihan (`data-action="start-package"`).
- `renderMateriDetail(material)`: set `style="--exam-color:${exam.color}"` pada wrapper `.container.page` agar hero dan daftar topik mewarisi warna ujian; back link ke `#/materi/${examId}` dan `#/materi`; hero `--exam-color`, eyebrow `KODE · Nama Ujian`, ikon ujian, tombol latih mapel; setiap topik menampilkan points, formula opsional, example, blok strategy:

```js
${topic.strategy ? `<div class="materi-strategy"><span>${icon('target', 15)} Strategi ujian</span><p>${esc(topic.strategy)}</p></div>` : ''}
```

- tombol latih topik tetap `data-action="start-topic"` dengan `data-subject` dan `data-topic`.
- `renderMateri(state, param)`: kosong → `renderMateriList()`; `EXAMS[subjectId]` → `renderMateriList(subjectId)`; ada di `MATERIAL_BY_SUBJECT` → detail; lainnya → `notFoundPage()`.

- [ ] **Step 4: Update CSS `css/pages.css`**

- `.materi-card` tetap default `--exam-color: var(--sky)`, tetapi `.materi-icon`, `.materi-topic-num`, dan aksen memakai `var(--exam-color)` (mis. background `color-mix(in srgb, var(--exam-color) 14%, var(--surface))`, color `color-mix(in srgb, var(--exam-color) 72%, var(--ink))`).
- Gabungkan selector dasar `.materi-formula, .materi-example, .materi-strategy`; beri `.materi-strategy` background tint hijau/oranye lembut dan style `span`/`p` seperti `.materi-example`; pertahankan `overflow-wrap: anywhere`.
- Pastikan grid kartu/filter wrap di mobile.

- [ ] **Step 5: Jalankan test**

Run: `node --test tests/materials.test.mjs tests/smp.test.mjs`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add js/views/materials.js css/pages.css tests/materials.test.mjs
git commit -m "Render materials for all exams with exam filters and strategies"
```

### Task 17: Beranda, meta, dan manifest untuk materi semua ujian

**Files:**
- Modify: `js/views/home.js`
- Modify: `index.html`
- Modify: `manifest.webmanifest`
- Modify: `tests/materials.test.mjs`

**Interfaces:**
- Consumes: `MATERIALS`, `EXAM_LIST`, `renderHome`, `defaultState`.
- Produces: beranda dengan 4 kartu ujian menuju `#/materi/<examId>`; copy tidak lagi menyebut materi khusus SMP.

- [ ] **Step 1: Tambah test beranda dan copy**

Import `renderHome` dari `../js/views/home.js`, `readFile` dari `node:fs/promises`. Tambah:

```js
test('home page teases materials for all four exams and copy no longer says SMP-only', async () => {
  const html = renderHome(defaultState());
  for (const exam of EXAM_LIST) {
    assert.ok(html.includes(`href="#/materi/${exam.id}"`), `home missing material link ${exam.id}`);
  }
  assert.ok(html.includes('Materi lengkap empat ujian'));
  assert.ok(!html.includes('Materi SMP/MTs'));
  assert.ok(!html.includes('materi SMP'));
  const root = new URL('../', import.meta.url);
  const [index, manifest] = await Promise.all([
    readFile(new URL('index.html', root), 'utf8'),
    readFile(new URL('manifest.webmanifest', root), 'utf8'),
  ]);
  for (const text of [index, manifest]) {
    assert.ok(/materi semua ujian/i.test(text), 'missing all-exam material copy');
    assert.ok(!/materi SMP/i.test(text), 'SMP-only material copy remains');
  }
});
```

- [ ] **Step 2: Jalankan test untuk memastikan FAIL**

Run: `node --test tests/materials.test.mjs`
Expected: FAIL pada link `#/materi/UTBK` / copy.

- [ ] **Step 3: Implementasi**

- `js/views/home.js`: ganti `materiTeasers` menjadi map `EXAM_LIST`; hitung topik per ujian dari `MATERIALS.filter(m => SUBJECT_BY_ID[m.subjectId]?.examId === exam.id)`; tiap teaser `<a class="materi-teaser" href="#/materi/${exam.id}">` dengan ikon ujian sesuai Task 16, judul `exam.name`, kecil `N mapel · M topik`; style warna ujian (`style="--exam-color:${exam.color}"` atau inline icon) bila perlu. Update hero copy: ganti `materi SMP` → `materi semua ujian`. Update section: eyebrow `Materi semua ujian`, h2 `Materi lengkap empat ujian`, p `Ringkasan materi UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs beserta strategi dan contoh.`
- `index.html`: meta description `materi SMP` → `materi semua ujian`.
- `manifest.webmanifest`: description `materi SMP` → `materi semua ujian`.

- [ ] **Step 4: Jalankan test**

Run: `node --test tests/materials.test.mjs tests/smp.test.mjs`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add js/views/home.js index.html manifest.webmanifest tests/materials.test.mjs
git commit -m "Tease all-exam materials on home and update copy"
```

### Task 18: Naikkan service worker ke `darfin-tuntas-v10`

**Files:**
- Modify: `sw.js`
- Modify: `tests/smp.test.mjs`

**Interfaces:**
- Consumes: cache v9 di `sw.js`, test versi di `tests/smp.test.mjs`.

- [ ] **Step 1: Update test versi SW lebih dulu**

Di `tests/smp.test.mjs` ganti assertion `'darfin-tuntas-v9'` menjadi `'darfin-tuntas-v10'`.

Run: `node --test tests/smp.test.mjs`
Expected: FAIL karena `sw.js` masih v9.

- [ ] **Step 2: Update `sw.js`**

Ganti `const CACHE = 'darfin-tuntas-v9';` menjadi `const CACHE = 'darfin-tuntas-v10';`. Pastikan ASSETS tetap memuat `./js/data/materials.js`, `./js/views/materials.js`, `./js/views/home.js`, `./css/pages.css`.

- [ ] **Step 3: Jalankan seluruh test**

Run: `npm test`
Expected: `fail 0`.

- [ ] **Step 4: Commit**

```bash
git add sw.js tests/smp.test.mjs
git commit -m "Bump service worker cache to v10"
```

### Task 19: Verifikasi penuh, browser 375px, push, dan live check

**Files:** tidak ada perubahan baru kecuali perbaikan bila verifikasi menemukan cacat.

- [ ] **Step 1: Syntax check file yang diubah**

```bash
for f in js/data/materials.js js/views/materials.js js/views/home.js js/data/utbk.js js/data/cpns.js js/data/tka.js js/data/smp.js js/data/extra.js sw.js tests/curated-correctness.test.mjs tests/materials.test.mjs tests/smp.test.mjs; do node --check "$f" || exit 1; done
```

Expected: exit 0.

- [ ] **Step 2: Jalankan seluruh test**

Run: `npm test`
Expected: `fail 0`, termasuk `tests/generator-correctness.test.mjs`, `tests/curated-correctness.test.mjs`, `tests/materials.test.mjs`.

- [ ] **Step 3: Verifikasi browser lokal**

Start `node server.mjs` (background, port 4173). Dengan Playwright/Chromium yang tersedia di environment (`/home/darfinstar/.agent-browser/browsers/chrome-156.0.8078.47/chrome`, modul `/home/darfinstar/projectDownloader/scrapr/node_modules/playwright`), buka viewport `375x812` dan cek:
- `http://127.0.0.1:4173/#/materi`, `#/materi/UTBK`, `#/materi/CPNS`, `#/materi/TKA`, `#/materi/SMP`, `#/materi/utbk-pm`, `#/materi/cpns-tkp`, `#/materi/tka-ing`, `#/materi/smp-mat`;
- setiap halaman punya `h1`, tidak ada error console/pageerror;
- `document.documentElement.scrollWidth <= window.innerWidth` di semua halaman;
- `#/materi/UTBK` tidak memuat link `#/materi/smp-mat`; detail `#/materi/cpns-tkp` memuat `data-action="start-topic"` dan `data-action="start-package"`;
- beranda memuat 4 tautan `href="#/materi/<EXAM_ID>"`;
- klik satu `[data-action="start-topic"]` di `#/materi/smp-mat` memulai sesi/modal (bukan toast error).
Hentikan server lokal setelah selesai.

Expected: semua cek lulus; bila ada cacat, perbaiki, tambah test bila relevan, commit ulang, ulangi `npm test`.

- [ ] **Step 4: Push ke `main` dan verifikasi live**

```bash
git status --short
git push origin main
for i in $(seq 1 30); do sw=$(curl -s "https://darfin-tuntas.pages.dev/sw.js?x=$RANDOM"); mat=$(curl -s "https://darfin-tuntas.pages.dev/js/data/materials.js?x=$RANDOM"); if printf '%s' "$sw" | grep -q "darfin-tuntas-v10" && printf '%s' "$mat" | grep -q "utbk-pm"; then echo "LIVE after ~$((i*5))s"; break; fi; sleep 5; done
```

Expected: push sukses; loop mencetak `LIVE after ~...s`.

- [ ] **Step 5: Verifikasi live di browser**

Buka `https://darfin-tuntas.pages.dev/#/materi` dengan Playwright viewport 375px: tunggu service worker ready; cek `caches.keys()` memuat `darfin-tuntas-v10` dan jumlah aset cache = 38; buka `#/materi/UTBK` dan `#/materi/cpns-tkp` tanpa error console (0 error); pastikan tidak overflow. Catat hasil di respons akhir.

- [ ] **Step 6: Pastikan working tree bersih**

Run: `git status --short`
Expected: kosong; `git log --oneline -3` menunjukkan commit audit/materi terbaru.
