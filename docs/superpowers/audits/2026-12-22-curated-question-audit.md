# Audit Bank Soal Kurasi — 2026-12-22

## Ruang lingkup
599 soal kurasi non-generator: UTBK 184, CPNS 95, TKA SMA 140, SMP/MTs 180.
Generator 27 template × 6.000 seed tetap diverifikasi oleh `tests/generator-correctness.test.mjs`.

## Metode
Invariant struktural + oracle hitung/logika independen di `tests/curated-correctness.test.mjs`; review manual seluruh soal verbal/reading/TWK/TKP/konsep; test regresi untuk setiap soal yang diperbaiki.

## Ringkasan
599 dari 599 soal berstatus `sesuai`. Tidak ditemukan cacat objektif pada kunci, opsi, atau pembahasan, sehingga file data soal tidak diubah. Sebanyak 101 soal hitung/logika diverifikasi oracle independen; sisanya direview manual. Duplikat dan set opsi yang beririsan dicatat di bagian Observasi duplikat; kunci semuanya tetap benar.

## Status per soal

### js/data/utbk.js (84 soal)

| ID | Status | Catatan |
|---|---|---|
| utbk-pu-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-03 | sesuai | Oracle independen cocok |
| utbk-pu-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-07 | sesuai | Oracle independen cocok |
| utbk-pu-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pu-11 | sesuai | Oracle independen cocok |
| utbk-pu-12 | sesuai | Oracle independen cocok |
| utbk-ppu-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-ppu-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pbm-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pk-01 | sesuai | Oracle independen cocok |
| utbk-pk-02 | sesuai | Oracle independen cocok |
| utbk-pk-03 | sesuai | Oracle independen cocok |
| utbk-pk-04 | sesuai | Oracle independen cocok |
| utbk-pk-05 | sesuai | Oracle independen cocok |
| utbk-pk-06 | sesuai | Oracle independen cocok |
| utbk-pk-07 | sesuai | Oracle independen cocok |
| utbk-pk-08 | sesuai | Oracle independen cocok |
| utbk-pk-09 | sesuai | Oracle independen cocok |
| utbk-pk-10 | sesuai | Oracle independen cocok |
| utbk-pk-11 | sesuai | Oracle independen cocok |
| utbk-pk-12 | sesuai | Oracle independen cocok |
| utbk-lbi-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbi-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-lbing-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| utbk-pm-01 | sesuai | Oracle independen cocok |
| utbk-pm-02 | sesuai | Oracle independen cocok |
| utbk-pm-03 | sesuai | Oracle independen cocok |
| utbk-pm-04 | sesuai | Oracle independen cocok |
| utbk-pm-05 | sesuai | Oracle independen cocok |
| utbk-pm-06 | sesuai | Oracle independen cocok |
| utbk-pm-07 | sesuai | Oracle independen cocok |
| utbk-pm-08 | sesuai | Oracle independen cocok |
| utbk-pm-09 | sesuai | Oracle independen cocok |
| utbk-pm-10 | sesuai | Oracle independen cocok |
| utbk-pm-11 | sesuai | Oracle independen cocok |
| utbk-pm-12 | sesuai | Oracle independen cocok |

### js/data/cpns.js (45 soal)

| ID | Status | Catatan |
|---|---|---|
| cpns-twk-01 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-02 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-03 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-04 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-05 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-06 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-07 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-08 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-09 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-10 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-11 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-12 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-13 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-14 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-twk-15 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| cpns-tiu-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| cpns-tiu-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| cpns-tiu-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| cpns-tiu-04 | sesuai | Oracle independen cocok |
| cpns-tiu-05 | sesuai | Oracle independen cocok |
| cpns-tiu-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| cpns-tiu-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| cpns-tiu-08 | sesuai | Oracle independen cocok |
| cpns-tiu-09 | sesuai | Oracle independen cocok |
| cpns-tiu-10 | sesuai | Oracle independen cocok |
| cpns-tiu-11 | sesuai | Oracle independen cocok |
| cpns-tiu-12 | sesuai | Oracle independen cocok |
| cpns-tiu-13 | sesuai | Oracle independen cocok |
| cpns-tiu-14 | sesuai | Oracle independen cocok |
| cpns-tiu-15 | sesuai | Oracle independen cocok |
| cpns-tkp-01 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-02 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-03 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-04 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-05 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-06 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-07 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-08 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-09 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-10 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-11 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-12 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-13 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-14 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| cpns-tkp-15 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |

