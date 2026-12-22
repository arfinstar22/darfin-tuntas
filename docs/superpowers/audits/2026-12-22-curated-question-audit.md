# Audit Bank Soal Kurasi — 2026-12-22

## Ruang lingkup
599 soal kurasi non-generator: UTBK 184, CPNS 95, TKA SMA 140, SMP/MTs 180.
Generator 27 template × 6.000 seed tetap diverifikasi oleh `tests/generator-correctness.test.mjs`.

## Metode
Invariant struktural + oracle hitung/logika independen di `tests/curated-correctness.test.mjs`; review manual seluruh soal verbal/reading/TWK/TKP/konsep; test regresi untuk setiap soal yang diperbaiki.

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
| tka-ing-01 | belum | - |
| tka-ing-02 | belum | - |
| tka-ing-03 | belum | - |
| tka-ing-04 | belum | - |
| tka-ing-05 | belum | - |
| tka-ing-06 | belum | - |
| tka-ing-07 | belum | - |
| tka-ing-08 | belum | - |
| tka-ing-09 | belum | - |
| tka-ing-10 | belum | - |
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
| smp-mat-01 | belum | - |
| smp-mat-02 | belum | - |
| smp-mat-03 | belum | - |
| smp-mat-04 | belum | - |
| smp-mat-05 | belum | - |
| smp-mat-06 | belum | - |
| smp-mat-07 | belum | - |
| smp-mat-08 | belum | - |
| smp-mat-09 | belum | - |
| smp-mat-10 | belum | - |
| smp-mat-11 | belum | - |
| smp-mat-12 | belum | - |
| smp-mat-13 | belum | - |
| smp-mat-14 | belum | - |
| smp-mat-15 | belum | - |
| smp-mat-16 | belum | - |
| smp-mat-17 | belum | - |
| smp-mat-18 | belum | - |
| smp-mat-19 | belum | - |
| smp-mat-20 | belum | - |
| smp-mat-21 | belum | - |
| smp-mat-22 | belum | - |
| smp-mat-23 | belum | - |
| smp-mat-24 | belum | - |
| smp-mat-25 | belum | - |
| smp-mat-26 | belum | - |
| smp-mat-27 | belum | - |
| smp-mat-28 | belum | - |
| smp-mat-29 | belum | - |
| smp-mat-30 | belum | - |
| smp-ind-01 | belum | - |
| smp-ind-02 | belum | - |
| smp-ind-03 | belum | - |
| smp-ind-04 | belum | - |
| smp-ind-05 | belum | - |
| smp-ind-06 | belum | - |
| smp-ind-07 | belum | - |
| smp-ind-08 | belum | - |
| smp-ind-09 | belum | - |
| smp-ind-10 | belum | - |
| smp-ind-11 | belum | - |
| smp-ind-12 | belum | - |
| smp-ind-13 | belum | - |
| smp-ind-14 | belum | - |
| smp-ind-15 | belum | - |
| smp-ind-16 | belum | - |
| smp-ind-17 | belum | - |
| smp-ind-18 | belum | - |
| smp-ind-19 | belum | - |
| smp-ind-20 | belum | - |
| smp-ind-21 | belum | - |
| smp-ind-22 | belum | - |
| smp-ind-23 | belum | - |
| smp-ind-24 | belum | - |
| smp-ind-25 | belum | - |
| smp-ind-26 | belum | - |
| smp-ind-27 | belum | - |
| smp-ind-28 | belum | - |
| smp-ind-29 | belum | - |
| smp-ind-30 | belum | - |
| smp-ing-01 | belum | - |
| smp-ing-02 | belum | - |
| smp-ing-03 | belum | - |
| smp-ing-04 | belum | - |
| smp-ing-05 | belum | - |
| smp-ing-06 | belum | - |
| smp-ing-07 | belum | - |
| smp-ing-08 | belum | - |
| smp-ing-09 | belum | - |
| smp-ing-10 | belum | - |
| smp-ing-11 | belum | - |
| smp-ing-12 | belum | - |
| smp-ing-13 | belum | - |
| smp-ing-14 | belum | - |
| smp-ing-15 | belum | - |
| smp-ing-16 | belum | - |
| smp-ing-17 | belum | - |
| smp-ing-18 | belum | - |
| smp-ing-19 | belum | - |
| smp-ing-20 | belum | - |
| smp-ing-21 | belum | - |
| smp-ing-22 | belum | - |
| smp-ing-23 | belum | - |
| smp-ing-24 | belum | - |
| smp-ing-25 | belum | - |
| smp-ing-26 | belum | - |
| smp-ing-27 | belum | - |
| smp-ing-28 | belum | - |
| smp-ing-29 | belum | - |
| smp-ing-30 | belum | - |
| smp-ipa-01 | belum | - |
| smp-ipa-02 | belum | - |
| smp-ipa-03 | belum | - |
| smp-ipa-04 | belum | - |
| smp-ipa-05 | belum | - |
| smp-ipa-06 | belum | - |
| smp-ipa-07 | belum | - |
| smp-ipa-08 | belum | - |
| smp-ipa-09 | belum | - |
| smp-ipa-10 | belum | - |
| smp-ipa-11 | belum | - |
| smp-ipa-12 | belum | - |
| smp-ipa-13 | belum | - |
| smp-ipa-14 | belum | - |
| smp-ipa-15 | belum | - |
| smp-ipa-16 | belum | - |
| smp-ipa-17 | belum | - |
| smp-ipa-18 | belum | - |
| smp-ipa-19 | belum | - |
| smp-ipa-20 | belum | - |
| smp-ipa-21 | belum | - |
| smp-ipa-22 | belum | - |
| smp-ipa-23 | belum | - |
| smp-ipa-24 | belum | - |
| smp-ipa-25 | belum | - |
| smp-ipa-26 | belum | - |
| smp-ipa-27 | belum | - |
| smp-ipa-28 | belum | - |
| smp-ipa-29 | belum | - |
| smp-ipa-30 | belum | - |
| smp-ips-01 | belum | - |
| smp-ips-02 | belum | - |
| smp-ips-03 | belum | - |
| smp-ips-04 | belum | - |
| smp-ips-05 | belum | - |
| smp-ips-06 | belum | - |
| smp-ips-07 | belum | - |
| smp-ips-08 | belum | - |
| smp-ips-09 | belum | - |
| smp-ips-10 | belum | - |
| smp-ips-11 | belum | - |
| smp-ips-12 | belum | - |
| smp-ips-13 | belum | - |
| smp-ips-14 | belum | - |
| smp-ips-15 | belum | - |
| smp-ips-16 | belum | - |
| smp-ips-17 | belum | - |
| smp-ips-18 | belum | - |
| smp-ips-19 | belum | - |
| smp-ips-20 | belum | - |
| smp-ips-21 | belum | - |
| smp-ips-22 | belum | - |
| smp-ips-23 | belum | - |
| smp-ips-24 | belum | - |
| smp-ips-25 | belum | - |
| smp-ips-26 | belum | - |
| smp-ips-27 | belum | - |
| smp-ips-28 | belum | - |
| smp-ips-29 | belum | - |
| smp-ips-30 | belum | - |
| smp-ppkn-01 | belum | - |
| smp-ppkn-02 | belum | - |
| smp-ppkn-03 | belum | - |
| smp-ppkn-04 | belum | - |
| smp-ppkn-05 | belum | - |
| smp-ppkn-06 | belum | - |
| smp-ppkn-07 | belum | - |
| smp-ppkn-08 | belum | - |
| smp-ppkn-09 | belum | - |
| smp-ppkn-10 | belum | - |
| smp-ppkn-11 | belum | - |
| smp-ppkn-12 | belum | - |
| smp-ppkn-13 | belum | - |
| smp-ppkn-14 | belum | - |
| smp-ppkn-15 | belum | - |
| smp-ppkn-16 | belum | - |
| smp-ppkn-17 | belum | - |
| smp-ppkn-18 | belum | - |
| smp-ppkn-19 | belum | - |
| smp-ppkn-20 | belum | - |
| smp-ppkn-21 | belum | - |
| smp-ppkn-22 | belum | - |
| smp-ppkn-23 | belum | - |
| smp-ppkn-24 | belum | - |
| smp-ppkn-25 | belum | - |
| smp-ppkn-26 | belum | - |
| smp-ppkn-27 | belum | - |
| smp-ppkn-28 | belum | - |
| smp-ppkn-29 | belum | - |
| smp-ppkn-30 | belum | - |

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
| extra-tkaing-001 | belum | - |
| extra-tkaing-002 | belum | - |
| extra-tkaing-003 | belum | - |
| extra-tkaing-004 | belum | - |
| extra-tkaing-005 | belum | - |
| extra-tkaing-006 | belum | - |
| extra-tkaing-007 | belum | - |
| extra-tkaing-008 | belum | - |
| extra-tkaing-009 | belum | - |
| extra-tkaing-010 | belum | - |
| extra-tkaing-011 | belum | - |
| extra-tkaing-012 | belum | - |
| extra-tkaing-013 | belum | - |
| extra-tkaing-014 | belum | - |
| extra-tkaing-015 | belum | - |
| extra-tkaing-016 | belum | - |
| extra-tkaing-017 | belum | - |
| extra-tkaing-018 | belum | - |
| extra-tkaing-019 | belum | - |
| extra-tkaing-020 | belum | - |
| extra-tkaing-021 | belum | - |
| extra-tkaing-022 | belum | - |
| extra-tkaing-023 | belum | - |
| extra-tkaing-024 | belum | - |
| extra-tkaing-025 | belum | - |
| extra-tkaing-026 | belum | - |
| extra-tkaing-027 | belum | - |
| extra-tkaing-028 | belum | - |
| extra-tkaing-029 | belum | - |
| extra-tkaing-030 | belum | - |
| extra-tkaing-031 | belum | - |
| extra-tkaing-032 | belum | - |
| extra-tkaing-033 | belum | - |
| extra-tkaing-034 | belum | - |
| extra-tkaing-035 | belum | - |
| extra-tkaing-036 | belum | - |
| extra-tkaing-037 | belum | - |
| extra-tkaing-038 | belum | - |
| extra-tkaing-039 | belum | - |
| extra-tkaing-040 | belum | - |
| extra-tkaing-041 | belum | - |
| extra-tkaing-042 | belum | - |
| extra-tkaing-043 | belum | - |
| extra-tkaing-044 | belum | - |
| extra-tkaing-045 | belum | - |
| extra-tkaing-046 | belum | - |
| extra-tkaing-047 | belum | - |
| extra-tkaing-048 | belum | - |
| extra-tkaing-049 | belum | - |
| extra-tkaing-050 | belum | - |
| extra-tkaing-051 | belum | - |
| extra-tkaing-052 | belum | - |
| extra-tkaing-053 | belum | - |
| extra-tkaing-054 | belum | - |
| extra-tkaing-055 | belum | - |
| extra-tkaing-056 | belum | - |
| extra-tkaing-057 | belum | - |
| extra-tkaing-058 | belum | - |
| extra-tkaing-059 | belum | - |
| extra-tkaing-060 | belum | - |
| extra-tkaing-061 | belum | - |
| extra-tkaing-062 | belum | - |
| extra-tkaing-063 | belum | - |
| extra-tkaing-064 | belum | - |
| extra-tkaing-065 | belum | - |
| extra-tkaing-066 | belum | - |
| extra-tkaing-067 | belum | - |
| extra-tkaing-068 | belum | - |
| extra-tkaing-069 | belum | - |
| extra-tkaing-070 | belum | - |
| extra-tkaing-071 | belum | - |
| extra-tkaing-072 | belum | - |
| extra-tkaing-073 | belum | - |
| extra-tkaing-074 | belum | - |
| extra-tkaing-075 | belum | - |
| extra-tkaing-076 | belum | - |
| extra-tkaing-077 | belum | - |
| extra-tkaing-078 | belum | - |
| extra-tkaing-079 | belum | - |
| extra-tkaing-080 | belum | - |
| extra-tkaing-081 | belum | - |
| extra-tkaing-082 | belum | - |
| extra-tkaing-083 | belum | - |
| extra-tkaing-084 | belum | - |
| extra-tkaing-085 | belum | - |
| extra-tkaing-086 | belum | - |
| extra-tkaing-087 | belum | - |
| extra-tkaing-088 | belum | - |
| extra-tkaing-089 | belum | - |
| extra-tkaing-090 | belum | - |
| extra-tkaing-091 | belum | - |
| extra-tkaing-092 | belum | - |
| extra-tkaing-093 | belum | - |
| extra-tkaing-094 | belum | - |
| extra-tkaing-095 | belum | - |
| extra-tkaing-096 | belum | - |
| extra-tkaing-097 | belum | - |
| extra-tkaing-098 | belum | - |
| extra-tkaing-099 | belum | - |
| extra-tkaing-100 | belum | - |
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
- Stem generik seperti "Gagasan utama paragraf tersebut adalah ...", "Kalimat yang paling efektif adalah ...", "Kalimat yang mengandung majas ... adalah ...", dan "What is the main idea of the passage?" muncul di beberapa soal dengan passage/opsi berbeda; bukan duplikat isi.
