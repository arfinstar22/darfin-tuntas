# Bank Soal Besar + Generator Prosedural

**Tanggal:** 2026-12-18
**Status:** Disetujui (opsi Hybrid)
**Cakupan:** Tuntas (`/home/darfinstar/projectUTBK`)

## Tujuan

Memperbesar bank soal Tuntas dari 169 soal menjadi lebih dari 120.000 soal latihan orisinal yang tetap ringan, offline, dan gratis. Try out menyesuaikan: simulasi SKD CPNS memakai komposisi resmi 110 soal, paket latihan subtes mengambil soal dari bank inti dan variasi generator.

## Batas Konten

- Tidak menyalin, mereproduksi, atau mengklaim soal resmi UTBK/CPNS/TKA tahun sebelumnya. Tidak ada klaim bocoran.
- Semua soal adalah soal latihan orisinal yang selaras kisi-kisi. Variasi generator dibuat dari blueprint/template yang dikurasi.
- Skor CPNS tetap simulasi proporsional, bukan skor CAT resmi.
- Salinan UI menjelaskan komposisi bank: soal inti + variasi generator.

## Model Katalog

Katalog terdiri dari dua lapis:

1. **Bank inti (`QUESTIONS`, materialisasi saat modul dimuat)**
   - 169 soal statis awal.
   - ±250 soal statis tambahan dari `js/data/extra.js`: 35 TWK, 15 TKP, dan 200 soal kosakata Inggris (100 untuk TKA Inggris, 100 untuk UTBK LBIng).
   - 1.500 soal inti generator: seed `1..75` dari 20 template (20 × 75).
   - Total bank inti: ±1.919 soal. Semua bisa dicari penuh (full-text) dan tampil di Bank Soal.
2. **Variasi generator lazy (`seed 76..6000` per template)**
   - 20 template × 6.000 varian = 120.000 varian.
   - 1.500 sudah masuk bank inti; 118.500 sisanya dibangun on-demand dari ID deterministik.
   - Total katalog: ±120.419 soal.

### ID dan Resolusi

- ID statis: format lama + `extra-*`.
- ID generator: `gen-<templateId>-<seed>`.
- `buildGeneratedQuestion(templateId, seed)` deterministik: input sama menghasilkan objek soal sama.
- `QUESTION_BY_ID` menjadi `Proxy`: ID statis/int generator mengembalikan objek dari peta inti; ID generator lazy di-parse dan dibangun on-demand.
- Cache lookup dibatasi (mis. 1.000 entri) agar memori tetap kecil.
- ID yang tersimpan di bookmark, riwayat, dan sesi aktif harus tetap resolve setelah reload.

## Template Generator (20 × 6.000)

Semua template menghasilkan soal pilihan ganda 5 opsi dengan `stem`, `options`, `answer` (atau `scores` untuk TKP), `explanation`, `difficulty`, `subject`, `topic`, dan `source: 'generator'`.

| Template | Subtes | Topik | Kesulitan | Tipe |
|---|---|---|---|---|
| `utbk-pk-persen` | UTBK PK | Aritmetika sosial | mudah | numerik |
| `utbk-pk-aljabar` | UTBK PK | Aljabar | sedang | numerik |
| `utbk-pk-barisan` | UTBK PK | Barisan & deret | sedang | numerik |
| `utbk-pk-peluang` | UTBK PK | Peluang | sulit | numerik |
| `utbk-pu-deret` | UTBK PU | Pola bilangan | mudah | numerik |
| `utbk-pu-logika` | UTBK PU | Logika urutan | sedang | logika |
| `utbk-pm-perbandingan` | UTBK PM | Perbandingan | mudah | numerik |
| `utbk-pm-kecepatan` | UTBK PM | Kecepatan | sedang | numerik |
| `utbk-pm-geometri` | UTBK PM | Geometri | sedang | numerik |
| `cpns-tiu-numerik` | CPNS TIU | Operasi bilangan | mudah | numerik |
| `cpns-tiu-deret` | CPNS TIU | Deret angka | sedang | numerik |
| `cpns-tiu-perbandingan` | CPNS TIU | Perbandingan | sedang | numerik |
| `cpns-tiu-logika` | CPNS TIU | Penalaran logis | sulit | logika |
| `cpns-tkp-pelayanan` | CPNS TKP | Pelayanan publik | sedang | TKP berbobot |
| `cpns-tkp-integritas` | CPNS TKP | Integritas | sedang | TKP berbobot |
| `tka-mat-aljabar` | TKA MAT | Fungsi & persamaan | mudah | numerik |
| `tka-mat-barisan` | TKA MAT | Barisan & deret | sedang | numerik |
| `tka-mat-peluang` | TKA MAT | Peluang | sedang | numerik |
| `tka-mat-geometri` | TKA MAT | Bangun ruang | sedang | numerik |
| `tka-pen-logika` | TKA PEN | Logika urutan | mudah | logika |

