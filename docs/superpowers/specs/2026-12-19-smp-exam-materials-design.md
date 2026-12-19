# Materi & Bank Soal SMP — Design

## Intent

Menambah jalur belajar untuk siswa SMP/MTs di Darfin Tuntas: bank soal orisinal, try out, dan ringkasan materi enam mapel. Tujuannya agar siswa SMP bisa belajar mandiri dengan bahasa yang sesuai jenjang, sambil tetap memakai mekanisme aplikasi yang sudah ada (timer, pembahasan, analisis topik, bookmark, offline).

## Why now

Pengguna meminta materi ujian SMP yang "terbaru dan terlengkap". Aplikasi saat ini hanya punya UTBK, CPNS SKD, dan TKA SMA. Opsi yang dipilih pengguna: **6 mapel + halaman ringkasan materi**.

## Facts grounding the content

- TKA SMP 2026 (Kemendikdasmen): mapel Matematika dan Bahasa Indonesia; 30 soal/75 menit per mapel; Matematika mencakup bilangan, aljabar, geometri & pengukuran, data & peluang; Bahasa Indonesia fokus keterampilan membaca teks informasi dan fiksi.
- ANBK/AKM SMP kelas 8: literasi membaca dan numerasi.
- Ujian Sekolah SMP (Kurikulum Merdeka/K13): mapel inti termasuk Matematika, Bahasa Indonesia, Bahasa Inggris, IPA, IPS, Pendidikan Pancasila.
- Naskah resmi TKA/ANBK tidak dipublikasikan. Semua soal adalah **latihan orisinal** yang selaras kisi-kisi, bukan naskah resmi, bocoran, atau arsip soal.

## Scope

### In

1. Exam `SMP` di config dengan 6 mapel:
   - `smp-mat` — Matematika (20 menit)
   - `smp-ind` — Bahasa Indonesia (20 menit)
   - `smp-ing` — Bahasa Inggris (16 menit)
   - `smp-ipa` — IPA (16 menit)
   - `smp-ips` — IPS (16 menit)
   - `smp-ppkn` — Pendidikan Pancasila (12 menit)
   - Total durasi simulasi: 100 menit. Warna biru `#0369A1`, skor persentase.
2. Bank soal SMP:
   - 180 soal inti kurasi orisinal (`js/data/smp.js`), 30 per mapel, 5 opsi, kunci, pembahasan, topik, kesulitan.
   - 7 template generator (`js/data/generators/smp.js`), masing-masing 6.000 variasi:
     - Matematika: bilangan, aljabar, geometri, data
     - IPA: gerak & gaya, massa jenis & pengukuran
     - IPS: skala & peta
   - Total katalog menjadi 162.599 soal (dihitung dari data, bukan hardcode UI).
3. Try out SMP: 1 simulasi lengkap 72 soal (12 per mapel, 100 menit) + 6 paket latihan mapel berisi 15 soal.
4. Target harian campuran memasukkan 2 soal SMP (total tetap 10: 4 UTBK, 2 CPNS, 2 TKA, 2 SMP).
5. Halaman **Materi SMP** (`#/materi` dan `#/materi/<mapel>`):
   - 6 kartu mapel, ringkasan, daftar topik.
   - Detail mapel: 4 topik per mapel (24 topik), tiap topik berisi inti materi, poin kunci, rumus/patokan bila relevan, contoh singkat, dan tombol latih topik.
   - Tombol latih topik memakai `start-topic`; topik materi dipetakan ke nama topik bank soal yang benar-benar ada.
   - Tombol latih mapel memakai `start-package` paket mapel SMP.
   - Navigasi: tambah item "Materi" di nav desktop dan bottom nav mobile (6 kolom); bottom nav tetap memuat Pengaturan.
   - Beranda: tambah bagian ringkas "Materi SMP" dengan tautan langsung ke tiap mapel.