### js/data/tka.js (40 soal)

| ID | Status | Catatan |
|---|---|---|
| tka-mat-01 | sesuai | Oracle independen cocok |
| tka-mat-02 | sesuai | Oracle independen cocok |
| tka-mat-03 | sesuai | Oracle independen cocok |
| tka-mat-04 | sesuai | Oracle independen cocok |
| tka-mat-05 | sesuai | Oracle independen cocok |
| tka-mat-06 | sesuai | Oracle independen cocok |
| tka-mat-07 | sesuai | Oracle independen cocok |
| tka-mat-08 | sesuai | Oracle independen cocok |
| tka-mat-09 | sesuai | Oracle independen cocok |
| tka-mat-10 | sesuai | Oracle independen cocok |
| tka-ind-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ind-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-ing-01 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-02 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-03 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-04 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-05 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-06 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-07 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-08 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-09 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-ing-10 | sesuai | Review manual: grammar, kunci, dan pembahasan sesuai |
| tka-pen-01 | sesuai | Oracle independen cocok |
| tka-pen-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-pen-03 | sesuai | Oracle independen cocok |
| tka-pen-04 | sesuai | Oracle independen cocok |
| tka-pen-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| tka-pen-06 | sesuai | Oracle independen cocok |
| tka-pen-07 | sesuai | Oracle independen cocok |
| tka-pen-08 | sesuai | Oracle independen cocok |
| tka-pen-09 | sesuai | Oracle independen cocok |
| tka-pen-10 | sesuai | Oracle independen cocok |

### js/data/smp.js (180 soal)