Aturan kualitas:

- Opsi selalu unik; jawaban benar tepat satu untuk soal objektif.
- Soal TKP punya `scores` permutasi `1..5` dan tanpa `answer`.
- Seed harus menghasilkan stem unik dalam satu template; parameter seed masuk secara alami ke nilai/konteks soal.
- Pembahasan memuat langkah/kunci yang sesuai dengan jawaban.
- Gunakan RNG deterministik (bukan `Math.random`) untuk parameter dan pengacakan opsi.

## Pencarian dan Bank Soal

- `bankPage(filters)` menggabungkan hasil bank inti (filter penuh: ujian, subtes, kesulitan, kata kunci) dan variasi lazy (filter ujian/subtes/kesulitan; kata kunci mencocokkan topik/keyword template).
- Hasil diinterleaving: inti, lazy, inti, lazy, dst., sehingga halaman awal menampilkan campuran keduanya.
- `limit` tetap 12 dan tombol "Muat lagi" menambah 12 tanpa duplikasi atau lompatan.
- Chip ujian dan judul halaman memakai total katalog. Kartu/preview variasi generator menampilkan penanda sumber.
- Bookmark dan riwayat memakai lookup proxy, bukan iterasi `QUESTIONS`, agar ID generator lazy tetap tampil.

## Try Out dan Sesi

- **CPNS simulasi lengkap:** 110 soal (TWK 30, TIU 35, TKP 45), 100 menit, skor proporsional tetap ke maksimum 150/175/225 dan ambang batas 65/80/166/311.
- **UTBK simulasi lengkap:** 84 soal (12 per subtes), durasi total konfigurasi (106 menit).
- **TKA simulasi lengkap:** 40 soal (10 per mapel), durasi total konfigurasi (52 menit).
- **Paket latihan subtes:** hingga 15 soal per subtes/mapel (atau semua yang tersedia jika bank inti kurang), durasi minimal durasi subtes; campuran bank inti + generator jika tersedia.
- **Target harian:** 10 soal campuran UTBK/CPNS/TKA dari bank inti + generator.
- **Latihan topik:** maksimal 20 soal; semua soal inti yang cocok + isi variasi generator topik terkait.
- Pemilihan soal paket harus deterministik per ID paket (seed string), tidak memakai `Math.random`; `sessionQuestions` harus mengembalikan objek untuk semua ID termasuk generator lazy.
- Topik yang dipakai variasi generator memakai label `topic` yang sama dengan tabel template agar analisis topik dan latihan topik bekerja.

## UI dan Salinan

- Format angka memakai `toLocaleString('id-ID')` (mis. `120.419`).
- Beranda, Bank Soal, Try Out, Statistik, dan Pengaturan menampilkan total katalog terbaru.
- Salinan menjelaskan bank inti + variasi generator dan tetap memuat disclaimer bukan soal resmi/bocoran.
- Tidak perlu halaman baru; perubahan terkonsentrasi di view yang ada.
- Mobile 375px tanpa overflow horizontal; navigasi kuis 110 soal tetap rapi.

## Offline dan Cache

- Service worker menambahkan modul data baru dan menaikkan versi cache ke `tuntas-v4`.
- Tidak ada fetch data eksternal; generator berjalan lokal di browser.

## Verifikasi

- `npm test` lulus; test baru mencakup generator (struktur, determinisme, ID, TKP, jumlah katalog), lookup lazy, pagination bank, pemilihan paket/sesi, dan skor CPNS 110 soal.
- `node --check` untuk semua modul JS, `sw.js`, dan `server.mjs`.
- Smoke test browser: beranda, bank (filter/cari/muat lagi/preview/bookmark variasi generator), try out CPNS 110 soal, hasil dan pembahasan, statistik, mobile 375px, console bersih.
- Cek jumlah katalog dan keunikan stem seluruh 120.000 varian generator dengan skrip Node sekali jalan.

## Non-Goals

- Tidak ada backend, akun, atau database.
- Tidak ada impor bank soal eksternal/berhak cipta.
- Tidak mengubah rumus penskoran CPNS atau ambang batas.
- Tidak menambah framework/dependency baru.
