# APK Android Darfin Tuntas

Shell WebView ringan untuk `https://darfin-tuntas.pages.dev/`. Tanpa Gradle dan tanpa dependency AndroidX. Konten tetap berasal dari situs resmi, jadi setiap deploy web otomatis terlihat di aplikasi.

## Fitur native

- Splash bermerek dan progress bar saat halaman dimuat.
- Layar error dengan tombol coba lagi, plus layar kompatibilitas bila WebView terlalu lama.
- Impor file JSON lewat file chooser Android dan ekspor backup lewat dialog simpan dokumen.
- Tautan luar dibuka di browser; tombol back mengikuti riwayat lalu tekan dua kali untuk keluar.
- Status bar dan navigation bar mengikuti warna aplikasi.

## Build

```bash
android/build.sh
```

Butuh JDK, Android SDK (build-tools + satu platform), dan `zip`. Output default: `android/DarfinTuntas.apk`.

## Keystore

APK ditandatangani dengan keystore lokal di `~/.config/darfin-tuntas/keystore.jks` (password di `keystore.pass`). Simpan keduanya: update APK harus memakai kunci yang sama. Path dapat diganti lewat `DARFIN_KEYSTORE` dan `DARFIN_KEYSTORE_PASS_FILE`.

## Batas

- Butuh Android System WebView modern (Chrome/WebView 105+). Perangkat lama menampilkan layar pembaruan.
- Konten memerlukan internet pada pembukaan pertama; setelah itu cache service worker membantu saat offline.
- Konten di luar `darfin-tuntas.pages.dev` dibuka di browser.
