# Logo Puncak Tuntas — Design

**Tanggal:** 2026-12-18
**Status:** Disetujui

## Intent

Memperbarui logo Darfin Tuntas agar lebih khas, modern, dan tetap terbaca di ukuran kecil (favicon/PWA). Logo lama berupa huruf T di kartu putih dengan centang hijau terasa generik dan belum mencerminkan progres belajar.

## Arah yang dipilih

**C — Puncak Tuntas**: tiga batang vertikal naik (anak tangga progres) di atas squircle ungu, dengan lencana centang hijau di puncak.

Alternatif yang dipertimbangkan: penyempurnaan logo T lama (A), monogram D (B), dan buku terbuka dengan centang (D). C dipilih karena paling unik, mudah dikenali di ukuran kecil, dan terhubung dengan fitur statistik/progres.

## Spesifikasi visual

- Latar: squircle transparan di luar sudut, gradient ungu `#7C3AED` ke `#4C1D95`.
- Tiga batang membulat: lavender `#C4B5FD`, ungu muda `#A78BFA`, putih `#FFFFFF`; makin ke kanan makin tinggi.
- Lencana centang: lingkaran `#10B981`, centang putih, garis tepi ungu gelap.
- Ikon maskable: latar ungu penuh dan konten dalam safe zone tengah agar tidak terpotong.
- Wordmark tetap memakai Baloo 2 dan teks `Darfin Tuntas.` dengan titik oranye.

## Scope

- Ganti SVG logo inline di header (`js/views/parts.js`).
- Generate ulang `assets/icons/favicon-64.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
- Tambah sumber vektor `assets/icons/icon.svg`.
- Naikkan cache service worker ke `darfin-tuntas-v6` agar aset baru langsung dipakai.
- Verifikasi test suite, mode terang/gelap, desktop dan 375px, lalu push ke `main`.

## Non-goals

- Tidak mengubah palet global, tipografi, tata letak, atau fitur aplikasi.
- Tidak mengubah `STORAGE_KEY` maupun format backup.
- Tidak menambah dependency.

## Verifikasi

- `npm test` lulus 38/38.
- `node --check` untuk semua JS dan `sw.js`.
- Browser memuat logo baru di header, favicon/manifest 200, cache `darfin-tuntas-v6` aktif, tanpa error console.
- Header 375px tidak overflow dan wordmark tetap terbaca.
