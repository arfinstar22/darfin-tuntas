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
| cpns-twk-01 | belum | - |
| cpns-twk-02 | belum | - |
| cpns-twk-03 | belum | - |
| cpns-twk-04 | belum | - |
| cpns-twk-05 | belum | - |
| cpns-twk-06 | belum | - |
| cpns-twk-07 | belum | - |
| cpns-twk-08 | belum | - |
| cpns-twk-09 | belum | - |
| cpns-twk-10 | belum | - |
| cpns-twk-11 | belum | - |
| cpns-twk-12 | belum | - |
| cpns-twk-13 | belum | - |
| cpns-twk-14 | belum | - |
| cpns-twk-15 | belum | - |
| cpns-tiu-01 | belum | - |
| cpns-tiu-02 | belum | - |
| cpns-tiu-03 | belum | - |
| cpns-tiu-04 | belum | - |
| cpns-tiu-05 | belum | - |
| cpns-tiu-06 | belum | - |
| cpns-tiu-07 | belum | - |
| cpns-tiu-08 | belum | - |
| cpns-tiu-09 | belum | - |
| cpns-tiu-10 | belum | - |
| cpns-tiu-11 | belum | - |
| cpns-tiu-12 | belum | - |
| cpns-tiu-13 | belum | - |
| cpns-tiu-14 | belum | - |
| cpns-tiu-15 | belum | - |
| cpns-tkp-01 | belum | - |
| cpns-tkp-02 | belum | - |
| cpns-tkp-03 | belum | - |
| cpns-tkp-04 | belum | - |
| cpns-tkp-05 | belum | - |
| cpns-tkp-06 | belum | - |
| cpns-tkp-07 | belum | - |
| cpns-tkp-08 | belum | - |
| cpns-tkp-09 | belum | - |
| cpns-tkp-10 | belum | - |
| cpns-tkp-11 | belum | - |
| cpns-tkp-12 | belum | - |
| cpns-tkp-13 | belum | - |
| cpns-tkp-14 | belum | - |
| cpns-tkp-15 | belum | - |

### js/data/tka.js (40 soal)

