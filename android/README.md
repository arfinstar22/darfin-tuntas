# APK Android Darfin Tuntas

Pembungkus WebView ringan untuk `https://darfin-tuntas.pages.dev/`. Tanpa Gradle dan tanpa dependency AndroidX.

## Build

```bash
android/build.sh
```

Butuh JDK, Android SDK (build-tools + satu platform), dan `zip`. Output default: `android/DarfinTuntas.apk`.

## Keystore

APK ditandatangani dengan keystore lokal di `~/.config/darfin-tuntas/keystore.jks` (password di `keystore.pass`). Simpan keduanya: update APK harus memakai kunci yang sama. Path dapat diganti lewat `DARFIN_KEYSTORE` dan `DARFIN_KEYSTORE_PASS_FILE`.

## Batas

- Aplikasi memuat situs live; konten terbaru otomatis selama ada internet, dan cache service worker dipakai saat offline setelah sekali dibuka.
- Konten di luar `darfin-tuntas.pages.dev` dibuka di browser.