| ID | Status | Catatan |
|---|---|---|
| smp-mat-01 | sesuai | Oracle independen cocok |
| smp-mat-02 | sesuai | Oracle independen cocok |
| smp-mat-03 | sesuai | Oracle independen cocok |
| smp-mat-04 | sesuai | Oracle independen cocok |
| smp-mat-05 | sesuai | Oracle independen cocok |
| smp-mat-06 | sesuai | Oracle independen cocok |
| smp-mat-07 | sesuai | Oracle independen cocok |
| smp-mat-08 | sesuai | Oracle independen cocok |
| smp-mat-09 | sesuai | Oracle independen cocok |
| smp-mat-10 | sesuai | Oracle independen cocok |
| smp-mat-11 | sesuai | Oracle independen cocok |
| smp-mat-12 | sesuai | Oracle independen cocok |
| smp-mat-13 | sesuai | Oracle independen cocok |
| smp-mat-14 | sesuai | Oracle independen cocok |
| smp-mat-15 | sesuai | Oracle independen cocok |
| smp-mat-16 | sesuai | Oracle independen cocok |
| smp-mat-17 | sesuai | Oracle independen cocok |
| smp-mat-18 | sesuai | Oracle independen cocok |
| smp-mat-19 | sesuai | Oracle independen cocok |
| smp-mat-20 | sesuai | Oracle independen cocok |
| smp-mat-21 | sesuai | Oracle independen cocok |
| smp-mat-22 | sesuai | Oracle independen cocok |
| smp-mat-23 | sesuai | Oracle independen cocok |
| smp-mat-24 | sesuai | Oracle independen cocok |
| smp-mat-25 | sesuai | Oracle independen cocok |
| smp-mat-26 | sesuai | Oracle independen cocok |
| smp-mat-27 | sesuai | Oracle independen cocok |
| smp-mat-28 | sesuai | Oracle independen cocok |
| smp-mat-29 | sesuai | Oracle independen cocok |
| smp-mat-30 | sesuai | Oracle independen cocok |
| smp-ind-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-13 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-14 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-15 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-16 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-17 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-18 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-19 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-20 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-21 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-22 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-23 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-24 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-25 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-26 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-27 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-28 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-29 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ind-30 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-13 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-14 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-15 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-16 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-17 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-18 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-19 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-20 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-21 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-22 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-23 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-24 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-25 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-26 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-27 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-28 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-29 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ing-30 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ipa-01 | sesuai | Oracle independen cocok |
| smp-ipa-02 | sesuai | Oracle independen cocok |
| smp-ipa-03 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-04 | sesuai | Oracle independen cocok |
| smp-ipa-05 | sesuai | Oracle independen cocok |
| smp-ipa-06 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-07 | sesuai | Oracle independen cocok |
| smp-ipa-08 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-09 | sesuai | Oracle independen cocok |
| smp-ipa-10 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-11 | sesuai | Oracle independen cocok |
| smp-ipa-12 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-13 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-14 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-15 | sesuai | Oracle independen cocok |
| smp-ipa-16 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-17 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-18 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-19 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-20 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-21 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-22 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-23 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-24 | sesuai | Oracle independen cocok |
| smp-ipa-25 | sesuai | Oracle independen cocok |
| smp-ipa-26 | sesuai | Oracle independen cocok |
| smp-ipa-27 | sesuai | Oracle independen cocok |
| smp-ipa-28 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-29 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ipa-30 | sesuai | Review manual: konsep, kunci, dan pembahasan sesuai |
| smp-ips-01 | sesuai | Oracle independen cocok |
| smp-ips-02 | sesuai | Oracle independen cocok |
| smp-ips-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-08 | sesuai | Oracle independen cocok |
| smp-ips-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-13 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-14 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-15 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-16 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-17 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-18 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-19 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-20 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-21 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-22 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-23 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-24 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-25 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-26 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-27 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-28 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-29 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ips-30 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-01 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-02 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-03 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-04 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-05 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-06 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-07 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-08 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-09 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-10 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-11 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-12 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-13 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-14 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-15 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-16 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-17 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-18 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-19 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-20 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-21 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-22 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-23 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-24 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-25 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-26 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-27 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-28 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-29 | sesuai | Review manual: kunci dan pembahasan sesuai |
| smp-ppkn-30 | sesuai | Review manual: kunci dan pembahasan sesuai |

### js/data/extra.js (250 soal)

