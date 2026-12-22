// Ringkasan materi untuk 20 mapel/subtes empat ujian: UTBK-SNBT, CPNS SKD, TKA SMA, dan SMP/MTs.
// Setiap topik dipetakan ke nama topik bank soal lewat practiceTopic.

export const MATERIALS = [
  {
    subjectId: 'utbk-pu',
    title: 'Penalaran Umum',
    summary:
      'Materi inti penalaran deduktif, pola bilangan dan huruf, evaluasi argumen, serta logika posisi dan interpretasi data.',
    topics: [
      {
        id: 'utbk-pu-deduktif',
        title: 'Penalaran deduktif & silogisme',
        summary:
          'Tarik simpulan yang pasti benar dari premis umum dan premis khusus menggunakan aturan logika.',
        points: [
          'Silogisme kategoris: jika semua A adalah B dan x adalah A, maka x adalah B.',
          'Modus ponens: jika p maka q, dan p benar, maka q pasti benar.',
          'Modus tollens: jika p maka q, dan q salah, maka p salah.',
          'Hindari simpulan yang menambah informasi atau memakai kata semua, selalu, dan pasti tanpa dasar premis.',
        ],
        formula: 'Semua A adalah B; x ∈ A ⇒ x ∈ B',
        example:
          'Semua mamalia bernapas dengan paru-paru. Paus mamalia, jadi paus bernapas dengan paru-paru.',
        strategy:
          'Ubah premis menjadi bentuk simbolis, lalu cari opsi yang hanya mengikuti premis tanpa asumsi tambahan.',
        practiceTopic: 'Silogisme',
      },
      {
        id: 'utbk-pu-induktif',
        title: 'Pola bilangan & huruf',
        summary:
          'Temukan aturan pembentuk barisan angka atau huruf, lalu tentukan suku berikutnya dengan konsisten.',
        points: [
          'Periksa selisih antarsuku untuk barisan aritmetika dan periksa rasio untuk barisan geometri.',
          'Waspadai pola bertingkat, misalnya selisih yang membentuk barisan baru atau pola kuadrat.',
          'Pada pola huruf, ubah huruf menjadi angka urut A = 1 hingga Z = 26 untuk melihat selisihnya.',
          'Uji pola yang ditemukan pada dua atau tiga suku terakhir sebelum memilih jawaban.',
        ],
        formula: 'Aritmetika: Uₙ = a + (n − 1)b; Geometri: Uₙ = a · rⁿ⁻¹',
        example:
          'Barisan 3, 5, 9, 17, ... berselisih 2, 4, 8, sehingga suku berikutnya 17 + 16 = 33.',
        strategy:
          'Tulis selisih atau rasio di bawah barisan, dan jangan berhenti pada dugaan pertama sebelum menguji semua suku.',
        practiceTopic: 'Pola bilangan',
      },
      {
        id: 'utbk-pu-argumen',
        title: 'Analisis & evaluasi argumen',
        summary:
          'Kenali klaim, bukti, dan asumsi dalam argumen untuk melemahkan, menguatkan, atau menemukan simpulan yang aman.',
        points: [
          'Pisahkan klaim utama dari bukti pendukung sebelum menilai kekuatan argumen.',
          'Opsi yang melemahkan biasanya menunjukkan tanda hubung sebab-akibat yang salah, data pembanding, atau faktor lain yang lebih dominan.',
          'Opsi yang menguatkan memberikan bukti tambahan yang searah dengan klaim atau menghapus penjelasan alternatif.',
          'Asumsi adalah pernyataan tersembunyi yang harus benar agar argumen berlaku; pilih yang paling diperlukan.',
        ],
        formula: 'Klaim + bukti + asumsi tersembunyi ⇒ kesimpulan',
        example:
          'Argumen “kebijakan gagal karena penurunan hanya 4%” dilemahkan jika target awal memang 4% atau data tiga bulan belum cukup.',
        strategy:
          'Tentukan dulu apakah soal meminta melemahkan, menguatkan, atau mencari asumsi, lalu evaluasi setiap opsi terhadap klaim utama.',
        practiceTopic: 'Melemahkan argumen',
      },
      {
        id: 'utbk-pu-posisi',
        title: 'Logika posisi & interpretasi data',
        summary:
          'Susun posisi orang atau benda dari syarat berurutan, dan baca tabel serta grafik untuk menarik simpulan tepat.',
        points: [
          'Buat sketsa baris, tabel, atau daftar posisi kosong, lalu isi syarat yang paling pasti lebih dulu.',
          'Syarat negatif seperti “tidak bersebelahan” atau “bukan di ujung” membantu mempersempit kemungkinan.',
          'Pada interpretasi data, cek satuan, tahun, dan kategori yang dibandingkan sebelum menghitung selisih atau persentase.',
          'Simpulan harus didukung data, bukan sekadar masuk akal secara umum.',
        ],
        formula: 'Persentase perubahan = (nilai baru − nilai lama) ÷ nilai lama × 100%',
        example:
          'Lima siswa duduk berjajar dengan C di tengah; menempatkan syarat A di kiri C dan B di ujung kanan menentukan posisi E di ujung kiri.',
        strategy:
          'Gambar posisi atau tabel sederhana dan uji setiap opsi terhadap semua syarat, bukan hanya satu syarat.',
        practiceTopic: 'Logika posisi',
      },
    ],
  },
  {
    subjectId: 'utbk-ppu',
    title: 'Pengetahuan & Pemahaman Umum',
    summary:
      'Materi inti relasi makna, kata baku dan morfologi, kalimat efektif, serta idiom, majas, dan wawasan umum.',
    topics: [
      {
        id: 'utbk-ppu-makna',
        title: 'Relasi makna & sinonim/antonim',
        summary:
          'Bedakan sinonim, antonim, hiponim, dan hubungan makna kata lain untuk memilih padanan paling tepat.',
        points: [
          'Sinonim adalah kata dengan makna sama atau sangat dekat, misalnya proliferasi = perkembangbiakan.',
          'Antonim adalah lawan makna, misalnya sekuler berantonim dengan rohani dalam konteks keagamaan.',
          'Hiponim adalah kata yang maknanya termasuk dalam kata lain yang lebih umum, misalnya mawar termasuk bunga.',
          'Perhatikan kelas kata dan konteks kalimat agar padanan tidak melenceng dari makna aslinya.',
        ],
        example: 'Kata “abundant” bersinonim dengan plentiful dan bermakna melimpah.',
        strategy:
          'Tentukan kelas kata dan konteks penggunaan, lalu eliminasi opsi yang maknanya terlalu jauh atau hanya mirip bunyinya.',
        practiceTopic: 'Relasi makna',
      },
      {
        id: 'utbk-ppu-kata',
        title: 'Kata baku, morfologi, & ejaan',
        summary:
          'Pahami kata baku, perubahan bentuk imbuhan, dan penulisan kata depan sesuai kaidah bahasa Indonesia.',
        points: [
          'Kata baku mengikuti KBBI, misalnya praktik, izin, objek, dan analisis.',
          'Awalan me- berubah bentuk sesuai huruf awal kata dasar, misalnya membaca, menulis, dan mengolah.',
          'Kata depan di dan ke ditulis terpisah saat menunjukkan tempat, tetapi menempel pada kata kerja pasif atau keterangan arah.',
          'Tanda hubung dan kata ulang ditulis sesuai kaidah, misalnya siswa-siswa dan terus-menerus.',
        ],
        formula: 'me- + baca → membaca; me- + tulis → menulis',
        example:
          'Penulisan yang tepat adalah “Kami berangkat ke sekolah pagi-pagi”, bukan “kesekolah”.',
        strategy:
          'Baca opsi kata per kata dan ingat daftar kata baku serta aturan imbuhan yang sering muncul di soal PPU.',
        practiceTopic: 'Kata baku',
      },
      {
        id: 'utbk-ppu-kalimat',
        title: 'Kalimat efektif & kata depan',
        summary:
          'Kenali ciri kalimat efektif, perbaiki pemborosan kata, dan gunakan kata depan serta tanda baca secara tepat.',
        points: [
          'Kalimat efektif memiliki subjek dan predikat jelas serta tidak mengulang makna yang sama.',
          'Hindari pemborosan seperti para siswa-siswa, saling tolong-menolong, dan sangat banyak sekali.',
          'Kata depan ke dan di ditulis terpisah saat menyatakan tempat, misalnya ke perpustakaan dan di kelas.',
          'Pilihan yang benar mempertahankan makna asli kalimat sambil menghapus kata yang mubazir.',
        ],
        formula: 'Kalimat efektif = subjek jelas + predikat jelas + hemat kata + logis',
        example:
          '“Para siswa diharapkan hadir tepat waktu” lebih efektif daripada “Para siswa-siswa diharapkan untuk hadir tepat waktu”.',
        strategy:
          'Coret kata yang maknanya berulang atau bertumpuk, lalu periksa apakah kalimat tetap memiliki subjek dan predikat.',
        practiceTopic: 'Kalimat efektif',
      },
      {
        id: 'utbk-ppu-idiom',
        title: 'Ungkapan, majas, & wawasan umum',
        summary:
          'Pahami makna idiom, jenis majas, dan wawasan kebangsaan dasar yang sering muncul di soal PPU.',
        points: [
          'Idiom adalah gabungan kata dengan makna kiasan yang tidak dapat diartikan per kata, misalnya kambing hitam berarti orang yang disalahkan.',
          'Metafora membandingkan tanpa kata pembanding, sedangkan simile memakai seperti, bagai, atau daripada.',
          'Personifikasi memberikan sifat manusia kepada benda atau alam, misalnya angin berbisik.',
          'Wawasan kebangsaan mencakup lembaga negara dan tugasnya, misalnya KPU menyelenggarakan pemilu dan Bawaslu mengawasi pemilu.',
        ],
        formula: 'Metafora: A adalah B; Simile: A seperti B; Personifikasi: benda berperilaku manusia',
        example:
          'Kalimat “Angin membisikkan rahasia di telinga malam” menggunakan majas personifikasi.',
        strategy:
          'Ingat ciri khas tiap majas dan makna tetap idiom, lalu cocokkan istilah wawasan umum dengan tugas lembaga yang disebut.',
        practiceTopic: 'Idiom',
      },
    ],
  },
  {
    subjectId: 'utbk-pbm',
    title: 'Pemahaman Bacaan & Menulis',
    summary:
      'Materi inti gagasan utama, simpulan dan sikap penulis, rujukan kata dan konjungsi, serta penyuntingan kalimat.',
    topics: [
      {
        id: 'utbk-pbm-gagasan',
        title: 'Gagasan utama & tujuan paragraf',
        summary:
          'Temukan inti bacaan dan tujuan penulis dengan mengenali kalimat utama serta pola pengembangan paragraf.',
        points: [
          'Gagasan utama sering ada di kalimat pertama atau terakhir, lalu diperjelas kalimat lain.',
          'Bedakan gagasan utama dari informasi pendukung seperti contoh, angka, atau kutipan.',
          'Tujuan paragraf dapat berupa menjelaskan, membujuk, membuktikan, atau menceritakan.',
          'Pilih opsi yang mencakup inti seluruh paragraf, bukan hanya satu detail.',
        ],
        example:
          'Paragraf tentang bank sampah yang mengurangi sampah plastik 40% memiliki gagasan utama keberhasilan bank sampah.',
        strategy:
          'Baca kalimat pertama dan terakhir, tulis inti dalam lima kata, lalu cari opsi yang paling dekat dengan inti tersebut.',
        practiceTopic: 'Gagasan utama',
      },
      {
        id: 'utbk-pbm-simpulan',
        title: 'Simpulan, sikap, & tanggapan penulis',
        summary:
          'Tarik simpulan yang didukung teks dan kenali sikap atau tanggapan penulis terhadap isu yang dibahas.',
        points: [
          'Simpulan yang tepat merupakan gabungan beberapa informasi teks, bukan hafalan atau pendapat pribadi.',
          'Opsi yang terlalu mutlak seperti semua, selalu, tidak pernah, atau satu-satunya biasanya salah.',
          'Sikap penulis dikenali dari pilihan kata yang memuji, mengkritik, mendukung, atau meragukan.',
          'Tanggapan harus sesuai konteks teks, termasuk nada dan tujuan penulis.',
        ],
        example:
          'Jika teks menyebut penurunan polusi baru 4% dan angkutan umum belum memadai, simpulannya efektivitas kebijakan bergantung pada kesiapan angkutan umum.',
        strategy:
          'Simpulkan dari kalimat kunci teks, lalu buang opsi yang menambah informasi baru atau memakai kata mutlak.',
        practiceTopic: 'Simpulan teks',
      },
      {
        id: 'utbk-pbm-rujukan',
        title: 'Rujukan kata & konjungsi',
        summary:
          'Tentukan kata yang dirujuk oleh pronomina atau frasa dan pahami hubungan antarklausa melalui konjungsi.',
        points: [
          'Kata ganti ini, itu, mereka, dan hal tersebut merujuk pada kata atau frasa terdekat yang sesuai jenis dan jumlahnya.',
          'Uji rujukan dengan mengganti kata ganti memakai calon rujukan di dalam kalimat.',
          'Konjungsi seperti namun, karena itu, selain itu, dan sebagai akibatnya menandai hubungan pertentangan, sebab-akibat, atau penambahan.',
          'Konjungsi yang tepat membuat hubungan logis antarkalimat menjadi jelas dan padu.',
        ],
        example:
          'Pada kalimat “Warga membawa botol ke pusat daur ulang, tempat botol itu dibersihkan”, rujukan “itu” adalah botol.',
        strategy:
          'Baca satu kalimat sebelum dan sesudah kata rujukan, lalu periksa apakah penggantian menghasilkan kalimat yang logis.',
        practiceTopic: 'Rujukan kata',
      },
      {
        id: 'utbk-pbm-penyuntingan',
        title: 'Penyuntingan kalimat & ejaan',
        summary:
          'Perbaiki kalimat tidak padu, pilihan kata, ejaan, dan konjungsi agar teks menjadi efektif dan mudah dipahami.',
        points: [
          'Kalimat padu memiliki satu gagasan utama, subjek dan predikat jelas, serta hubungan antarbagian logis.',
          'Ejaan yang perlu dicek meliputi huruf kapital, tanda koma, kata depan, dan penulisan kata baku.',
          'Konjungsi yang tepat memperbaiki hubungan sebab-akibat, pertentangan, atau penambahan yang rancu.',
          'Penyuntingan tidak mengubah makna asli kalimat dan tidak menambah informasi baru.',
        ],
        example:
          'Kalimat “Kami membeli buku, pensil, dan penghapus” memakai koma perincian dan konjungsi dan secara tepat.',
        strategy:
          'Baca kalimat lengkap, temukan bagian yang tidak logis atau boros, lalu pilih opsi yang paling sedikit mengubah makna.',
        practiceTopic: 'Kalimat padu',
      },
    ],
  },
  {
    subjectId: 'utbk-pk',
    title: 'Pengetahuan Kuantitatif',
    summary:
      'Materi inti aljabar dan fungsi, persamaan kuadrat dan pertidaksamaan, geometri dan aritmetika sosial, serta statistika dan peluang.',
    topics: [
      {
        id: 'utbk-pk-aljabar',
        title: 'Aljabar & fungsi',
        summary:
          'Selesaikan persamaan, pertidaksamaan, operasi fungsi, dan keterbagian dengan manipulasi aljabar yang rapi.',
        points: [
          'Operasi pada satu ruas persamaan harus dilakukan juga pada ruas lainnya.',
          'Jika mengalikan atau membagi pertidaksamaan dengan bilangan negatif, arah tanda pertidaksamaan dibalik.',
          'Nilai fungsi f(c) dicari dengan mengganti x dengan c, bukan mengalikan f dengan c.',
          'Untuk keterbagian, gunakan sisa pembagian dan faktor persekutuan untuk menyederhanakan soal.',
        ],
        formula: 'ax + b = c ⇒ x = (c − b) / a, a ≠ 0',
        example: 'Jika 2(x − 3) = 10, maka x − 3 = 5 sehingga x = 8.',
        strategy:
          'Tulis informasi yang diketahui, pilih manipulasi paling sederhana, lalu substitusikan hasil ke persamaan awal untuk mengecek.',
        practiceTopic: 'Aljabar',
      },
      {
        id: 'utbk-pk-kuadrat',
        title: 'Persamaan kuadrat & pertidaksamaan',
        summary:
          'Gunakan pemfaktoran, rumus kuadrat, jumlah dan hasil kali akar, serta garis bilangan untuk menyelesaikan pertidaksamaan.',
        points: [
          'Bentuk ax² + bx + c = 0 dapat diselesaikan dengan pemfaktoran atau rumus kuadrat.',
          'Jumlah akar x₁ + x₂ = −b/a dan hasil kali akar x₁ × x₂ = c/a.',
          'Nilai x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂ tanpa perlu mencari akar satu per satu.',
          'Pertidaksamaan kuadrat diselesaikan dengan mencari akar pembuat nol lalu menguji tanda pada interval garis bilangan.',
        ],
        formula: 'x = (−b ± √(b² − 4ac)) / 2a',
        example:
          'Untuk x² − x − 6 < 0, akar pembuat nolnya −2 dan 3, sehingga himpunan penyelesaiannya −2 < x < 3.',
        strategy:
          'Faktorkan lebih dulu bila mudah, gunakan rumus kuadrat bila tidak, dan selalu cek tanda pertidaksamaan pada garis bilangan.',
        practiceTopic: 'Persamaan kuadrat',
      },
      {
        id: 'utbk-pk-geometri',
        title: 'Geometri & aritmetika sosial',
        summary:
          'Hitung luas, keliling, volume, Pythagoras, persentase, diskon, dan perbandingan dalam soal kontekstual.',
        points: [
          'Luas segitiga = ½ × alas × tinggi; luas lingkaran = π × r²; volume kubus = s³ dan balok = p × l × t.',
          'Teorema Pythagoras c² = a² + b² berlaku untuk segitiga siku-siku dengan c sisi miring.',
          'Diskon bertingkat dihitung berurutan, bukan dijumlahkan langsung, misalnya diskon 20% lalu 10%.',
          'Perbandingan berbalik nilai berlaku jika hasil kali dua besaran tetap, misalnya banyak pekerja dan lama pekerjaan.',
        ],
        formula: 'c² = a² + b²; diskon akhir = harga × (1 − d₁) × (1 − d₂)',
        example:
          'Segitiga siku-siku dengan sisi tegak 6 cm dan 8 cm memiliki luas ½ × 6 × 8 = 24 cm².',
        strategy:
          'Sketsa bangun, tulis satuan yang sama, lalu pecah soal kontekstual menjadi langkah hitung sederhana sebelum memilih opsi.',
        practiceTopic: 'Geometri',
      },
      {
        id: 'utbk-pk-statistika',
        title: 'Statistika, peluang, & pencacahan',
        summary:
          'Hitung ukuran pemusatan, peluang kejadian, dan banyak susunan menggunakan kaidah pencacahan.',
        points: [
          'Rata-rata = jumlah data ÷ banyak data; median adalah nilai tengah data terurut; modus adalah nilai paling sering muncul.',
          'Selisih rata-rata dan median dihitung setelah keduanya ditemukan dengan satuan data yang sama.',
          'Peluang kejadian = banyak hasil yang diharapkan ÷ banyak seluruh kemungkinan.',
          'Kaidah pencacahan memakai aturan perkalian, permutasi jika urutan penting, dan kombinasi jika urutan tidak penting.',
        ],
        formula: 'Mean = Σx / n; P(A) = n(A) / n(S)',
        example:
          'Dua dadu dilempar; ada 5 pasangan berjumlah 8 dari 36 kemungkinan, sehingga peluangnya 5/36.',
        strategy:
          'Daftar atau hitung seluruh kemungkinan secara sistematis, sederhanakan pecahan peluang, dan cek apakah urutan susunan diperhitungkan.',
        practiceTopic: 'Statistika',
      },
    ],
  },
  {
    subjectId: 'utbk-lbi',
    title: 'Literasi Bahasa Indonesia',
    summary:
      'Materi inti gagasan utama dan inferensi, rujukan dan hubungan antarkalimat, fungsi data, serta evaluasi dan rekomendasi teks.',
    topics: [
      {
        id: 'utbk-lbi-gagasan',
        title: 'Gagasan utama & inferensi teks',
        summary:
          'Temukan inti bacaan dan tarik inferensi yang didukung bukti teks, termasuk informasi tersirat.',
        points: [
          'Gagasan utama bacaan mencakup seluruh isi teks, bukan hanya detail di satu kalimat.',
          'Inferensi adalah simpulan yang tidak ditulis langsung tetapi didukung bukti teks.',
          'Opsi yang memakai kata mutlak atau menambah informasi di luar teks biasanya tidak tepat.',
          'Tandai kata kunci pertanyaan dan cari kalimat pendukungnya sebelum memilih jawaban.',
        ],
        example:
          'Teks yang menyebut penurunan polusi hanya 4% dan angkutan umum belum memadai mendukung inferensi bahwa kebijakan belum efektif.',
        strategy:
          'Baca seluruh teks cepat untuk inti, lalu baca pertanyaan dan cocokkan setiap opsi dengan bukti teks.',
        practiceTopic: 'Gagasan utama',
      },
      {
        id: 'utbk-lbi-rujukan',
        title: 'Rujukan & hubungan antarkalimat',
        summary:
          'Tentukan rujukan kata ganti dan pahami hubungan logis antarkalimat melalui konjungsi serta kata penghubung.',
        points: [
          'Pronomina seperti ia, mereka, ini, itu, dan tersebut merujuk pada kata atau frasa yang disebut sebelumnya.',
          'Ganti kata rujukan dengan calon rujukan untuk menguji apakah makna kalimat tetap masuk akal.',
          'Hubungan antarkalimat dapat berupa sebab-akibat, pertentangan, penambahan, contoh, atau urutan waktu.',
          'Konjungsi seperti namun, karena itu, dan sementara itu menandai jenis hubungan yang berbeda.',
        ],
        example:
          'Kata “itu” pada “kebijakan itu menuai kritik” merujuk pada kebijakan yang baru disebut di kalimat sebelumnya.',
        strategy:
          'Lihat kalimat sebelum dan sesudah rujukan, lalu cocokkan jenis hubungan logis dengan konjungsi atau kata penghubung yang tersedia.',
        practiceTopic: 'Rujukan',
      },
      {
        id: 'utbk-lbi-data',
        title: 'Fungsi data & tujuan penulis',
        summary:
          'Pahami mengapa data, angka, atau penelitian digunakan penulis dan apa tujuan penulis menyajikan teks.',
        points: [
          'Data dalam teks berfungsi menguatkan klaim, memberi bukti, membandingkan, atau menunjukkan tren.',
          'Angka yang disebut penulis harus dibaca bersama satuan, waktu, dan objek yang dibandingkan.',
          'Tujuan penulis dapat berupa menginformasikan, meyakinkan, mengkritik, atau merekomendasikan.',
          'Bedakan klaim penulis dari data pendukung; keduanya harus saling mendukung.',
        ],
        example:
          'Survei terhadap 1.500 pedagang digunakan untuk menguatkan argumen bahwa faktor nonfisik lebih menentukan kunjungan pembeli.',
        strategy:
          'Tanyakan apa yang ingin dibuktikan penulis dengan data tersebut, lalu pilih opsi yang menjelaskan fungsi data sesuai konteks teks.',
        practiceTopic: 'Fungsi data',
      },
      {
        id: 'utbk-lbi-rekomendasi',
        title: 'Evaluasi, rekomendasi, & tanggapan',
        summary:
          'Nilai ketepatan rekomendasi atau tanggapan terhadap teks berdasarkan bukti dan tujuan penulis.',
        points: [
          'Rekomendasi yang tepat menjawab masalah utama teks dan didukung alasan yang disebutkan.',
          'Opsi yang terlalu umum, terlalu ekstrem, atau tidak relevan dengan isi teks tidak dipilih.',
          'Tanggapan kritis harus menghormati isi teks dan menjelaskan setuju atau tidak setuju beserta alasannya.',
          'Perhatikan kata kunci seperti sebaiknya, perlu, atau disarankan yang menandai rekomendasi.',
        ],
        example:
          'Karena survei menunjukkan faktor nonfisik penting, rekomendasi yang tepat adalah melibatkan pedagang sejak awal dalam revitalisasi pasar.',
        strategy:
          'Hubungkan rekomendasi dengan masalah dan bukti dalam teks, lalu eliminasi opsi yang tidak didukung isi bacaan.',
        practiceTopic: 'Rekomendasi',
      },
    ],
  },
  {
    subjectId: 'utbk-lbing',
    title: 'Literasi Bahasa Inggris',
    summary:
      'Materi inti main idea and detail, vocabulary in context and inference, tone, serta strategi membaca teks bahasa Inggris.',
    topics: [
      {
        id: 'utbk-lbing-main',
        title: 'Main idea & detail',
        summary:
          'Find the main idea and specific details of English passages by locating topic sentences and supporting facts.',
        points: [
          'The main idea is the central point covering the whole passage, not just one supporting detail.',
          'Topic sentences often appear at the beginning or end of a paragraph.',
          'For detail questions, scan for keywords from the question and read the surrounding sentence carefully.',
          'Beware of options that are too broad, too narrow, or contradict the passage.',
        ],
        example:
          'A passage about food waste in rich and poor countries has the main idea that solutions must depend on local causes.',
        strategy:
          'Read the first and last sentences for the main idea, then scan for exact keywords when answering detail questions.',
        practiceTopic: 'Main idea',
      },
      {
        id: 'utbk-lbing-infer',
        title: 'Vocabulary in context & inference',
        summary:
          'Use context clues to guess word meanings and make logical inferences supported by evidence in the passage.',
        points: [
          'Word meaning can be guessed from surrounding sentences, contrast clues, examples, or punctuation.',
          'An inference is a logical conclusion supported by clues in the text, not personal opinion.',
          'Check whether the inferred meaning fits the sentence and fits the overall idea of the passage.',
          'Eliminate options that are too extreme or unrelated to the context.',
        ],
        example:
          'If a passage says waste is “burdensome”, the context of pollution and cost suggests the meaning is causing a problem or burden.',
        strategy:
          'Replace the word with each option in the sentence, and for inference questions point to the exact sentence that supports the answer.',
        practiceTopic: 'Vocabulary in context',
      },
      {
        id: 'utbk-lbing-tone',
        title: 'Tone & sikap penulis',
        summary:
          'Identify the author tone and attitude by examining word choice, examples, and how the author frames the issue.',
        points: [
          'Tone is the author attitude toward the subject, such as objective, critical, supportive, or concerned.',
          'Positive or negative word choices reveal the author stance more clearly than neutral facts alone.',
          'An objective tone presents facts and evidence without strong emotional language.',
          'Match tone options with the overall passage, not with a single word.',
        ],
        example:
          'An author who calls a policy “ineffective” and cites weak results shows a critical tone.',
        strategy:
          'Underline evaluative words in the passage, then choose the tone that matches the whole text rather than one sentence.',
        practiceTopic: 'Tone',
      },
      {
        id: 'utbk-lbing-strategi',
        title: 'Detail, kosakata, & strategi membaca',
        summary:
          'Apply practical reading strategies to locate details, understand vocabulary, and manage time on English literacy questions.',
        points: [
          'Read the question first to know what information to look for in the passage.',
          'Scan for names, numbers, dates, and keywords instead of rereading every sentence.',
          'For vocabulary questions, read the sentence before and after the target word.',
          'Answer easier questions first and return to difficult inference questions if time remains.',
        ],
        example:
          'When a question asks when students collect bottles, scan the passage for a time phrase and find “every Friday”.',
        strategy:
          'Use keyword scanning for details and context clues for vocabulary, and do not spend too long on one difficult item.',
        practiceTopic: 'Detail',
      },
    ],
  },
  {
    subjectId: 'utbk-pm',
    title: 'Penalaran Matematika',
    summary:
      'Materi inti model matematika dan sistem persamaan, persentase dan kecepatan, geometri dan Pythagoras, serta statistika dan analisis data.',
    topics: [
      {
        id: 'utbk-pm-model',
        title: 'Model matematika & sistem persamaan',
        summary:
          'Ubah masalah sehari-hari menjadi persamaan atau sistem persamaan, lalu selesaikan dan tafsirkan hasilnya.',
        points: [
          'Tentukan variabel untuk besaran yang belum diketahui dan tulis hubungan antarbesaran dalam persamaan.',
          'Sistem persamaan linear dua variabel dapat diselesaikan dengan substitusi atau eliminasi.',
          'Periksa apakah hasil yang diperoleh masuk akal, misalnya jumlah tiket atau harga tidak boleh negatif.',
          'Tafsirkan kembali hasil hitung ke satuan dan konteks soal sebelum memilih opsi.',
        ],
        formula:
          'Substitusi: y = f(x) ⇒ g(x) = f(x); Eliminasi: hilangkan satu variabel dengan menyamakan koefisien',
        example:
          'Jika harga tiket dewasa dua kali tiket anak dan total delapan tiket adalah Rp120.000, model persamaan membantu menemukan harga tiap tiket.',
        strategy:
          'Tulis definisi variabel dengan jelas, susun persamaan dari kalimat soal, lalu cek kembali hasil terhadap semua syarat soal.',
        practiceTopic: 'Model matematika',
      },
      {
        id: 'utbk-pm-persen',
        title: 'Persentase, perbandingan, & kecepatan',
        summary:
          'Hitung persentase, diskon bertingkat, perbandingan, kecepatan rata-rata, dan fungsi biaya dalam konteks nyata.',
        points: [
          'Persentase perubahan = (nilai baru − nilai lama) ÷ nilai lama × 100%.',
          'Diskon bertingkat dihitung berurutan: harga akhir = harga awal × (1 − d₁) × (1 − d₂).',
          'Kecepatan rata-rata = total jarak ÷ total waktu, bukan rata-rata biasa dari dua kecepatan.',
          'Perbandingan senilai dan berbalik nilai dibedakan dari apakah hasil kali atau hasil bagi besaran tetap.',
        ],
        formula: 'v = s / t; p% = (bagian ÷ keseluruhan) × 100%',
        example:
          'Sekolah 60 km ditempuh 2 jam dan pulang 2 jam; kecepatan rata-rata = 240 ÷ 4 = 60 km/jam.',
        strategy:
          'Identifikasi besaran yang diketahui, samakan satuan, dan tulis rumus sebelum menghitung agar tidak tertukar antara jarak, waktu, dan kecepatan.',
        practiceTopic: 'Persentase',
      },
      {
        id: 'utbk-pm-geometri',
        title: 'Geometri & Pythagoras',
        summary:
          'Gunakan teorema Pythagoras, keliling, luas, volume, dan kesebangunan untuk menyelesaikan masalah kontekstual.',
        points: [
          'Teorema Pythagoras: c² = a² + b² untuk segitiga siku-siku dengan c sisi miring.',
          'Keliling segitiga = jumlah ketiga sisi; luas segitiga = ½ × alas × tinggi.',
          'Pada bangun sebangun, perbandingan sisi sejajar sama dengan perbandingan sisi yang bersesuaian.',
          'Pastikan satuan panjang sama sebelum menghitung luas atau volume.',
        ],
        formula: 'c² = a² + b²; L = ½ × a × t',
        example:
          'Segitiga siku-siku dengan sisi miring 13 cm dan satu sisi tegak 5 cm memiliki sisi lain 12 cm dan keliling 30 cm.',
        strategy:
          'Gambar sketsa, tandai sisi yang diketahui, pilih rumus Pythagoras atau luas sesuai yang ditanya, lalu cek satuan.',
        practiceTopic: 'Geometri',
      },
      {
        id: 'utbk-pm-statistika',
        title: 'Statistika, peluang, & analisis data',
        summary:
          'Baca tabel atau diagram, hitung ukuran pemusatan, dan tentukan peluang serta analisis data dalam konteks sehari-hari.',
        points: [
          'Rata-rata = jumlah data ÷ banyak data; median adalah nilai tengah setelah data diurutkan.',
          'Modus adalah nilai yang paling sering muncul; data dapat memiliki lebih dari satu modus.',
          'Peluang kejadian majemuk dapat dihitung dengan aturan penjumlahan atau perkalian.',
          'Perhatikan banyak data dan satuan pada tabel sebelum membandingkan atau menghitung persentase.',
        ],
        formula: 'Mean = Σx / n; P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
        example:
          'Dari data 4, 6, 6, 8, 10, rata-ratanya 6,8 dan mediannya 6, sehingga selisihnya 0,8.',
        strategy:
          'Susun data dengan rapi, cek banyak data, dan cocokkan jenis ukuran statistika yang diminta sebelum memilih opsi.',
        practiceTopic: 'Statistika',
      },
    ],
  },
  {
    subjectId: 'cpns-twk',
    title: 'Tes Wawasan Kebangsaan',
    summary:
      'Materi inti Pancasila dan ideologi terbuka, UUD 1945 dan lembaga negara, NKRI dan Bhinneka Tunggal Ika, serta sejarah kebangsaan dan bela negara.',
    topics: [
      {
        id: 'cpns-twk-pancasila',
        title: 'Pancasila & ideologi terbuka',
        summary:
          'Pahami sejarah perumusan, lambang, nilai tiap sila, dan kedudukan Pancasila sebagai dasar negara serta ideologi terbuka.',
        points: [
          'Sidang pertama BPUPKI pada 29 Mei–1 Juni 1945 membahas dasar negara; Ir. Soekarno menyampaikan usulan pada 1 Juni 1945.',
          'Rumusan Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat.',
          'Lambang sila: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5).',
          'Sebagai ideologi terbuka, Pancasila dapat menyesuaikan perkembangan zaman tanpa mengubah nilai dasarnya.',
        ],
        formula: 'Sila 1 Ketuhanan; 2 Kemanusiaan; 3 Persatuan; 4 Kerakyatan; 5 Keadilan sosial',
        example:
          'Musyawarah untuk mufakat mencerminkan sila keempat, sedangkan menghargai hasil karya orang lain mencerminkan sila kelima.',
        strategy:
          'Hafalkan lambang dan bunyi tiap sila, lalu cocokkan perilaku pada soal dengan nilai sila yang paling sesuai dan eliminasi opsi yang bertentangan.',
        practiceTopic: 'Pancasila',
      },
      {
        id: 'cpns-twk-konstitusi',
        title: 'UUD 1945 & lembaga negara',
        summary:
          'Pahami kedudukan UUD 1945, amandemen, hierarki hukum, serta tugas dan wewenang lembaga negara Indonesia.',
        points: [
          'UUD 1945 disahkan PPKI pada 18 Agustus 1945 dan merupakan sumber hukum tertinggi.',
          'MPR berwenang mengubah dan menetapkan UUD; UUD 1945 diamandemen empat kali pada 1999–2002.',
          'KPU menyelenggarakan pemilu, Bawaslu mengawasi pemilu, dan Mahkamah Konstitusi memutus sengketa hasil pemilu.',
          'DPR membentuk undang-undang bersama Presiden, sedangkan Mahkamah Agung menjalankan kekuasaan kehakiman.',
        ],
        formula: 'Hierarki: UUD 1945 → UU/Perppu → PP → Perpres → Perda',
        example:
          'Lembaga yang berwenang mengawasi penyelenggaraan pemilu di Indonesia adalah Bawaslu.',
        strategy:
          'Kelompokkan lembaga berdasarkan fungsi legislatif, eksekutif, yudikatif, dan penyelenggara pemilu, lalu cocokkan nama lembaga dengan tugas pada soal.',
        practiceTopic: 'UUD 1945',
      },
      {
        id: 'cpns-twk-nkri',
        title: 'NKRI & Bhinneka Tunggal Ika',
        summary:
          'Pahami bentuk negara kesatuan, semboyan Bhinneka Tunggal Ika, toleransi, integrasi nasional, dan wawasan nusantara.',
        points: [
          'NKRI adalah negara kesatuan berbentuk republik dengan kedaulatan di tangan rakyat.',
          'Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular dan berarti berbeda-beda tetapi tetap satu.',
          'Toleransi berarti menghormati perbedaan suku, agama, ras, dan budaya tanpa mengganggu keyakinan orang lain.',
          'Integrasi nasional membutuhkan bahasa Indonesia sebagai pemersatu, gotong royong, dan penolakan terhadap provokasi.',
        ],
        example:
          'Membersihkan lingkungan bersama warga berbeda suku mencerminkan persatuan dan gotong royong dalam NKRI.',
        strategy:
          'Cari kata kunci persatuan, toleransi, atau keberagaman, lalu pilih opsi yang merawat kebinekaan dan menolak diskriminasi.',
        practiceTopic: 'Bhinneka Tunggal Ika',
      },
      {
        id: 'cpns-twk-sejarah',
        title: 'Sejarah kebangsaan & bela negara',
        summary:
          'Telusuri pergerakan nasional, Sumpah Pemuda, proklamasi kemerdekaan, dan wujud bela negara di masa kini.',
        points: [
          'Budi Utomo berdiri pada 20 Mei 1908 dan diperingati sebagai Hari Kebangkitan Nasional.',
          'Sumpah Pemuda diikrarkan pada 28 Oktober 1928 oleh kongres pemuda.',
          'Proklamasi Kemerdekaan dibacakan Soekarno didampingi Mohammad Hatta pada 17 Agustus 1945.',
          'Bela negara dapat diwujudkan dengan menaati hukum, membayar pajak, menjaga persatuan, dan berprestasi.',
        ],
        formula: '1908 Budi Utomo → 1928 Sumpah Pemuda → 1945 Proklamasi Kemerdekaan',
        example:
          'Peristiwa Rengasdengklok terjadi karena golongan muda mendesak Soekarno dan Hatta segera memproklamasikan kemerdekaan.',
        strategy:
          'Kelompokkan peristiwa berdasarkan tahun dan tokoh kuncinya, lalu cocokkan peristiwa dengan makna atau dampaknya pada pilihan jawaban.',
        practiceTopic: 'Sejarah kebangsaan',
      },
    ],
  },
  {
    subjectId: 'cpns-tiu',
    title: 'Tes Intelegensia Umum',
    summary:
      'Materi inti penalaran verbal, numerik deret, logika silogisme dan negasi, serta soal cerita perbandingan dan persentase.',
    topics: [
      {
        id: 'cpns-tiu-verbal',
        title: 'Penalaran verbal: analogi, sinonim, antonim',
        summary:
          'Kenali hubungan makna dan hubungan pasangan kata untuk menjawab soal analogi, sinonim, dan antonim dengan tepat.',
        points: [
          'Analogi meminta pasangan kata dengan hubungan serupa, misalnya profesi dan tempat kerja.',
          'Sinonim adalah persamaan makna, sedangkan antonim adalah lawan makna.',
          'Tentukan jenis hubungan pasangan soal lebih dulu: alat-fungsi, sebab-akibat, bagian-keseluruhan, atau profesi-tempat.',
          'Perhatikan kelas kata dan konteks agar pasangan opsi tidak sekadar mirip bunyi.',
        ],
        example: 'GURU : SEKOLAH = DOKTER : RUMAH SAKIT karena keduanya profesi dan tempat kerja.',
        strategy:
          'Tulis hubungan pasangan kata dalam satu kalimat, lalu uji setiap opsi dengan kalimat hubungan yang sama.',
        practiceTopic: 'Analogi',
      },
      {
        id: 'cpns-tiu-numerik',
        title: 'Numerik: deret angka & huruf',
        summary:
          'Temukan pola deret angka atau huruf melalui selisih, rasio, pola bergantian, dan konversi huruf ke angka.',
        points: [
          'Hitung selisih antarsuku untuk mengenali pola aritmetika atau selisih bertingkat.',
          'Periksa rasio antarsuku untuk pola geometri dan pola kali atau bagi.',
          'Deret panjang kadang bergantian antara dua pola, misalnya suku ganjil dan suku genap berbeda.',
          'Pada deret huruf, ubah huruf menjadi angka urut A = 1 sampai Z = 26 untuk melihat polanya.',
        ],
        formula: 'Aritmetika: Uₙ = a + (n − 1)b; Geometri: Uₙ = a × rⁿ⁻¹',
        example: 'Barisan 3, 5, 9, 17 berselisih 2, 4, 8 sehingga suku berikutnya 17 + 16 = 33.',
        strategy:
          'Tulis selisih atau rasio di bawah barisan, cek pola bergantian bila perlu, dan uji dugaan pada semua suku yang diketahui.',
        practiceTopic: 'Deret angka',
      },
      {
        id: 'cpns-tiu-logika',
        title: 'Logika: silogisme & negasi',
        summary:
          'Tarik simpulan yang pasti benar dari premis dan tentukan negasi pernyataan berkuantor dengan tepat.',
        points: [
          'Silogisme kategoris: jika semua A adalah B dan x adalah A, maka x adalah B.',
          'Modus ponens menyimpulkan q dari p ⇒ q dan p; modus tollens menyimpulkan ¬p dari p ⇒ q dan ¬q.',
          'Negasi dari “semua A adalah B” adalah “ada A yang bukan B”, bukan “semua A bukan B”.',
          'Simpulan yang benar tidak boleh menambah informasi di luar premis.',
        ],
        formula: 'Semua A adalah B; x ∈ A ⇒ x ∈ B; negasi semua A adalah B = ada A yang bukan B',
        example: 'Semua pegawai mengikuti pelatihan. Andi pegawai, jadi Andi mengikuti pelatihan.',
        strategy:
          'Tulis premis secara simbolis, lalu pilih opsi yang hanya mengikuti premis tanpa asumsi tambahan atau kata mutlak yang berlebihan.',
        practiceTopic: 'Silogisme',
      },
      {
        id: 'cpns-tiu-cerita',
        title: 'Soal cerita: perbandingan & persentase',
        summary:
          'Ubah soal cerita menjadi persamaan sederhana untuk menyelesaikan perbandingan, persentase, kecepatan, dan kerja bersama.',
        points: [
          'Tentukan besaran yang diketahui dan dicari, lalu pilih rumus perbandingan senilai atau berbalik nilai.',
          'Persentase diskon atau kenaikan dihitung dari nilai awal sebelum perubahan.',
          'Kecepatan rata-rata = total jarak ÷ total waktu; satuan waktu dan jarak harus sama.',
          'Pada soal kerja bersama, jumlahkan laju kerja tiap pekerja untuk memperoleh laju gabungan.',
        ],
        formula: 'Kerja bersama: 1/t = 1/t₁ + 1/t₂; v = s / t',
        example:
          'Jika Ani selesai 6 hari dan Budi 3 hari, kerja bersama selesai dalam 1 ÷ (1/6 + 1/3) = 2 hari.',
        strategy:
          'Tulis persamaan dari kalimat soal, samakan satuan, dan cek kembali apakah hasilnya masuk akal dalam konteks cerita.',
        practiceTopic: 'Perbandingan',
      },
    ],
  },
  {
    subjectId: 'cpns-tkp',
    title: 'Tes Karakteristik Pribadi',
    summary:
      'Materi inti pelayanan publik dan empati, integritas dan anti-radikalisme, kerja sama dan komunikasi, serta adaptasi dan prioritas kerja.',
    topics: [
      {
        id: 'cpns-tkp-pelayanan',
        title: 'Pelayanan publik & empati',
        summary:
          'Pilih respons yang paling melayani, empatik, responsif, dan tetap sesuai aturan dalam situasi kerja atau masyarakat.',
        points: [
          'Pelayanan publik yang baik mengutamakan kebutuhan masyarakat, bukan kepentingan pribadi atau imbalan.',
          'Empati ditunjukkan dengan mendengarkan keluhan, memahami kesulitan orang lain, dan menawarkan solusi.',
          'Respons yang solutif menjelaskan prosedur dengan jelas dan membantu menyelesaikan masalah tanpa melanggar aturan.',
          'Hindari respons yang menolak mentah-mentah, mengabaikan keluhan, atau membeda-bedakan layanan.',
        ],
        formula: 'Skor 5: proaktif, empatik, solutif, dan tetap sesuai aturan',
        example:
          'Saat warga bingung mengurus berkas, Anda menjelaskan persyaratan dengan sabar dan membantu mengecek kelengkapannya.',
        strategy:
          'Cari opsi yang paling proaktif membantu, menghargai orang lain, dan tetap sesuai prosedur; opsi yang pasif atau mencari imbalan biasanya berskor rendah.',
        practiceTopic: 'Pelayanan publik',
      },
      {
        id: 'cpns-tkp-integritas',
        title: 'Integritas & anti-radikalisme',
        summary:
          'Tunjukkan kejujuran, konsistensi aturan, penolakan terhadap suap dan pelanggaran, serta sikap menolak ajakan anti-Pancasila.',
        points: [
          'Integritas berarti jujur, konsisten antara ucapan dan tindakan, serta berani menolak pelanggaran meskipun tidak diawasi.',
          'Temuan uang atau barang harus dicatat dan dikembalikan melalui prosedur, bukan disimpan atau dibagi.',
          'Ajakan yang bertentangan dengan Pancasila atau mendukung kekerasan harus ditolak, tidak disebarkan, dan dilaporkan kepada pihak berwenang.',
          'Laporkan pelanggaran melalui saluran resmi, bukan menyebarkan tuduhan tanpa bukti di media sosial.',
        ],
        formula: 'Skor 5: jujur, taat aturan, berani menolak pelanggaran, dan melapor sesuai prosedur',
        example:
          'Menemukan dompet berisi uang di area parkir kantor: Anda mencatat temuan dan menyerahkannya kepada petugas keamanan.',
        strategy:
          'Pilih opsi yang jujur, berani menolak pelanggaran, dan mengikuti prosedur resmi; hindari opsi diam, ikut melanggar, atau menyebarkan tanpa verifikasi.',
        practiceTopic: 'Integritas',
      },
      {
        id: 'cpns-tkp-kerjasama',
        title: 'Kerja sama, komunikasi, & sosial budaya',
        summary:
          'Bangun kerja sama, komunikasi terbuka, dan sikap menghargai perbedaan budaya dalam tim maupun lingkungan kerja.',
        points: [
          'Kerja sama berarti aktif berkontribusi, berbagi informasi, dan membantu rekan mencapai tujuan bersama.',
          'Komunikasi efektif menyampaikan informasi dengan jelas, mendengarkan pendapat orang lain, dan memberi umpan balik sopan.',
          'Sikap sosial budaya menghargai perbedaan latar belakang, agama, suku, dan cara kerja setiap anggota tim.',
          'Hindari opsi yang mengisolasi diri, memaksakan pendapat, atau menyalahkan rekan tanpa mencari solusi.',
        ],
        formula: 'Skor 5: aktif berkontribusi, terbuka berkomunikasi, dan menghargai perbedaan',
        example:
          'Saat rekan kesulitan memahami tugas baru, Anda menjelaskan alurnya dengan sabar dan berbagi contoh pekerjaan.',
        strategy:
          'Pilih opsi yang memperkuat kolaborasi dan komunikasi dua arah, lalu eliminasi opsi yang egois, pasif, atau memicu konflik.',
        practiceTopic: 'Kerja sama',
      },
      {
        id: 'cpns-tkp-adaptasi',
        title: 'Adaptasi, inisiatif, & prioritas kerja',
        summary:
          'Hadapi perubahan, aplikasi baru, dan beban kerja dengan inisiatif, kemauan belajar, serta pengelolaan prioritas yang rapi.',
        points: [
          'Adaptasi berarti menerima perubahan dan menyesuaikan cara kerja tanpa menunggu diperintah.',
          'Inisiatif ditunjukkan dengan mencari solusi, mempelajari keterampilan baru, dan mengusulkan perbaikan yang relevan.',
          'Teknologi informasi perlu dipelajari dan dimanfaatkan untuk meningkatkan efisiensi kerja.',
          'Prioritas kerja disusun berdasarkan urgensi dan kepentingan tugas, lalu dikomunikasikan bila ada tenggat bertabrakan.',
        ],
        formula: 'Skor 5: cepat beradaptasi, berinisiatif, terampil teknologi, dan mengelola prioritas',
        example:
          'Kantor menerapkan aplikasi baru: Anda mempelajarinya dan memakainya untuk mempercepat pekerjaan, lalu membantu rekan yang kesulitan.',
        strategy:
          'Pilih opsi yang aktif belajar dan mengelola tugas dengan matang; hindari opsi yang menunggu perintah, menolak perubahan, atau melempar tugas ke rekan.',
        practiceTopic: 'Adaptasi',
      },
    ],
  },
  {
    subjectId: 'tka-mat',
    title: 'Matematika',
    summary:
      'Materi inti aljabar dan fungsi, kalkulus dasar, trigonometri dan logaritma, serta bangun ruang, statistika, dan peluang.',
    topics: [
      {
        id: 'tka-mat-aljabar',
        title: 'Aljabar & fungsi',
        summary:
          'Selesaikan persamaan kuadrat, pertidaksamaan, fungsi, dan operasi aljabar tingkat SMA dengan langkah yang rapi.',
        points: [
          'Akar-akar persamaan kuadrat ax² + bx + c = 0 memenuhi x₁ + x₂ = −b/a dan x₁x₂ = c/a.',
          'Nilai x₁² + x₂² dapat dihitung dari jumlah dan hasil kali akar tanpa mencari akar satu per satu.',
          'Fungsi f(x) dievaluasi dengan substitusi nilai x, sedangkan komposisi f(g(x)) dihitung dari dalam ke luar.',
          'Pertidaksamaan diselesaikan dengan memindahkan suku, memfaktorkan, lalu menguji tanda pada garis bilangan.',
        ],
        formula: 'x₁ + x₂ = −b/a; x₁x₂ = c/a; x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂',
        example:
          'Untuk x² − 7x + 10 = 0, x₁ + x₂ = 7 dan x₁x₂ = 10, sehingga x₁² + x₂² = 49 − 20 = 29.',
        strategy:
          'Cek apakah jumlah dan hasil kali akar cukup, faktorkan bila mudah, dan substitusikan kembali untuk memastikan hasil.',
        practiceTopic: 'Persamaan kuadrat',
      },
      {
        id: 'tka-mat-kalkulus',
        title: 'Kalkulus dasar: limit, turunan, integral',
        summary:
          'Hitung limit fungsi, turunan, dan integral dasar menggunakan aturan pangkat serta substitusi yang tepat.',
        points: [
          'Limit bentuk 0/0 diselesaikan dengan memfaktorkan atau menyederhanakan bentuk aljabar lebih dulu.',
          'Turunan xⁿ adalah n xⁿ⁻¹; turunan konstanta nol dan turunan hasil kali memakai aturan perkalian.',
          'Integral tak tentu xⁿ adalah xⁿ⁺¹/(n + 1) + C untuk n ≠ −1.',
          'Integral tentu dievaluasi dengan antiturunan pada batas atas dikurangi batas bawah.',
        ],
        formula: 'd/dx (xⁿ) = n xⁿ⁻¹; ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C; ∫ₐᵇ f(x) dx = F(b) − F(a)',
        example:
          'Jika f(x) = 3x² − 4x + 1, maka f′(x) = 6x − 4 sehingga f′(2) = 12 − 4 = 8.',
        strategy:
          'Tentukan dulu jenis operasi yang diminta, sederhanakan bentuk fungsinya, lalu terapkan aturan turunan atau integral dengan cermat.',
        practiceTopic: 'Turunan',
      },
      {
        id: 'tka-mat-trigonometri',
        title: 'Trigonometri, logaritma, & barisan',
        summary:
          'Gunakan nilai trigonometri sudut istimewa, definisi logaritma, dan rumus barisan aritmetika atau geometri.',
        points: [
          'Nilai sudut istimewa: sin 30° = 1/2, cos 60° = 1/2, sin 45° = √2/2, dan tan 45° = 1.',
          'Identitas dasar sin²x + cos²x = 1 dan tan x = sin x / cos x.',
          'Logaritma ᵃlog b = c berarti aᶜ = b; ingat sifat ᵃlog (b × c) = ᵃlog b + ᵃlog c.',
          'Barisan aritmetika berselisih tetap b, sedangkan barisan geometri berasio tetap r.',
        ],
        formula: 'Uₙ = a + (n − 1)b; ᵃlog b = c ⇔ aᶜ = b',
        example:
          'sin 30° + cos 60° = 1/2 + 1/2 = 1; jika ²log x = 5, maka x = 2⁵ = 32.',
        strategy:
          'Ingat nilai sudut istimewa dan ubah bentuk logaritma ke bentuk pangkat, lalu hitung dengan teliti tanpa mengubah satuan sudut.',
        practiceTopic: 'Trigonometri',
      },
      {
        id: 'tka-mat-geometri',
        title: 'Bangun ruang, statistika, & peluang',
        summary:
          'Hitung volume dan luas bangun ruang, ukuran pemusatan data, serta peluang kejadian sederhana.',
        points: [
          'Volume kubus = s³, volume balok = p × l × t, dan luas permukaan kubus = 6s².',
          'Rata-rata = jumlah data ÷ banyak data; median adalah nilai tengah data terurut; modus nilai paling sering.',
          'Peluang kejadian = banyak hasil diharapkan ÷ banyak seluruh kemungkinan, lalu sederhanakan pecahannya.',
          'Pada soal cerita, samakan satuan volume atau panjang sebelum menghitung.',
        ],
        formula: 'V kubus = s³; V balok = p × l × t; P(A) = n(A) / n(S)',
        example:
          'Kubus dengan luas permukaan 150 cm² memiliki sisi 5 cm, sehingga volumenya 5³ = 125 cm³.',
        strategy:
          'Gambar bangun atau tulis data terurut lebih dulu, pilih rumus yang sesuai, dan periksa satuan serta penyederhanaan pecahan.',
        practiceTopic: 'Bangun ruang',
      },
    ],
  },
  {
    subjectId: 'tka-ind',
    title: 'Bahasa Indonesia',
    summary:
      'Materi inti gagasan utama dan makna kata, ejaan dan kalimat efektif, struktur jenis teks, serta majas dan sudut pandang.',
    topics: [
      {
        id: 'tka-ind-gagasan',
        title: 'Gagasan utama & makna kata',
        summary:
          'Temukan gagasan utama, simpulan, dan makna kata dalam teks dengan membaca kalimat kunci serta konteksnya.',
        points: [
          'Gagasan utama biasanya terdapat pada kalimat utama di awal atau akhir paragraf.',
          'Simpulan yang tepat didukung seluruh paragraf, bukan hanya satu kalimat pendukung.',
          'Makna kata dapat ditentukan dari konteks kalimat, kata lain yang sejajar, atau lawan kata di sekitarnya.',
          'Opsi yang terlalu mutlak atau menambah informasi di luar teks biasanya salah.',
        ],
        example:
          'Teks tentang perbaikan drainase dan partisipasi warga memiliki gagasan utama bahwa penanganan banjir perlu perbaikan drainase disertai partisipasi warga.',
        strategy:
          'Baca kalimat pertama dan terakhir, tandai kata kunci pertanyaan, lalu eliminasi opsi yang hanya memuat detail atau terlalu luas.',
        practiceTopic: 'Gagasan utama',
      },
      {
        id: 'tka-ind-kebahasaan',
        title: 'Ejaan, kalimat efektif, & konjungsi',
        summary:
          'Gunakan ejaan, kata baku, kata depan, kalimat efektif, dan konjungsi secara tepat dalam penulisan.',
        points: [
          'Kata baku mengikuti KBBI, misalnya praktik, izin, objek, dan analisis.',
          'Kata depan di dan ke ditulis terpisah saat menunjukkan tempat, misalnya di sekolah dan ke perpustakaan.',
          'Kalimat efektif tidak mengulang makna yang sama dan memiliki subjek serta predikat yang jelas.',
          'Konjungsi seperti tetapi, karena, sehingga, dan meskipun menandai hubungan pertentangan, sebab, akibat, atau konsesif.',
        ],
        formula: 'Kalimat efektif = subjek jelas + predikat jelas + hemat kata + logis',
        example:
          '“Siswa diminta membawa alat tulis dan kertas” lebih efektif daripada “Para siswa-siswa mengikuti lomba”.',
        strategy:
          'Periksa kata boros, kata baku, dan tanda baca pada tiap opsi, lalu pilih kalimat yang paling logis dan hemat kata.',
        practiceTopic: 'Kalimat efektif',
      },
      {
        id: 'tka-ind-struktur',
        title: 'Struktur & jenis teks',
        summary:
          'Kenali tujuan, struktur, dan ciri kebahasaan teks eksposisi, prosedur, deskripsi, negosiasi, dan pidato persuasif.',
        points: [
          'Teks eksposisi tersusun atas tesis, argumen, dan penegasan ulang.',
          'Teks prosedur memuat tujuan, alat dan bahan, serta langkah-langkah yang sering memakai kalimat perintah.',
          'Teks deskripsi menggambarkan objek dengan pancaindra, sedangkan teks negosiasi bertujuan mencapai kesepakatan.',
          'Pidato persuasif bertujuan meyakinkan pendengar dan sering memakai ajakan serta kata emotif.',
        ],
        formula: 'Eksposisi: tesis → argumen → penegasan ulang; Prosedur: tujuan → alat/bahan → langkah',
        example:
          'Kalimat “Pasirnya terasa hangat di telapak kaki” merupakan ciri teks deskripsi karena melibatkan pancaindra.',
        strategy:
          'Tentukan tujuan teks lebih dulu, ingat urutan strukturnya, lalu cocokkan ciri kalimat pada soal dengan jenis teks yang sesuai.',
        practiceTopic: 'Struktur teks eksposisi',
      },
      {
        id: 'tka-ind-majas',
        title: 'Majas & sudut pandang',
        summary:
          'Bedakan jenis majas dan tentukan sudut pandang penceritaan dalam kutipan teks sastra maupun nonsastra.',
        points: [
          'Personifikasi memberikan sifat manusia kepada benda atau alam, misalnya “angin membisikkan rahasia”.',
          'Simile memakai kata pembanding seperti, bagai, atau secepat, sedangkan metafora membandingkan langsung tanpa kata pembanding.',
          'Hiperbola melebih-lebihkan keadaan, misalnya “suaranya menggelegar memenuhi ruangan”.',
          'Sudut pandang orang pertama memakai aku atau saya, sedangkan orang ketiga memakai dia, ia, atau nama tokoh.',
        ],
        formula: 'Personifikasi: benda berperilaku manusia; Simile: A seperti B; Metafora: A adalah B',
        example:
          'Kalimat “Angin membisikkan rahasia di telinga malam” menggunakan majas personifikasi.',
        strategy:
          'Cari kata pembanding untuk membedakan simile dan metafora, lalu periksa siapa yang bercerita untuk menentukan sudut pandang.',
        practiceTopic: 'Majas',
      },
    ],
  },
  {
    subjectId: 'tka-ing',
    title: 'Bahasa Inggris',
    summary:
      'Materi inti tenses dan struktur kalimat, conditional dan passive voice, kosakata sinonim serta antonim, dan reading comprehension.',
    topics: [
      {
        id: 'tka-ing-tenses',
        title: 'Tenses & sentence structure',
        summary:
          'Pilih tense dan struktur kalimat bahasa Inggris yang tepat berdasarkan penanda waktu serta subjek kalimat.',
        points: [
          'Simple present memakai verb 1 dan menambah -s/-es untuk subjek he, she, it; penandanya every day dan usually.',
          'Present continuous memakai am/is/are + V-ing untuk kegiatan yang sedang berlangsung.',
          'Simple past memakai verb 2 dengan penanda yesterday atau last week.',
          'Present perfect memakai have/has + V3 untuk kegiatan yang berlanjut atau baru selesai, sering dengan since atau for.',
        ],
        formula: 'Simple present: S + V1(-s/-es); Simple future: S + will + V1; Present perfect: S + have/has + V3',
        example:
          'She goes to school every day; We have lived in Bandung since 2020; Tomorrow they will watch the match.',
        strategy:
          'Temukan penanda waktu dan subjek lebih dulu, lalu cocokkan bentuk kata kerja dengan pola tense yang sesuai.',
        practiceTopic: 'Simple present tense',
      },
      {
        id: 'tka-ing-grammar',
        title: 'Conditional, passive, question tag, & preposition',
        summary:
          'Kuasai pola conditional, passive voice, question tag, dan penggunaan preposition yang sering muncul di TKA.',
        points: [
          'Conditional type 3 memakai If + had + V3, S + would have + V3 untuk pengandaian masa lalu.',
          'Passive voice dibentuk dengan be + V3; simple past passive memakai was/were + V3.',
          'Question tag mengikuti auxiliary dan subjek kalimat utama, misalnya “She goes..., doesn’t she?”.',
          'Preposition seperti in, on, at, by, dan to mengikuti pola tetap yang perlu dihafalkan dalam frasa.',
        ],
        formula: 'If + S + had + V3, S + would have + V3; Passive: S + be + V3',
        example:
          'If I had known it earlier, I would have told you; The book was read by thousands of students last year.',
        strategy:
          'Tentukan jenis kalimat dan auxiliary yang sesuai, lalu periksa kesesuaian waktu, subjek, dan bentuk kata kerja sebelum memilih.',
        practiceTopic: 'Conditional',
      },
      {
        id: 'tka-ing-vocab',
        title: 'Vocabulary: synonym & antonym',
        summary:
          'Perluas kosakata bahasa Inggris dengan sinonim, antonim, dan petunjuk konteks dalam kalimat.',
        points: [
          'Synonym adalah kata dengan makna sama atau dekat, misalnya abundant = plentiful.',
          'Antonym adalah lawan kata, misalnya scarce berantonim dengan abundant.',
          'Gunakan petunjuk konteks, contoh, atau kata penghubung kontras seperti but untuk menebak makna kata.',
          'Perhatikan kelas kata: noun, verb, adjective, dan adverb harus cocok dengan posisi kata dalam kalimat.',
        ],
        formula: 'Sinonim: abundant = plentiful; Antonim: abundant ≠ scarce',
        example: 'The word “abundant” is closest in meaning to plentiful.',
        strategy:
          'Tentukan kelas kata yang dibutuhkan, baca konteks kalimat, lalu bandingkan semua opsi sebelum memilih sinonim atau antonim yang tepat.',
        practiceTopic: 'Synonym',
      },
      {
        id: 'tka-ing-reading',
        title: 'Reading comprehension & main idea',
        summary:
          'Temukan gagasan utama, informasi rinci, inferensi, dan makna kosakata dalam teks bahasa Inggris.',
        points: [
          'Main idea adalah inti keseluruhan teks, sering dinyatakan pada kalimat pertama atau terakhir.',
          'Detail questions dijawab dengan memindai kata kunci pertanyaan pada teks.',
          'Inference adalah simpulan yang didukung bukti teks, bukan pendapat pribadi.',
          'Vocabulary in context ditentukan dengan membaca kalimat sebelum dan sesudah kata yang ditanyakan.',
        ],
        example:
          'A passage about food waste in several countries has the main idea that solutions must depend on where the loss occurs.',
        strategy:
          'Baca pertanyaan lebih dulu, pindai kata kunci pada teks, lalu pilih opsi yang didukung bukti teks dan tidak terlalu luas.',
        practiceTopic: 'Main idea',
      },
    ],
  },
  {
    subjectId: 'tka-pen',
    title: 'Penalaran Akademik',
    summary:
      'Materi inti logika dan silogisme, pola bilangan, persentase dan rata-rata, serta interpretasi data, inferensi, dan logika urutan.',
    topics: [
      {
        id: 'tka-pen-logika',
        title: 'Logika & silogisme',
        summary:
          'Tarik simpulan yang sah dari premis, negasi, dan pernyataan majemuk menggunakan aturan logika dasar.',
        points: [
          'Silogisme kategoris: jika semua A adalah B dan x adalah A, maka x adalah B.',
          'Modus ponens: p ⇒ q dan p menghasilkan q; modus tollens: p ⇒ q dan ¬q menghasilkan ¬p.',
          'Negasi “semua A adalah B” adalah “ada A yang bukan B”.',
          'Simpulan yang sah tidak boleh menambah informasi atau memakai kata mutlak di luar premis.',
        ],
        formula: 'Semua A adalah B; x ∈ A ⇒ x ∈ B; p ⇒ q, p ⊢ q; p ⇒ q, ¬q ⊢ ¬p',
        example: 'Semua mamalia bernapas dengan paru-paru. Paus mamalia, jadi paus bernapas dengan paru-paru.',
        strategy:
          'Tulis premis secara ringkas, lalu pilih opsi yang hanya mengikuti premis tanpa asumsi tambahan.',
        practiceTopic: 'Silogisme',
      },
      {
        id: 'tka-pen-pola',
        title: 'Pola bilangan',
        summary:
          'Temukan aturan barisan angka melalui selisih, rasio, pola kuadrat, atau pola bertingkat untuk menentukan suku berikutnya.',
        points: [
          'Periksa selisih antarsuku untuk barisan aritmetika dan rasio antarsuku untuk barisan geometri.',
          'Barisan kuadrat bilangan seperti 1, 4, 9, 16, 25 memiliki suku ke-n = n².',
          'Deret panjang bisa bergantian antara dua pola berbeda pada suku ganjil dan genap.',
          'Uji pola yang ditemukan pada beberapa suku terakhir sebelum memilih jawaban.',
        ],
        formula: 'Aritmetika: Uₙ = a + (n − 1)b; Geometri: Uₙ = a × rⁿ⁻¹; Kuadrat: Uₙ = n²',
        example: 'Barisan 1, 4, 9, 16, 25, ... memiliki suku berikutnya 6² = 36.',
        strategy:
          'Tulis selisih atau rasio di bawah barisan, pertimbangkan pola kuadrat atau pola bergantian, lalu verifikasi pada semua suku.',
        practiceTopic: 'Pola bilangan',
      },
      {
        id: 'tka-pen-aritmetika',
        title: 'Persentase, perbandingan, rata-rata, & umur',
        summary:
          'Selesaikan soal persentase, perbandingan, rata-rata, dan usia dengan menerjemahkan kalimat menjadi persamaan sederhana.',
        points: [
          'Persentase dari suatu nilai dihitung dengan mengalikan persentase dalam bentuk desimal dengan nilai tersebut.',
          'Rata-rata = jumlah data ÷ banyak data; nilai yang hilang dicari dari total yang seharusnya.',
          'Perbandingan senilai dan berbalik nilai dibedakan dari apakah besarannya naik bersama atau berlawanan.',
          'Soal umur diselesaikan dengan memisalkan usia sekarang lalu menuliskan hubungan usia pada waktu yang disebut.',
        ],
        formula: 'p% × N = (p/100) × N; rata-rata = jumlah data ÷ banyak data',
        example:
          'Rata-rata lima nilai 78 dengan empat nilai diketahui 70, 80, 75, 85; nilai kelima = 5 × 78 − 310 = 80.',
        strategy:
          'Terjemahkan kalimat soal menjadi persamaan, samakan satuan, lalu substitusikan kembali hasil untuk memeriksa kebenarannya.',
        practiceTopic: 'Persentase',
      },
      {
        id: 'tka-pen-data',
        title: 'Data, inferensi, & logika urutan',
        summary:
          'Baca tabel, grafik, dan pernyataan untuk menarik inferensi serta menentukan urutan yang paling logis.',
        points: [
          'Simpulan yang sah harus didukung data atau premis, bukan perasaan atau pengetahuan umum di luar teks.',
          'Pada soal urutan, tulis posisi atau peringkat dari syarat yang paling pasti lebih dulu.',
          'Perhatikan kata kunci seperti selalu, mungkin, tidak, dan paling untuk menentukan cakupan simpulan.',
          'Periksa kembali setiap opsi terhadap semua syarat sebelum memilih jawaban.',
        ],
        formula: 'Simpulan sah = hanya mengikuti premis/data tanpa asumsi tambahan',
        example:
          'Jika Rina datang sebelum Sari, lalu Tono dan Dedi datang setelah Sari, maka urutan paling awal dilayani adalah Rina.',
        strategy:
          'Susun tabel atau sketsa urutan dari syarat yang diketahui, lalu uji opsi dengan semua syarat yang diberikan.',
        practiceTopic: 'Inferensi',
      },
    ],
  },
  {
    subjectId: 'smp-mat',
    title: 'Matematika',
    summary:
      'Materi inti TKA SMP: operasi bilangan, persamaan linear satu variabel, geometri dan pengukuran, serta data dan peluang.',
    topics: [
      {
        id: 'smp-mat-bilangan',
        title: 'Bilangan bulat & operasi',
        summary:
          'Hitung bilangan bulat, pecahan, desimal, dan persen dengan urutan operasi yang benar.',
        points: [
          'Kerjakan operasi dalam kurung lebih dulu, lalu perkalian atau pembagian, terakhir penjumlahan atau pengurangan.',
          'Pada bilangan negatif: a − (−b) = a + b dan (−a) × (−b) = ab.',
          'Samakan penyebut sebelum menjumlahkan atau mengurangkan pecahan.',
          'KPK membantu menyamakan penyebut, sedangkan FPB membantu membagi rata.',
        ],
        formula: 'a/b + c/d = (a × d + c × b) / (b × d)',
        example: '−12 + 5 × (−3) = −12 + (−15) = −27.',
        strategy: 'Kerjakan urutan operasi dengan teliti, ubah pecahan ke bentuk yang sama, dan cek kembali tanda bilangan negatif sebelum memilih jawaban.',
        practiceTopic: 'Bilangan bulat & operasi',
      },
      {
        id: 'smp-mat-aljabar',
        title: 'Persamaan linear satu variabel',
        summary:
          'Cari nilai variabel dengan menjaga keseimbangan kedua ruas persamaan atau pertidaksamaan.',
        points: [
          'Operasi yang dikenakan pada satu ruas harus dikenakan juga pada ruas lainnya.',
          'Kumpulkan suku yang memuat variabel di satu ruas dan konstanta di ruas lain.',
          'Jika mengalikan atau membagi pertidaksamaan dengan bilangan negatif, tanda pertidaksamaan dibalik.',
          'Periksa kembali dengan memasukkan nilai variabel ke persamaan awal.',
        ],
        formula: 'ax + b = c  →  x = (c − b) / a, dengan a ≠ 0',
        example: '3x − 7 = 14 → 3x = 21 → x = 7.',
        strategy: 'Pindahkan suku dengan rapi, tulis langkah penyelesaian, lalu substitusikan nilai x ke persamaan awal untuk memastikan jawaban benar.',
        practiceTopic: 'Persamaan linear satu variabel',
      },
      {
        id: 'smp-mat-geometri',
        title: 'Geometri & pengukuran',
        summary:
          'Hitung keliling, luas, dan volume bangun datar maupun bangun ruang, termasuk pemakaian teorema Pythagoras.',
        points: [
          'Keliling persegi panjang = 2 × (panjang + lebar); luasnya = panjang × lebar.',
          'Luas segitiga = ½ × alas × tinggi; luas lingkaran = π × r².',
          'Volume balok = panjang × lebar × tinggi; volume kubus = s³.',
          'Pada segitiga siku-siku berlaku c² = a² + b², dengan c sisi miring.',
        ],
        formula: 'c² = a² + b²',
        example: 'Balok 10 cm × 6 cm × 4 cm memiliki volume 10 × 6 × 4 = 240 cm³.',
        strategy: 'Gambar sketsa, tulis besaran yang diketahui, pilih rumus yang sesuai, dan pastikan satuan akhir sudah benar.',
        practiceTopic: 'Geometri & pengukuran',
      },
      {
        id: 'smp-mat-data',
        title: 'Data & peluang',
        summary:
          'Menyajikan data dan menghitung ukuran pemusatan serta peluang kejadian sederhana.',
        points: [
          'Rata-rata (mean) = jumlah seluruh data ÷ banyak data.',
          'Median adalah nilai tengah setelah data diurutkan; modus adalah nilai yang paling sering muncul.',
          'Peluang kejadian = banyak kejadian yang diharapkan ÷ banyak seluruh kemungkinan.',
          'Nilai peluang selalu berada di antara 0 dan 1.',
        ],
        formula: 'P(A) = n(A) / n(S)',
        example: 'Peluang muncul mata dadu genap = 3/6 = 1/2.',
        strategy: 'Urutkan data lebih dulu untuk median, hitung jumlah data dengan cermat untuk rata-rata, dan sederhanakan pecahan peluang.',
        practiceTopic: 'Data & peluang',
      },
    ],
  },
  {
    subjectId: 'smp-ind',
    title: 'Bahasa Indonesia',
    summary:
      'Materi inti literasi membaca teks informasi dan fiksi, ejaan dan kebahasaan, serta struktur berbagai jenis teks.',
    topics: [
      {
        id: 'smp-ind-informasi',
        title: 'Membaca teks informasi',
        summary:
          'Temukan gagasan utama, informasi tersurat, simpulan, dan makna kata dalam teks informasi.',
        points: [
          'Gagasan utama biasanya terletak pada kalimat utama di awal atau akhir paragraf.',
          'Informasi tersurat ditulis langsung di teks; informasi tersirat perlu disimpulkan.',
          'Bedakan fakta yang dapat diverifikasi dari opini yang berisi pendapat penulis.',
          'Pahami makna kata dengan melihat kalimat atau konteks di sekitarnya.',
        ],
        example: 'Ungkapan “menurut saya” biasanya menandai opini penulis.',
        strategy: 'Baca kalimat pertama dan terakhir tiap paragraf, tandai kata kunci pertanyaan, lalu cocokkan opsi dengan isi teks tanpa menambah asumsi.',
        practiceTopic: 'Membaca teks informasi',
      },
      {
        id: 'smp-ind-fiksi',
        title: 'Membaca teks fiksi',
        summary:
          'Kenali unsur cerita, watak tokoh, latar, sudut pandang, majas, dan amanat dalam teks fiksi.',
        points: [
          'Unsur intrinsik cerita meliputi tema, tokoh, alur, latar, sudut pandang, dan amanat.',
          'Watak tokoh dapat disimpulkan dari ucapan, tindakan, dan tanggapan tokoh lain.',
          'Latar meliputi tempat, waktu, dan suasana terjadinya peristiwa.',
          'Majas personifikasi memberikan sifat manusia kepada benda atau alam, misalnya “angin berbisik”.',
        ],
        example: 'Kalimat “Ibu membaca harapan di matanya” menggunakan majas metafora.',
        strategy: 'Identifikasi tokoh, latar, dan peristiwa, lalu hubungkan bukti dalam kutipan dengan sifat tokoh atau majas yang ditanyakan.',
        practiceTopic: 'Membaca teks fiksi',
      },
      {
        id: 'smp-ind-ejaan',
        title: 'Ejaan & kebahasaan',
        summary:
          'Gunakan ejaan, kata baku, kata depan, imbuhan, tanda baca, dan kalimat efektif secara tepat.',
        points: [
          'Kata depan “di” dan “ke” ditulis terpisah ketika menunjukkan tempat, misalnya “di rumah” dan “ke sekolah”.',
          'Kata baku mengikuti KBBI, contohnya izin, praktik, dan objek.',
          'Awalan me- berubah bentuk sesuai huruf awal kata dasar, misalnya membaca, menulis, dan mengolah.',
          'Kalimat efektif hemat kata, logis, dan tidak mengulang makna yang sama.',
        ],
        example: '“Para siswa diharapkan hadir tepat waktu” lebih efektif daripada “Para siswa-siswa diharapkan hadir tepat waktu”.',
        strategy: 'Baca setiap opsi secara utuh, periksa kata depan, imbuhan, dan pengulangan makna, lalu buang opsi yang boros kata.',
        practiceTopic: 'Ejaan & kebahasaan',
      },
      {
        id: 'smp-ind-teks',
        title: 'Struktur & kebahasaan teks',
        summary:
          'Kenali tujuan dan struktur teks eksposisi, prosedur, deskripsi, eksplanasi, negosiasi, dan pidato persuasif.',
        points: [
          'Teks eksposisi tersusun atas tesis, argumen, dan penegasan ulang.',
          'Teks prosedur memuat tujuan, alat dan bahan, serta langkah-langkah yang sering memakai kalimat perintah.',
          'Teks deskripsi menggambarkan objek dengan pancaindra; teks eksplanasi menjelaskan proses sebab-akibat.',
          'Teks negosiasi mencapai persetujuan; pidato persuasif bertujuan meyakinkan pendengar.',
        ],
        example: 'Kalimat “Pasirnya terasa hangat di telapak kaki” merupakan ciri teks deskripsi.',
        strategy: 'Kenali tujuan teks dari kalimat pembuka, ingat urutan struktur tiap jenis teks, dan cocokkan ciri kebahasaan dengan pilihan.',
        practiceTopic: 'Struktur & kebahasaan teks',
      },
    ],
  },
  {
    subjectId: 'smp-ing',
    title: 'Bahasa Inggris',
    summary:
      'Materi inti kosakata, tenses dasar, pemahaman bacaan, dan jenis-jenis teks bahasa Inggris untuk SMP.',
    topics: [
      {
        id: 'smp-ing-vocab',
        title: 'Vocabulary',
        summary:
          'Perluas kosakata dengan sinonim, antonim, dan petunjuk konteks dalam kalimat.',
        points: [
          'Sinonim adalah kata yang maknanya sama, misalnya happy = glad.',
          'Antonim adalah lawan kata, misalnya ancient ↔ modern dan borrow ↔ lend.',
          'Gunakan petunjuk konteks dalam kalimat untuk menebak makna kata baru.',
          'Perhatikan jenis kata: noun, verb, adjective, dan adverb.',
        ],
        example: '“Give up” berarti menyerah atau stop trying.',
        strategy: 'Gunakan konteks kalimat dan jenis kata untuk menebak makna, lalu bandingkan semua opsi sebelum menentukan sinonim atau antonim.',
        practiceTopic: 'Vocabulary',
      },
      {
        id: 'smp-ing-tenses',
        title: 'Grammar: tenses',
        summary:
          'Gunakan simple present, present continuous, simple past, present perfect, dan simple future sesuai keterangan waktu.',
        points: [
          'Simple present memakai verb 1 (ditambah -s/-es untuk he, she, it) dan penanda every day, usually.',
          'Present continuous memakai am/is/are + V-ing untuk kegiatan yang sedang berlangsung.',
          'Simple past memakai verb 2 dan penanda yesterday, last week.',
          'Present perfect memakai have/has + V3 untuk kegiatan yang dimulai di masa lalu dan masih berlanjut, sering dengan since atau for.',
        ],
        formula: 'Simple future: S + will + verb 1',
        example: 'We have lived in Bandung since 2020.',
        strategy: 'Temukan penanda waktu dan subjek kalimat lebih dulu, lalu pilih pola tense yang cocok dengan penanda tersebut.',
        practiceTopic: 'Grammar: tenses',
      },
      {
        id: 'smp-ing-reading',
        title: 'Reading comprehension',
        summary:
          'Latih menemukan gagasan utama, informasi rinci, rujukan kata, dan tujuan teks bacaan.',
        points: [
          'Gagasan utama sering muncul di kalimat pertama atau terakhir paragraf.',
          'Informasi rinci diambil langsung dari kata kunci pada pertanyaan.',
          'Kata ganti seperti it, they, dan this merujuk pada kata benda yang disebut sebelumnya.',
          'Tujuan teks dapat dikenali dari jenis teks dan isinya, misalnya mengundang, mengumumkan, atau bercerita.',
        ],
        example: 'Pertanyaan “What is the text mainly about?” menanyakan gagasan utama teks.',
        strategy: 'Baca pertanyaan sebelum teks, temukan kata kunci di bacaan, dan gunakan kalimat pendukung untuk memastikan jawaban.',
        practiceTopic: 'Reading comprehension',
      },
      {
        id: 'smp-ing-texts',
        title: 'Text types',
        summary:
          'Kenali tujuan, ciri, dan struktur teks narrative, descriptive, procedure, recount, announcement, dan invitation.',
        points: [
          'Narrative text aims to entertain the readers with a story.',
          'Descriptive text describes a particular place, person, or object in detail.',
          'Procedure text gives steps to make or do something and usually starts with a goal.',
          'Recount text retells past events in order; announcement and invitation give information or invite someone.',
        ],
        example: 'A birthday invitation usually contains the event, date, time, and place.',
        strategy: 'Hafalkan tujuan dan ciri utama tiap jenis teks, lalu cocokkan struktur atau kalimat khas pada soal dengan jenis teks yang sesuai.',
        practiceTopic: 'Text types',
      },
    ],
  },
  {
    subjectId: 'smp-ipa',
    title: 'IPA',
    summary:
      'Materi inti gerak dan gaya, massa jenis dan pengukuran, sistem organ dan ekosistem, serta listrik dan magnet.',
    topics: [
      {
        id: 'smp-ipa-gerak',
        title: 'Gerak & gaya',
        summary:
          'Pahami kecepatan, perpindahan, resultan gaya, hukum Newton, dan gesekan dalam kehidupan sehari-hari.',
        points: [
          'Kecepatan = jarak ÷ waktu; perpindahan hanya melihat posisi awal dan akhir.',
          'Gaya searah dijumlahkan, sedangkan gaya berlawanan arah dikurangkan.',
          'Hukum I Newton menyatakan benda mempertahankan keadaannya (inersia) jika resultan gaya nol.',
          'Gaya gesek dapat merugikan atau menguntungkan, misalnya sol sepatu kasar mencegah tergelincir.',
        ],
        formula: 'v = s / t  dan  F = m × a',
        example: 'Mobil yang menempuh 120 m dalam 8 s memiliki kecepatan 15 m/s.',
        strategy: 'Tulis besaran yang diketahui dan dicari, konversi satuan, lalu pilih rumus gerak atau gaya yang cocok sebelum menghitung.',
        practiceTopic: 'Gerak & gaya',
      },
      {
        id: 'smp-ipa-massa',
        title: 'Massa jenis & pengukuran',
        summary:
          'Hitung massa jenis benda serta gunakan alat ukur massa, volume, dan suhu dengan tepat.',
        points: [
          'Massa jenis = massa ÷ volume, dengan satuan g/cm³ atau kg/m³.',
          'Volume benda tidak beraturan diukur dengan selisih volume air sebelum dan sesudah benda tenggelam.',
          'Benda terapung jika massa jenis benda lebih kecil daripada massa jenis zat cair.',
          'Alat ukur harus dibaca sesuai skala dan satuan SI, misalnya kilogram untuk massa.',
        ],
        formula: 'ρ = m / V',
        example: 'Benda 200 g bervolume 25 cm³ memiliki massa jenis 8 g/cm³.',
        strategy: 'Catat massa dan volume dengan satuan sama, gunakan rumus massa jenis, dan bandingkan hasilnya dengan massa jenis zat cair untuk soal terapung.',
        practiceTopic: 'Massa jenis & pengukuran',
      },
      {
        id: 'smp-ipa-organ',
        title: 'Sistem organ & ekosistem',
        summary:
          'Kenali organ utama tubuh manusia, fotosintesis, rantai makanan, simbiosis, dan komponen ekosistem.',
        points: [
          'Usus halus menyerap sari makanan; alveolus di paru-paru tempat pertukaran oksigen dan karbon dioksida.',
          'Jantung manusia memiliki empat ruang: dua serambi dan dua bilik.',
          'Fotosintesis membutuhkan karbon dioksida, air, cahaya, dan klorofil serta menghasilkan oksigen dan glukosa.',
          'Dalam ekosistem, komponen biotik (makhluk hidup) berinteraksi dengan komponen abiotik (cahaya, air, tanah, udara).',
        ],
        example: 'Kupu-kupu dan bunga merupakan simbiosis mutualisme karena saling menguntungkan.',
        strategy: 'Hubungkan fungsi organ dengan sistemnya, ingat urutan proses fotosintesis dan rantai makanan, lalu eliminasi opsi yang bertentangan.',
        practiceTopic: 'Sistem organ & ekosistem',
      },
      {
        id: 'smp-ipa-listrik',
        title: 'Listrik & magnet',
        summary:
          'Hitung tegangan, arus, hambatan, dan energi listrik serta pahami sifat magnet dan elektromagnet.',
        points: [
          'Hukum Ohm: tegangan = arus × hambatan (V = I × R).',
          'Hambatan seri dijumlahkan, sedangkan hambatan paralel memiliki hambatan total lebih kecil daripada tiap hambatan.',
          'Energi listrik (kWh) = daya (kW) × waktu (jam).',
          'Kutub magnet senama tolak-menolak; elektromagnet makin kuat jika arus dan jumlah lilitan diperbesar.',
        ],
        formula: 'V = I × R',
        example: 'Resistor 12 Ω dengan arus 0,5 A memiliki tegangan 6 V.',
        strategy: 'Tentukan rangkaian seri atau paralel, hitung hambatan total, lalu gunakan hukum Ohm atau rumus energi listrik dengan satuan yang konsisten.',
        practiceTopic: 'Listrik & magnet',
      },
    ],
  },
  {
    subjectId: 'smp-ips',
    title: 'IPS',
    summary:
      'Materi inti skala dan peta, sejarah Indonesia, kegiatan ekonomi, serta interaksi sosial dan globalisasi.',
    topics: [
      {
        id: 'smp-ips-peta',
        title: 'Skala & peta',
        summary:
          'Baca komponen peta dan hitung jarak sebenarnya menggunakan skala.',
        points: [
          'Skala adalah perbandingan jarak pada peta dengan jarak sebenarnya.',
          'Jarak sebenarnya = jarak pada peta × skala; ubah satuan cm ke km dengan membagi 100.000.',
          'Legenda menjelaskan simbol peta, sedangkan mata angin menunjukkan arah.',
          'Skala 1:5.000 lebih detail daripada 1:1.000.000 karena mewakili wilayah yang lebih sempit.',
        ],
        formula: 'Jarak sebenarnya = jarak peta × skala',
        example: 'Jarak peta 4 cm berskala 1:500.000 sama dengan 2.000.000 cm = 20 km.',
        strategy: 'Samakan satuan jarak, kalikan atau bagi sesuai skala, dan ubah cm ke km dengan membagi 100.000.',
        practiceTopic: 'Skala & peta',
      },
      {
        id: 'smp-ips-sejarah',
        title: 'Sejarah Indonesia',
        summary:
          'Telusuri masa Hindu-Buddha, kerajaan maritim, kolonialisme, pergerakan nasional, hingga proklamasi kemerdekaan.',
        points: [
          'Sriwijaya merupakan kerajaan maritim bercorak Buddha berpusat di Palembang; Borobudur peninggalan Dinasti Syailendra.',
          'Majapahit mencapai puncak kejayaan pada masa Hayam Wuruk dengan Patih Gajah Mada.',
          'VOC didirikan tahun 1602 untuk menguasai perdagangan rempah-rempah; Budi Utomo (1908) menandai Kebangkitan Nasional.',
          'Proklamasi Kemerdekaan dibacakan Soekarno didampingi Mohammad Hatta pada 17 Agustus 1945.',
        ],
        example: 'Peristiwa Rengasdengklok mendesak Soekarno dan Hatta segera memproklamasikan kemerdekaan.',
        strategy: 'Kelompokkan peristiwa berdasarkan masa, ingat tokoh dan tempat kunci, lalu cocokkan tahun atau nama dengan opsi secara cermat.',
        practiceTopic: 'Sejarah Indonesia',
      },
      {
        id: 'smp-ips-ekonomi',
        title: 'Kegiatan ekonomi',
        summary:
          'Pahami produksi, distribusi, konsumsi, kelangkaan, motif ekonomi, dan koperasi.',
        points: [
          'Produksi menghasilkan barang atau jasa, distribusi menyalurkannya, dan konsumsi memakai barang atau jasa.',
          'Kelangkaan terjadi karena kebutuhan manusia tidak terbatas sedangkan sumber daya terbatas.',
          'Motif ekonomi adalah alasan seseorang melakukan tindakan ekonomi.',
          'Koperasi adalah badan usaha berasaskan kekeluargaan yang menyejahterakan anggotanya.',
        ],
        example: 'Barter adalah tukar-menukar barang tanpa menggunakan uang.',
        strategy: 'Bedakan produksi, distribusi, dan konsumsi dari kata kuncinya, lalu ingat contoh motif ekonomi, kelangkaan, dan koperasi.',
        practiceTopic: 'Kegiatan ekonomi',
      },
      {
        id: 'smp-ips-sosial',
        title: 'Interaksi sosial & globalisasi',
        summary:
          'Kenali syarat dan bentuk interaksi sosial, akulturasi, serta dampak globalisasi dan sikap menghadapinya.',
        points: [
          'Interaksi sosial memerlukan kontak sosial dan komunikasi.',
          'Bentuk asosiatif mengarah pada persatuan, misalnya kerja sama, akomodasi, dan asimilasi; konflik dan persaingan bersifat disosiatif.',
          'Akulturasi adalah perpaduan budaya tanpa menghilangkan ciri khas budaya asli.',
          'Globalisasi memberi akses informasi cepat, tetapi dapat melunturkan budaya lokal jika tidak disikapi secara selektif.',
        ],
        example: 'Menyaring budaya asing sesuai nilai Pancasila adalah sikap bijak menghadapi globalisasi.',
        strategy: 'Kenali kata kunci kontak sosial, komunikasi, asosiatif, atau akulturasi, lalu nilai dampak globalisasi dari sudut pandang positif atau negatif.',
        practiceTopic: 'Interaksi sosial & globalisasi',
      },
    ],
  },
  {
    subjectId: 'smp-ppkn',
    title: 'Pendidikan Pancasila',
    summary:
      'Materi inti Pancasila, norma dan konstitusi, Bhinneka Tunggal Ika, serta hak dan kewajiban warga negara.',
    topics: [
      {
        id: 'smp-ppkn-pancasila',
        title: 'Pancasila',
        summary:
          'Pahami sejarah perumusan, lambang, nilai, dan kedudukan Pancasila sebagai dasar negara serta ideologi terbuka.',
        points: [
          'Ir. Soekarno menyampaikan usulan dasar negara pada 1 Juni 1945; rumusan Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat.',
          'Lambang sila: bintang (sila 1), rantai (sila 2), pohon beringin (sila 3), kepala banteng (sila 4), padi dan kapas (sila 5).',
          'Musyawarah untuk mufakat mencerminkan sila keempat; menghargai hasil karya orang lain mencerminkan sila kelima.',
          'Sebagai ideologi terbuka, Pancasila dapat menyesuaikan perkembangan zaman tanpa mengubah nilai dasarnya.',
        ],
        example: 'Bersikap adil kepada semua teman merupakan pengamalan sila kelima.',
        strategy: 'Hafalkan lambang dan bunyi tiap sila, lalu cocokkan perilaku pada soal dengan nilai sila yang paling sesuai.',
        practiceTopic: 'Pancasila',
      },
      {
        id: 'smp-ppkn-norma',
        title: 'Norma & konstitusi',
        summary:
          'Bedakan jenis norma dalam masyarakat dan pahami kedudukan UUD 1945 dalam hierarki hukum.',
        points: [
          'Norma agama bersumber dari Tuhan, norma kesusilaan dari hati nurani, norma kesopanan dari kebiasaan masyarakat, dan norma hukum dari negara.',
          'Norma hukum memiliki sanksi paling tegas dan memaksa.',
          'UUD 1945 disahkan PPKI pada 18 Agustus 1945 dan merupakan peraturan tertinggi.',
          'MPR berwenang mengubah UUD; UUD 1945 telah diamandemen empat kali pada 1999–2002.',
        ],
        example: 'Membayar pajak adalah ketaatan pada norma hukum.',
        strategy: 'Ingat sumber dan sanksi tiap norma, serta kedudukan UUD 1945; untuk soal tanggal dan lembaga, cocokkan dengan fakta konstitusi.',
        practiceTopic: 'Norma & konstitusi',
      },
      {
        id: 'smp-ppkn-bhinneka',
        title: 'Bhinneka Tunggal Ika',
        summary:
          'Pahami arti semboyan bangsa, pentingnya toleransi, persatuan, dan sikap bijak terhadap informasi provokatif.',
        points: [
          'Bhinneka Tunggal Ika berasal dari kitab Sutasoma karya Mpu Tantular dan berarti berbeda-beda tetapi tetap satu.',
          'Bahasa Indonesia menjadi alat pemersatu antarsuku dan daerah.',
          'Toleransi berarti menghormati perbedaan suku, agama, ras, dan budaya tanpa mengganggu ibadah orang lain.',
          'Gotong royong memperkuat persatuan; pesan kebencian atau hoaks harus dicek kebenarannya dan tidak disebarkan.',
        ],
        example: 'Membersihkan lingkungan bersama warga berbeda suku mencerminkan persatuan.',
        strategy: 'Fokus pada sikap toleran, gotong royong, dan cek fakta; eliminasi opsi yang memaksakan kehendak atau menyebarkan kebencian.',
        practiceTopic: 'Bhinneka Tunggal Ika',
      },
      {
        id: 'smp-ppkn-hak',
        title: 'Hak & kewajiban',
        summary:
          'Seimbangkan hak dan kewajiban di rumah, sekolah, dan masyarakat serta hormati hasil musyawarah.',
        points: [
          'Hak adalah sesuatu yang layak diterima, misalnya siswa memperoleh pelajaran dan bimbingan.',
          'Kewajiban adalah sesuatu yang harus dilakukan, misalnya menaati tata tertib dan mengerjakan tugas.',
          'Pasal 27 ayat (1) UUD 1945 menjamin persamaan kedudukan warga negara di dalam hukum dan pemerintahan.',
          'Kewajiban warga negara antara lain membayar pajak dan menjaga keamanan lingkungan; hasil musyawarah dilaksanakan dengan tanggung jawab.',
        ],
        example: 'Membantu orang tua di rumah adalah kewajiban anak dalam keluarga.',
        strategy: 'Bedakan hak dan kewajiban dari arah kata kerja, lalu ingat pasal konstitusi serta sikap tanggung jawab dalam musyawarah.',
        practiceTopic: 'Hak & kewajiban',
      },
    ],
  },
];
