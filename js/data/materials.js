// Ringkasan materi inti SMP/MTs untuk pendamping bank soal.
// Setiap topik dipetakan ke nama topik bank soal lewat practiceTopic.

export const MATERIALS = [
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