| ID | Status | Catatan |
|---|---|---|
| extra-twk-01 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-02 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-03 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-04 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-05 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-06 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-07 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-08 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-09 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-10 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-11 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-12 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-13 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-14 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-15 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-16 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-17 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-18 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-19 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-20 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-21 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-22 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-23 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-24 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-25 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-26 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-27 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-28 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-29 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-30 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-31 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-32 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-33 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-34 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-twk-35 | sesuai | Review manual: fakta, kunci, dan pembahasan sesuai |
| extra-tkp-01 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-02 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-03 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-04 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-05 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-06 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-07 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-08 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-09 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-10 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-11 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-12 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-13 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-14 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkp-15 | sesuai | Review manual: skor berbobot dan pembahasan sesuai |
| extra-tkaing-001 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-002 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-003 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-004 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-005 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-006 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-007 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-008 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-009 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-010 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-011 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-012 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-013 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-014 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-015 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-016 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-017 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-018 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-019 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-020 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-021 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-022 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-023 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-024 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-025 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-026 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-027 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-028 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-029 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-030 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-031 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-032 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-033 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-034 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-035 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-036 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-037 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-038 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-039 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-040 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-041 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-042 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-043 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-044 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-045 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-046 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-047 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-048 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-049 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-050 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-051 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-052 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-053 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-054 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-055 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-056 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-057 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-058 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-059 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-060 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-061 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-062 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-063 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-064 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-065 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-066 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-067 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-068 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-069 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-070 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-071 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-072 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-073 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-074 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-075 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-076 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-077 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-078 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-079 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-080 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-081 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-082 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-083 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-084 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-085 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-086 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-087 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-088 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-089 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-090 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-091 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-092 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-093 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-094 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-095 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-096 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-097 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-098 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-099 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-tkaing-100 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-001 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-002 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-003 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-004 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-005 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-006 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-007 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-008 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-009 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-010 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-011 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-012 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-013 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-014 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-015 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-016 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-017 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-018 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-019 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-020 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-021 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-022 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-023 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-024 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-025 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-026 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-027 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-028 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-029 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-030 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-031 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-032 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-033 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-034 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-035 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-036 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-037 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-038 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-039 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-040 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-041 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-042 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-043 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-044 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-045 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-046 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-047 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-048 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-049 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-050 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-051 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-052 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-053 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-054 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-055 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-056 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-057 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-058 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-059 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-060 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-061 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-062 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-063 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-064 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-065 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-066 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-067 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-068 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-069 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-070 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-071 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-072 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-073 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-074 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-075 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-076 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-077 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-078 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-079 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-080 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-081 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-082 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-083 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-084 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-085 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-086 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-087 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-088 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-089 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-090 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-091 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-092 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-093 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-094 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-095 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-096 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-097 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-098 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-099 | sesuai | Review manual: padanan kosakata dan kunci sesuai |
| extra-lbing-100 | sesuai | Review manual: padanan kosakata dan kunci sesuai |

## Observasi duplikat

- `utbk-ppu-10` dan `tka-ind-02` memakai lima kalimat opsi yang sama, tetapi menanyakan majas berbeda (metafora vs personifikasi); kunci keduanya benar.
- `utbk-pk-12` dan `cpns-tiu-14` berbagi set opsi {5, 10, 15, 20, 25} dengan stem berbeda; kunci keduanya benar.
- `utbk-pm-01` dan `smp-mat-11` berbagi set opsi {5, 6, 7, 8, 9} dengan stem berbeda; kunci keduanya benar.
- `cpns-twk-10` dan `extra-twk-19` memiliki stem identik tentang Rengasdengklok dengan set opsi berbeda; kunci keduanya benar.
- `cpns-twk-11` dan `extra-twk-07` memiliki stem identik tentang sidang PPKI 18 Agustus 1945 dengan set opsi berbeda; kunci keduanya benar.
- `tka-pen-04` dan `smp-mat-25` memiliki stem identik tentang rata-rata data 6–10; set opsi berbeda dan kunci keduanya benar (8).
- `extra-lbing-100` dan `extra-tkaing-058` memiliki stem identik ("Which English word means \"meningkatkan\"?"), tetapi set opsi berbeda dan kunci masing-masing benar (`enhance` vs `improve`).
- `tka-ing-01` dan `smp-ing-09` memiliki stem dan lima opsi yang nyaris identik (simple present "She ... to school every day."); keduanya benar dan berasal dari ujian berbeda (TKA vs SMP).
- `smp-ppkn-04` dan `extra-twk-01` berbagi lima opsi nama sila Pancasila dengan stem berbeda; kunci keduanya benar.
- `smp-ppkn-05` dan `smp-ppkn-06` berbagi lima opsi bilangan sila (pertama–kelima) dengan stem berbeda; kunci keduanya benar.
- Stem generik seperti "Gagasan utama paragraf tersebut adalah ...", "Kalimat yang paling efektif adalah ...", "Kalimat yang mengandung majas ... adalah ...", dan "What is the main idea of the passage?" muncul di beberapa soal dengan passage/opsi berbeda; bukan duplikat isi.