6. Copy/meta/branding: perbarui teks yang menyebut "tiga ujian" / "UTBK, CPNS, TKA" menjadi empat ujian + SMP di `index.html`, manifest, footer, beranda, try out, pengaturan. Cache SW naik ke `darfin-tuntas-v8` dengan aset baru.
7. Test: perbarui ekspektasi total di test lama; tambah `tests/smp.test.mjs` untuk struktur, materi, generator, paket, dan sesi.

### Out

- Tidak ada backend, akun, atau dependency baru.
- Tidak menyalin naskah soal resmi berhak cipta.
- Tidak menambah format soal baru (PG kompleks, isian, menjodohkan); semua soal tetap pilihan ganda 5 opsi agar cocok dengan mesin kuis yang ada.
- Tidak mengubah `STORAGE_KEY` (`tuntas:v1`) atau format backup.
- Tidak menyertakan video/aset besar ke repo.

## Approaches considered

- **A. Satu exam baru `SMP` dengan 6 mapel + halaman materi (dipilih).** Konsisten dengan arsitektur `EXAMS`, semua fitur yang ada (bank, try out, hasil, statistik, bookmark, offline) otomatis bekerja. Butuh penambahan view materi dan navigasi.
- **B. Exam terpisah per mapel atau per jenis ujian (TKA/ANBK/US).** Lebih granular tapi menggandakan kartu ujian, memperumit filter, dan tidak sesuai pola tiga ujian yang ada. Ditolak.
- **C. Hanya paket TKA SMP (Matematika & B. Indonesia).** Paling dekat dengan kisi-kisi resmi 2026 tapi tidak memenuhi permintaan "6 mapel + materi". Ditolak.

## Decisions

- Exam id `SMP`; label `SMP/MTs`; short `SMP`.
- Skor memakai persentase (`scoring: 'persen'`), bukan skor resmi.
- Soal inti kurasi tidak memakai `source` (konsisten dengan soal inti UTBK/TKA). Sebelumnya `extra.js` tetap `source: 'kurasi'` agar test lama tidak berubah.
- Materi berada di file data terpisah `js/data/materials.js`, bukan di dalam view.
- Halaman materi tidak memerlukan login/progress baru; progres tetap dari latihan soal yang sudah tercatat di statistik.
- Materi ditulis dalam Bahasa Indonesia yang ringkas dan sesuai usia SMP, dengan istilah teknis secukupnya.

## Data shapes

Soal SMP mengikuti bentuk soal yang ada:
`{ id, exam: 'SMP', subject, topic, difficulty, stem, options[5], answer, explanation, passage? }`

Materi:
`{ subjectId, title, summary, topics: [{ id, title, summary, points[], formula?, example?, practiceTopic }] }`

## Acceptance criteria

1. `npm test` lulus, termasuk test baru SMP.
2. `EXAMS.SMP` punya 6 mapel; setiap mapel ≥30 soal inti; tidak ada id duplikat; semua kunci/pembahasan valid.
3. `TOTAL_QUESTIONS = 162.599`; `totalCountByExam().SMP = 42.000 + 180 = 42.180` (cek di test).
4. `packagesForExam('SMP')`: 1 paket lengkap 72 soal (12 per mapel) + 6 paket mapel 15 soal; deterministik.
5. Semua topik materi memiliki `practiceTopic` yang mengembalikan minimal 1 soal dari `pickCatalogQuestions`.
6. UI: Beranda, Try Out, Bank Soal menampilkan SMP; halaman `#/materi` dan 6 detail mapel bisa dibuka, tombol latih berfungsi, tidak ada overflow/overlap di lebar 375px, tanpa error console.
7. Offline: service worker cache baru memuat semua modul baru; aset mengembalikan 200 setelah deploy.
8. `git push` ke `main` sukses dan perubahan live di Cloudflare Pages (repo GitHub terhubung ke Cloudflare Pages; push ke `main` memicu auto-deploy. `wrangler.jsonc` adalah sisa konfigurasi Worker yang sudah dihapus dan tidak dipakai untuk deploy).