| ID | Status | Catatan |
|---|---|---|
| tka-mat-01 | belum | - |
| tka-mat-02 | belum | - |
| tka-mat-03 | belum | - |
| tka-mat-04 | belum | - |
| tka-mat-05 | belum | - |
| tka-mat-06 | belum | - |
| tka-mat-07 | belum | - |
| tka-mat-08 | belum | - |
| tka-mat-09 | belum | - |
| tka-mat-10 | belum | - |
| tka-ind-01 | belum | - |
| tka-ind-02 | belum | - |
| tka-ind-03 | belum | - |
| tka-ind-04 | belum | - |
| tka-ind-05 | belum | - |
| tka-ind-06 | belum | - |
| tka-ind-07 | belum | - |
| tka-ind-08 | belum | - |
| tka-ind-09 | belum | - |
| tka-ind-10 | belum | - |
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
| tka-pen-01 | belum | - |
| tka-pen-02 | belum | - |
| tka-pen-03 | belum | - |
| tka-pen-04 | belum | - |
| tka-pen-05 | belum | - |
| tka-pen-06 | belum | - |
| tka-pen-07 | belum | - |
| tka-pen-08 | belum | - |
| tka-pen-09 | belum | - |
| tka-pen-10 | belum | - |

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
| extra-twk-01 | belum | - |
| extra-twk-02 | belum | - |
| extra-twk-03 | belum | - |
| extra-twk-04 | belum | - |
| extra-twk-05 | belum | - |
| extra-twk-06 | belum | - |
| extra-twk-07 | belum | - |
| extra-twk-08 | belum | - |
| extra-twk-09 | belum | - |
| extra-twk-10 | belum | - |
| extra-twk-11 | belum | - |
| extra-twk-12 | belum | - |
| extra-twk-13 | belum | - |
| extra-twk-14 | belum | - |
| extra-twk-15 | belum | - |
| extra-twk-16 | belum | - |
| extra-twk-17 | belum | - |
| extra-twk-18 | belum | - |
| extra-twk-19 | belum | - |
| extra-twk-20 | belum | - |
| extra-twk-21 | belum | - |
| extra-twk-22 | belum | - |
| extra-twk-23 | belum | - |
| extra-twk-24 | belum | - |
| extra-twk-25 | belum | - |
| extra-twk-26 | belum | - |
| extra-twk-27 | belum | - |
| extra-twk-28 | belum | - |
| extra-twk-29 | belum | - |
| extra-twk-30 | belum | - |
| extra-twk-31 | belum | - |
| extra-twk-32 | belum | - |
| extra-twk-33 | belum | - |
| extra-twk-34 | belum | - |
| extra-twk-35 | belum | - |
| extra-tkp-01 | belum | - |
| extra-tkp-02 | belum | - |
| extra-tkp-03 | belum | - |
| extra-tkp-04 | belum | - |
| extra-tkp-05 | belum | - |
| extra-tkp-06 | belum | - |
| extra-tkp-07 | belum | - |
| extra-tkp-08 | belum | - |
| extra-tkp-09 | belum | - |
| extra-tkp-10 | belum | - |
| extra-tkp-11 | belum | - |
| extra-tkp-12 | belum | - |
| extra-tkp-13 | belum | - |
| extra-tkp-14 | belum | - |
| extra-tkp-15 | belum | - |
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
| extra-lbing-001 | belum | - |
| extra-lbing-002 | belum | - |
| extra-lbing-003 | belum | - |
| extra-lbing-004 | belum | - |
| extra-lbing-005 | belum | - |
| extra-lbing-006 | belum | - |
| extra-lbing-007 | belum | - |
| extra-lbing-008 | belum | - |
| extra-lbing-009 | belum | - |
| extra-lbing-010 | belum | - |
| extra-lbing-011 | belum | - |
| extra-lbing-012 | belum | - |
| extra-lbing-013 | belum | - |
| extra-lbing-014 | belum | - |
| extra-lbing-015 | belum | - |
| extra-lbing-016 | belum | - |
| extra-lbing-017 | belum | - |
| extra-lbing-018 | belum | - |
| extra-lbing-019 | belum | - |
| extra-lbing-020 | belum | - |
| extra-lbing-021 | belum | - |
| extra-lbing-022 | belum | - |
| extra-lbing-023 | belum | - |
| extra-lbing-024 | belum | - |
| extra-lbing-025 | belum | - |
| extra-lbing-026 | belum | - |
| extra-lbing-027 | belum | - |
| extra-lbing-028 | belum | - |
| extra-lbing-029 | belum | - |
| extra-lbing-030 | belum | - |
| extra-lbing-031 | belum | - |
| extra-lbing-032 | belum | - |
| extra-lbing-033 | belum | - |
| extra-lbing-034 | belum | - |
| extra-lbing-035 | belum | - |
| extra-lbing-036 | belum | - |
| extra-lbing-037 | belum | - |
| extra-lbing-038 | belum | - |
| extra-lbing-039 | belum | - |
| extra-lbing-040 | belum | - |
| extra-lbing-041 | belum | - |
| extra-lbing-042 | belum | - |
| extra-lbing-043 | belum | - |
| extra-lbing-044 | belum | - |
| extra-lbing-045 | belum | - |
| extra-lbing-046 | belum | - |
| extra-lbing-047 | belum | - |
| extra-lbing-048 | belum | - |
| extra-lbing-049 | belum | - |
| extra-lbing-050 | belum | - |
| extra-lbing-051 | belum | - |
| extra-lbing-052 | belum | - |
| extra-lbing-053 | belum | - |
| extra-lbing-054 | belum | - |
| extra-lbing-055 | belum | - |
| extra-lbing-056 | belum | - |
| extra-lbing-057 | belum | - |
| extra-lbing-058 | belum | - |
| extra-lbing-059 | belum | - |
| extra-lbing-060 | belum | - |
| extra-lbing-061 | belum | - |
| extra-lbing-062 | belum | - |
| extra-lbing-063 | belum | - |
| extra-lbing-064 | belum | - |
| extra-lbing-065 | belum | - |
| extra-lbing-066 | belum | - |
| extra-lbing-067 | belum | - |
| extra-lbing-068 | belum | - |
| extra-lbing-069 | belum | - |
| extra-lbing-070 | belum | - |
| extra-lbing-071 | belum | - |
| extra-lbing-072 | belum | - |
| extra-lbing-073 | belum | - |
| extra-lbing-074 | belum | - |
| extra-lbing-075 | belum | - |
| extra-lbing-076 | belum | - |
| extra-lbing-077 | belum | - |
| extra-lbing-078 | belum | - |
| extra-lbing-079 | belum | - |
| extra-lbing-080 | belum | - |
| extra-lbing-081 | belum | - |
| extra-lbing-082 | belum | - |
| extra-lbing-083 | belum | - |
| extra-lbing-084 | belum | - |
| extra-lbing-085 | belum | - |
| extra-lbing-086 | belum | - |
| extra-lbing-087 | belum | - |
| extra-lbing-088 | belum | - |
| extra-lbing-089 | belum | - |
| extra-lbing-090 | belum | - |
| extra-lbing-091 | belum | - |
| extra-lbing-092 | belum | - |
| extra-lbing-093 | belum | - |
| extra-lbing-094 | belum | - |
| extra-lbing-095 | belum | - |
| extra-lbing-096 | belum | - |
| extra-lbing-097 | belum | - |
| extra-lbing-098 | belum | - |
| extra-lbing-099 | belum | - |
| extra-lbing-100 | belum | - |

## Observasi duplikat

- `utbk-ppu-10` dan `tka-ind-02` memakai lima kalimat opsi yang sama, tetapi menanyakan majas berbeda (metafora vs personifikasi); kunci keduanya benar.
- `utbk-pk-12` dan `cpns-tiu-14` berbagi set opsi {5, 10, 15, 20, 25} dengan stem berbeda; kunci keduanya benar.
- `utbk-pm-01` dan `smp-mat-11` berbagi set opsi {5, 6, 7, 8, 9} dengan stem berbeda; kunci keduanya benar.
- Stem generik seperti "Gagasan utama paragraf tersebut adalah ..." dan "What is the main idea of the passage?" muncul di beberapa soal dengan passage/opsi berbeda; bukan duplikat isi.
