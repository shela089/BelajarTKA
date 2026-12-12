import type { HistoryChapter } from '../types';

export const materialsPart1: HistoryChapter[] = [
  {
    id: 'set-01',
    setCode: 'SET 01',
    grade: 'Kelas 10',
    eraKey: 'praaksara',
    title: 'Prinsip Ilmu dan Penelitian Sejarah',
    subtitle: 'Definisi, Ciri Utama, Ruang Lingkup, Metodologi & Ilmu Bantu Sejarah',
    description:
      'Memahami hakikat sejarah sebagai peristiwa, kisah, ilmu, dan seni, serta langkah penelitian sejarah (heuristik, kritik, interpretasi, historiografi).',
    tag: 'Disusun oleh Tim Sejarah BelajarTKA',
    bgTone: 'lavender',
    illustration: 'scroll',
    recommendedPackageId: 'paket-1',
    sections: [
      {
        id: 's01-definisi',
        title: 'A. Definisi & Ciri Utama Sejarah',
        summary:
          'Sejarah berasal dari bahasa Arab "Syajarotun" (pohon), bahasa Inggris "history" (masa lampau), bahasa Yunani "historia" (ilmu), dan bahasa Jerman "geschichte" (sesuatu yang telah terjadi).',
        points: [
          'Herodotus: Sejarah tidak selalu berkembang ke depan dengan arah yang pasti, melainkan ditentukan oleh keadaan manusia.',
          'Ibnu Khaldun: Catatan tentang masyarakat umum atau peradaban manusia tentang perubahan yang terjadi pada watak masyarakat saat itu.',
          'Edward Hallet Carr: Proses interaksi serba terus antara sejarawan dengan fakta-fakta yang ada padanya, dialog tiada henti antara masa sekarang dengan masa silam.',
          'Ciri Utama Sejarah (1) Unik: hanya terjadi sekali dan tidak pernah berulang; (2) Abadi: tidak berubah dan dikenang sepanjang masa; (3) Penting: menentukan kehidupan manusia masa lalu, kini, dan depan.',
        ],
        highlight:
          'Kesimpulan penting: Sejarah adalah masa lalu yang melibatkan manusia dan berpengaruh besar, tetapi tidak semua masa lalu adalah sejarah.',
      },
      {
        id: 's01-hakikat',
        title: 'B. Hakikat & Ruang Lingkup Sejarah',
        summary:
          'Sejarah memiliki empat dimensi hakikat yang saling melengkapi dalam memahami peristiwa masa lampau.',
        points: [
          'Sejarah sebagai Peristiwa: Kejadian atau kenyataan sebenarnya pada masa lampau yang rasional, memiliki bukti dan saksi, serta berpengaruh terhadap kehidupan manusia.',
          'Sejarah sebagai Kisah: Rekonstruksi peristiwa masa lalu berdasarkan memori, kesan, atau tafsiran manusia (bersifat subjektif).',
          'Sejarah sebagai Ilmu: Pengetahuan masa lampau yang disusun sistematis dan metodis dengan syarat: (1) Empiris, (2) Memiliki objek (manusia), (3) Memiliki teori, dan (4) Memiliki metode.',
          'Sejarah sebagai Seni: Mengedepankan estetika melalui intuisi, imajinasi, emosi, dan gaya bahasa (misalnya pada novel sejarah, lukisan, film, drama).',
        ],
      },
      {
        id: 's01-metodologi',
        title: 'C. Metodologi, Sumber & Konsep Sejarah',
        summary:
          'Empat tahapan penelitian sejarah serta konsep ruang dan waktu (sinkronik, diakronik, periodisasi, kronologi).',
        points: [
          '1. Heuristik: Mencari, mengumpulkan, dan menghimpun jejak-jejak masa lampau sebagai data/fakta.',
          '2. Kritik/Verifikasi: Menguji sumber melalui Kritik Ekstern (keaslian/fisik sumber) dan Kritik Intern (kredibilitas isi informasi).',
          '3. Interpretasi: Menafsirkan sumber-sumber sejarah (perbedaan interpretasi muncul akibat perbedaan pandangan, wawasan, ketertarikan, ideologi, kepentingan, latar sosial, dan tujuan).',
          '4. Historiografi: Tahap akhir penulisan sejarah dengan menyusun fakta yang telah teruji kebenarannya.',
          'Sumber Sejarah berdasarkan jenis: Benda (fosil, patung, bangunan), Tulisan (prasasti, koran, majalah), Lisan (wawancara). Berdasarkan kebenaran: Primer (pelaku/saksi langsung) & Sekunder (pengarang/sumber lain).',
          'Konsep Sejarah: Periodisasi (pembabakan berdasarkan jiwa zaman/zeitgeist), Kronologi (urutan waktu kejadian), Sinkronik (meluas dalam ruang, terbatas dalam waktu), Diakronik (meluas dalam waktu, terbatas dalam ruang).',
        ],
      },
      {
        id: 's01-ilmubantu',
        title: 'D. Ilmu Bantu Sejarah',
        summary: 'Cabang ilmu pendukung yang digunakan sejarawan untuk mengkaji bukti masa lampau.',
        points: [
          'Metode Karbon (Karbon-14): Menentukan umur sampel arkeologi, geologi, dan hidrogeologi.',
        ],
        table: {
          headers: ['Ilmu Bantu', 'Objek Kajian'],
          rows: [
            ['Paleoantropologi', 'Fosil manusia purba'],
            ['Arkeologi', 'Benda-benda kuno (artefak)'],
            ['Paleografi', 'Tulisan-tulisan kuno pada masa lampau'],
            ['Epigrafi', 'Cara membaca, menanggali, & mengidentifikasi tulisan pada benda keras (prasasti)'],
            ['Ikonografi', 'Arca atau patung-patung dari zaman prasejarah sampai sejarah'],
            ['Numismatik', 'Mata uang (koin), asal-usul, teknik pembuatan, sejarah, dan seninya'],
            ['Genealogi', 'Asal-usul nenek moyang atau keturunan keluarga'],
            ['Filologi', 'Naskah-naskah kuno'],
            ['Etnografi', 'Kebudayaan di dalam suku bangsa'],
            ['Geologi & Topografi', 'Lapisan bumi (geologi) dan bentuk permukaan bumi (topografi)'],
            ['Stratigrafi & Tipologi', 'Lapisan tanah (stratigrafi) dan pengelompokan bentuk/tipe benda (tipologi)'],
          ],
        },
      },
    ],
  },
  {
    id: 'set-02',
    setCode: 'SET 02',
    grade: 'Kelas 10',
    eraKey: 'praaksara',
    title: 'Praaksara & Nenek Moyang Nusantara',
    subtitle: 'Pembabakan Geologi, Arkeologi (Zaman Batu-Logam) & Teori Asal-Usul',
    description:
      'Pelajari jejak kehidupan manusia purba dari zaman Arkaekum hingga Perundagian serta teori migrasi nenek moyang bangsa Indonesia.',
    tag: 'Materi Inti Kelas 10 • Set 02',
    bgTone: 'lavender',
    illustration: 'candi',
    recommendedPackageId: 'paket-1',
    sections: [
      {
        id: 's02-geologi',
        title: 'A. Pembabakan Praaksara Berdasarkan Geologi',
        summary:
          'Praaksara (zaman Nirleka) adalah masa ketika catatan sejarah tertulis belum ada. Secara geologis terbagi menjadi empat zaman utama.',
        points: [
          '1. Arkaekum (2.500 juta tahun SM): Bumi baru terbentuk, suhu sangat panas, belum ada kehidupan.',
          '2. Palaezoikum (340 juta tahun SM / Zaman Primer): Muncul binatang bersel satu, ikan, dan amfibi.',
          '3. Mesozoikum (140 juta tahun SM / Zaman Sekunder / Jurassic): Muncul reptil besar seperti dinosaurus.',
          '4. Neozoikum — Tersier: Muncul binatang mamalia.',
          '4. Neozoikum — Kuarter Dilluvium: Muncul manusia purba Meganthropus (tertuanya, ditemukan von Koenigswald di Sangiran) & Pithecanthropus (pertama ditemukan Eugene Dubois di Trinil).',
          '4. Neozoikum — Kuarter Alluvium: Muncul manusia jenis Homo Sapiens (ditemukan van Rietschotten).',
        ],
      },
      {
        id: 's02-arkeologi',
        title: 'B. Pembabakan Arkeologi (Zaman Batu & Logam)',
        summary:
          'Perkembangan peralatan hidup manusia purba dari batu kasar hingga teknik pengecoran logam pada masa Perundagian.',
        points: [
          'Zaman Logam di Indonesia hanya terdiri dari Zaman Perunggu dan Zaman Besi.',
          'Teknik pembuatan logam: A Cire Perdue (cetak lilin, sekali pakai) dan Bivalve (cetak setangkup, dapat dipakai berulang).',
        ],
        table: {
          headers: ['Nama Zaman', 'Ciri Kehidupan', 'Hasil Kebudayaan', 'Manusia Pendukung'],
          rows: [
            [
              'Palaeolithikum (Batu Tua)',
              'Berburu & meramu (food gathering), nomaden, alat sederhana & kasar',
              'Kebudayaan Pacitan (kapak perimbas, penetak, genggam) & Ngandong (alat tulang & tanduk)',
              'Homo Erectus & Homo Wajakensis',
            ],
            [
              'Mesolithikum (Batu Tengah)',
              'Berburu tingkat lanjut, semi menetap, alat mulai halus',
              'Abris Sous Roche, Rock Shelter, Kjokkenmoddinger, lukisan tangan gua, Bacson-Hoabinh (bone, flakes, pebble)',
              'Bangsa Austronesia / Papua Melanesoid',
            ],
            [
              'Neolithikum (Batu Muda)',
              'Bercocok tanam (food producing), menetap (sedentair), alat lebih halus',
              'Kapak persegi, kapak lonjong, gerabah',
              'Proto Melayu & Papua Melanesoid',
            ],
            [
              'Megalithikum (Batu Besar)',
              'Sistem kepercayaan Animisme, Dinamisme, Totemisme',
              'Punden berundak, arca, menhir, dolmen, sarkofagus, waruga',
              'Masyarakat pemuja leluhur',
            ],
            [
              'Perundagian (Logam)',
              'Pembagian kerja khusus, teknik A Cire Perdue & Bivalve',
              'Kapak corong, nekara (memanggil hujan), moko (mas kawin), mata tombak besi',
              'Proto Melayu & Deutro Melayu',
            ],
          ],
        },
      },
      {
        id: 's02-asalusul',
        title: 'C. Asal-Usul Nenek Moyang Bangsa Indonesia',
        summary: 'Pendapat para ahli mengenai asal-usul dan bukti migrasi nenek moyang Nusantara.',
        points: [
          'Proto Melayu menurunkan suku Dayak, Batak, Nias, Toraja, dan Sasak.',
          'Deutro Melayu melahirkan suku Jawa, Sunda, Minang, dan Bugis.',
        ],
        table: {
          headers: ['Tokoh', 'Asal Nenek Moyang', 'Bukti-Bukti'],
          rows: [
            [
              'J.H.C. Kern, Brandes, Willem Smith',
              'Asia',
              'Kesamaan bahasa Indonesia dengan Polinesia, Melanesia, dan Mikronesia (rumpun Austronesia)',
            ],
            ['van H. Gelden', 'Asia', 'Kesamaan artefak (kapak tua/beliung)'],
            ['M. Ali & J.L. Moens', 'Yunan', 'Kesamaan corak perahu bercadik'],
            ['M. Yamin', 'Indonesia', 'Banyaknya fosil manusia purba yang ditemukan di Indonesia'],
          ],
        },
      },
    ],
  },
  {
    id: 'set-03',
    setCode: 'SET 03',
    grade: 'Kelas 10',
    eraKey: 'kerajaan',
    title: 'Perkembangan Kerajaan Hindu-Buddha',
    subtitle: 'Teori Masuknya Hindu-Buddha, Kutai hingga Majapahit & Akulturasi Budaya',
    description:
      'Menelusuri hipotesa penyebaran Hindu-Buddha, kejayaan kerajaan Kutai, Tarumanegara, Sriwijaya, Mataram Kuno, Singasari, dan Majapahit.',
    tag: 'Materi Inti Kelas 10 • Set 03',
    bgTone: 'lavender',
    illustration: 'candi',
    recommendedPackageId: 'paket-2',
    sections: [
      {
        id: 's03-hipotesa',
        title: 'A. Hipotesa Masuknya Hindu-Buddha ke Indonesia',
        summary: 'Empat teori utama beserta tokoh, bukti pendukung, dan kelemahannya.',
        points: [
          'Akulturasi Hindu-Buddha terlihat pada politik (kerajaan), sosial (kasta), seni bangunan (candi berundak), seni rupa (relief), sastra (Sansekerta & Pallawa), serta kepercayaan.',
        ],
        table: {
          headers: ['Hipotesa', 'Tokoh', 'Bukti', 'Kelemahan'],
          rows: [
            [
              'Brahmana',
              'J.C. van Leur',
              'Prasasti memakai bahasa Sansekerta & huruf Pallawa yang hanya dikuasai Brahmana',
              'Tradisi India melarang kaum Brahmana menyeberang lautan',
            ],
            [
              'Ksatria',
              'C.C. Berg',
              'Penaklukan suku di Indonesia atau pelarian ksatria India yang kalah perang',
              'Ksatria tidak menguasai bahasa Sansekerta dan huruf Pallawa',
            ],
            [
              'Waisya',
              'N.J. Krom',
              'Letak Indonesia strategis memicu hubungan dagang dengan India',
              'Pedagang tidak menguasai kitab suci dan huruf Pallawa',
            ],
            [
              'Arus Balik',
              'F.D.K. Bosch',
              'Pelajar Indonesia belajar ke India (Prasasti Nalanda) lalu mengajarkannya kembali',
              'Dianggap sulit karena kondisi masyarakat awal yang masih pasif',
            ],
          ],
        },
      },
      {
        id: 's03-kerajaan',
        title: 'B. Kerajaan Bercorak Hindu-Buddha di Nusantara',
        summary: 'Ringkasan bukti sejarah, tokoh berpengaruh, dan dinamika kerajaan Hindu-Buddha.',
        points: [
          'Mataram Kuno memiliki dua dinasti: Sanjaya (Hindu, gelar Rakai/Dyah) & Syailendra (Buddha), bersatu lewat pernikahan Rakai Pikatan & Pramodawardhani.',
          'Medang Kamulan dipindah ke Jawa Timur oleh Mpu Sindok; Airlangga membagi kerajaan menjadi Jenggala & Panjalu.',
        ],
        table: {
          headers: ['Kerajaan', 'Bukti Utama', 'Tokoh Berpengaruh', 'Perkembangan'],
          rows: [
            ['Kutai', 'Prasasti Yupa', 'Kudungga, Aswawarman (Wangsakerta), Mulawarman', 'Kerajaan Hindu tertua (Siwa), ekonomi agraris'],
            [
              'Tarumanegara',
              'Catatan Fa-Hien & Dinasti Tang; Prasasti Ciaruteun, Tugu, Kebon Kopi, Jambu, Cidanghiang',
              'Raja Purnawarman',
              'Kerajaan Hindu tertua di Jawa (Wisnu), agraris',
            ],
            [
              'Sriwijaya',
              'Catatan Fa-Hien & I-Tsing; Prasasti Kedukan Bukit, Kota Kapur, Talang Tuo, Nalanda, Ligor',
              'Dapunta Hyang, Balaputradewa, Sakyakirti',
              'Kerajaan maritim & pusat agama Buddha terbesar di Asia Tenggara',
            ],
            [
              'Mataram Kuno',
              'Carita Parahyangan; Prasasti Canggal, Mantyasih, Balitung',
              'Rakai Sanjaya, Rakai Pikatan, Samaratungga, Pramodawardhani',
              'Hindu (Sanjaya) & Buddha (Syailendra); runtuh/pindah akibat letusan Merapi',
            ],
            [
              'Kediri',
              'Prasasti Kamulan, Ngantang, Sirah Keting, Jaring',
              'Jayaswara, Jayabaya (puncak), Kertajaya (runtuh)',
              'Runtuh akibat Perang Ganter (perselisihan dengan Brahmana & Ken Arok)',
            ],
            [
              'Singasari',
              'Kitab Pararaton & Negarakertagama',
              'Ken Arok, Anusapati, Tohjoyo, Ranggawuni, Kertanegara',
              'Ekspedisi Pamalayu; runtuh oleh serangan Jayakatwang dibantu Mongol',
            ],
            [
              'Majapahit',
              'Negarakertagama, Pararaton, Kidung, Prasasti Butak',
              'Raden Wijaya, Jayanegara, Tribhuwana, Hayam Wuruk, Gajah Mada',
              'Sumpah Palapa, Perang Bubat, & Perang Paregreg (Wikramawardhana vs Bhre Wirabumi)',
            ],
          ],
        },
      },
    ],
  },
  {
    id: 'set-04',
    setCode: 'SET 04',
    grade: 'Kelas 10',
    eraKey: 'kerajaan',
    title: 'Perkembangan Kerajaan Islam di Indonesia',
    subtitle: 'Teori Masuknya Islam, Kesultanan Nusantara & Akulturasi Budaya Islam',
    description:
      'Memahami empat teori masuknya Islam (Arab, Persia, Gujarat, Cina) serta perkembangan kesultanan Samudera Pasai hingga Ternate-Tidore.',
    tag: 'Materi Inti Kelas 10 • Set 04',
    bgTone: 'lavender',
    illustration: 'candi',
    recommendedPackageId: 'paket-2',
    sections: [
      {
        id: 's04-teori',
        title: 'A. Teori Masuknya Islam ke Indonesia',
        summary: 'Empat teori utama yang menjelaskan jalur masuk dan penyebaran Islam di Nusantara.',
        points: [
          'Hipotesa Arab (Hamka): Bukti perkampungan Arab Islam di pantai barat Sumatera abad ke-7 M.',
          'Hipotesa Persia (Husein Djajadiningrat): Bukti peringatan 10 Muharram (Asyura/Tabot) dan kesamaan cara mengeja huruf Arab.',
          'Hipotesa Gujarat (Snouck Hurgronje): Bukti kesamaan corak batu nisan Gujarat dengan makam Sultan Malik As-Saleh & Fatimah binti Maimun.',
          'Hipotesa Cina (Sumanto Al-Qutubi): Bukti kronik Cina, raja Jawa keturunan Cina, dan akulturasi arsitektur masjid gaya Cina.',
        ],
      },
      {
        id: 's04-kerajaan',
        title: 'B. Kesultanan Islam di Indonesia',
        summary: 'Jaringan kesultanan maritim dan agraris dari Sumatera, Jawa, Sulawesi, hingga Maluku.',
        points: [
          'Pengaruh Islam di Indonesia: Bidang Politik (kesultanan), Sosial (tanpa kasta), Arsitektur (masjid beratap tumpang), Sastra (Hikayat, Babad, Suluk, Primbon), Seni Rupa (kaligrafi), Pertunjukan (Tari Seudati, Tabuik, Wayang).',
        ],
        table: {
          headers: ['Kesultanan', 'Tokoh Kunci', 'Peristiwa & Peran Penting'],
          rows: [
            ['Samudera Pasai', 'Nazimudin Al-Kamil, Sultan Malik As-Saleh, Malik At-Thahir', 'Kerajaan bercorak Islam pertama di Indonesia'],
            ['Malaka', 'Paramisora (Iskandar Syah), Mudzafat Syah, Mahmud Syah', 'Bandar Transito Murni; jatuh ke tangan Portugis (Alfonso d’Albuquerque, 1511)'],
            ['Aceh', 'Ali Mughayat Syah, Sultan Iskandar Muda, Iskandar Thani', 'Menyerang Portugis di Malaka; sastrawan Hamzah Fansuri & Nurudin Ar-Raniri; konflik Teungku vs Teuku'],
            ['Demak', 'Raden Fatah, Adipati Unus, Sultan Trenggono, Jaka Tingkir', 'Fatahillah merebut Sunda Kelapa; pusat dipindah ke Pajang oleh Jaka Tingkir'],
            ['Mataram Islam', 'Sutawijaya, Sultan Agung, Amangkurat I & II', 'Serangan ke VOC di Batavia; Perjanjian Giyanti (Yogyakarta & Surakarta) dan Salatiga'],
            ['Banten', 'Fatahillah, Sultan Hasanudin, Sultan Ageng Tirtayasa, Sultan Haji', 'Konflik Sultan Ageng vs Sultan Haji dimanfaatkan VOC hingga lahir Perjanjian Banten'],
            ['Goa-Tallo (Makassar)', 'Alaudin, Sultan Hasanudin (Ayam Jantan dari Timur)', 'Konflik dengan Arung Palaka dimanfaatkan VOC hingga Perjanjian Bongaya'],
            ['Ternate-Tidore', 'Sultan Hairun, Sultan Baabullah (Ternate); Sultan Nuku (Tidore)', 'Persekutuan Uli Lima (Portugis) vs Uli Siwa (Spanyol), diselesaikan Perjanjian Saragosa'],
          ],
        },
      },
    ],
  },
  {
    id: 'set-05',
    setCode: 'SET 05-06',
    grade: 'Kelas 11',
    eraKey: 'kolonial',
    title: 'Penjelajahan Samudera & Pemerintahan Kolonial',
    subtitle: 'Motif 3G, VOC, Daendels, Raffles, Cultuur Stelsel & Ekonomi Liberal',
    description:
      'Latar belakang kedatangan bangsa Eropa, kebijakan monopoli VOC, jalan raya Daendels, landrente Raffles, Tanam Paksa, hingga Politik Pintu Terbuka.',
    tag: 'Materi Inti Kelas 11 • Set 05–06',
    bgTone: 'lilac',
    illustration: 'ship',
    recommendedPackageId: 'paket-3',
    sections: [
      {
        id: 's05-penjelajahan',
        title: 'A. Penjelajahan Samudera & Bentuk Kolonialisme',
        summary: 'Faktor pendorong penjelajahan samudera serta pelopor dari Portugis, Spanyol, Inggris, Perancis, dan Belanda.',
        points: [
          'Faktor pendorong: Jatuhnya Konstantinopel (1453), mencari pusat rempah-rempah, kemajuan iptek (kompas), pembuktian teori Copernicus, kisah Marco Polo (Imago Mundi & Il Milione), serta semboyan Gold, Glory, Gospel (3G).',
          'Portugis: Bartholomeus Diaz (1486, Tanjung Harapan), Vasco da Gama (1498, Calcuta), Alfonso d’Albuquerque (1511 Malaka, 1512 Maluku).',
          'Spanyol: Columbus (1492, Bahama), Cortez (1519, Meksiko), Magelhaens (1519, Filipina), Sebastian del Cano (1521, Maluku).',
          'Inggris: Sir Francis Drake (1577–1580, Ternate), Sir James Lancaster (Aceh & Pulau Penang). Belanda: Cornelis de Houtman (1596, Banten/Sunda Kelapa).',
          'Imperialisme Kuno (3G) vs Imperialisme Modern (industri & pasar). Koloni penduduk, kelebihan penduduk, deportasi, eksploitasi, sekunder, dan penunjang.',
        ],
      },
      {
        id: 's06-voc',
        title: 'B. Pemerintahan Kolonial VOC (1602–1799)',
        summary: 'VOC didirikan 20 Maret 1602 dengan Gubernur Jenderal pertama Pieter Both dan dewan direksi Heeren XVII.',
        points: [
          'Hak Oktroi VOC: memiliki tentara, mengangkat/memberhentikan pegawai, perjanjian dengan raja lokal, monopoli dagang, mencetak uang, mendirikan benteng.',
          'Kebijakan VOC: Contingentes (pajak hasil bumi), Ekstirpasi (menebang kelebihan tanaman rempah untuk stabilisasi harga), Verplichte Leverantie (penyerahan wajib), Pelayaran Hongi (patroli pengawasan monopoli).',
          'Kebangkrutan VOC (31 Desember 1799): korupsi, kalah bersaing dengan kongsi dagang lain, utang membengkak, paham liberalisme, dan biaya perang perlawanan rakyat.',
        ],
      },
      {
        id: 's06-daendels-raffles',
        title: 'C. Masa Daendels (1808–1811) & Raffles (1811–1816)',
        summary: 'Transisi kekuasaan Perancis-Belanda hingga pemerintahan Inggris di Hindia Belanda.',
        points: [
          'H.W. Daendels (diutus Louis Napoleon untuk mempertahankan Jawa dari Inggris): membangun Jalan Raya Pos Anyer–Panarukan (rodi & Preanger Stelsel), mendirikan benteng/pabrik senjata, membentuk 3 jenis pengadilan, serta Algemene Rekenkamer. Digantikan Janssens yang menyerah via Kapitulasi Tuntang (1811).',
          'Thomas Stamford Raffles (Inggris): membagi Jawa menjadi 16 karesidenan, bupati jadi pegawai pemerintah, menghapus pajak hasil bumi & rodi/perbudakan, menerapkan sistem sewa tanah (Landrente) & ekonomi uang, menulis History of Java, merintis Kebun Raya Bogor, menemukan Candi Borobudur & Rafflesia Arnoldi. Berakhir lewat Convention of London (1814/1816).',
        ],
      },
      {
        id: 's06-tanampaksa-liberal',
        title: 'D. Cultuur Stelsel (1830) & Ekonomi Liberal (1870)',
        summary: 'Kebijakan eksploitatif Johannes van den Bosch hingga diberlakukannya UU Agraria dan UU Kuli.',
        points: [
          'Aturan Cultuur Stelsel: 1/5 tanah ditanami tanaman ekspor (kopi, teh, tebu, nila, tembakau), bebas pajak, kerja 65 hari bagi yang tak punya tanah, gagal panen ditanggung pemerintah, bupati mendapat Cultuur Procente.',
          'Penyimpangan: tanah subur diambil > 1/5, kerja > 65 hari, tanah tetap kena pajak, gagal panen ditanggung petani, Cultuur Procente memicu pemerasan. Dikritik keras oleh Baron van Hoevell & Eduard Douwes Dekker (Max Havelaar).',
          'Ekonomi Liberal (1870, Politik Pintu Terbuka): Ditandai Agrarische Wet (sewa tanah pribumi maks. 30 tahun, tanah pemerintah maks. 75 tahun) serta Koeli Ordonantie dengan sanksi Poenale Sanctie bagi kuli yang melanggar.',
        ],
      },
    ],
  },
  {
    id: 'set-07',
    setCode: 'SET 07',
    grade: 'Kelas 11',
    eraKey: 'kolonial',
    title: 'Perjuangan Rakyat Melawan Kolonial',
    subtitle: 'Perlawanan terhadap Portugis, VOC, dan Pemerintah Kolonial Belanda',
    description:
      'Mempelajari pola perlawanan bersenjata di berbagai daerah Nusantara mulai dari Demak, Mataram, Makassar, Pattimura, Padri, Diponegoro, hingga Aceh.',
    tag: 'Materi Inti Kelas 11 • Set 07',
    bgTone: 'lilac',
    illustration: 'ship',
    recommendedPackageId: 'paket-3',
    sections: [
      {
        id: 's07-portugis-voc',
        title: 'A. Perlawanan terhadap Portugis & VOC',
        summary: 'Perjuangan kerajaan-kerajaan maritim dan agraris menghadapi monopoli Portugis serta VOC.',
        points: [
          'Demak vs Portugis: Fatahillah memukul mundur Portugis dari Sunda Kelapa dan mengganti nama menjadi Jayakarta.',
          'Aceh vs Portugis: Sultan Iskandar Muda dibantu Adipati Unus menyerang Malaka.',
          'Mataram I (Sultan Agung): Menyerang VOC di Batavia (1628 & 1629) demi cita-cita Pax Java, namun gagal.',
          'Mataram II (Untung Suropati) diakhiri Perjanjian Giyanti & Salatiga; Banten (Sultan Ageng Tirtayasa vs Sultan Haji/VOC) berakhir Perjanjian Banten; Makassar (Sultan Hasanudin vs VOC/Arung Palaka) berakhir Perjanjian Bongaya.',
        ],
      },
      {
        id: 's07-belanda',
        title: 'B. Perlawanan Rakyat terhadap Kolonial Belanda',
        summary: 'Tujuh perlawanan daerah abad ke-19 hingga awal abad ke-20 sebelum lahirnya Pergerakan Nasional.',
        points: [
          'Ciri perlawanan sebelum abad ke-20: masih bersifat kedaerahan, fisik/bersenjata, bergantung pada pemimpin karismatik, dan mudah dipecah belah (devide et impera).',
        ],
        table: {
          headers: ['Wilayah & Tahun', 'Latar Belakang', 'Tokoh', 'Akhir Perlawanan'],
          rows: [
            ['Maluku (1817)', 'Menolak Konvensi London & penyerahan wajib', 'Thomas Matulessy (Kapiten Pattimura), Martha Tiahahu', 'Pattimura tertangkap & dihukum mati'],
            ['Sumatera Barat (1821–1837)', 'Belanda memihak Kaum Adat melawan Kaum Paderi', 'Tuanku Imam Bonjol, Tuanku Tambusai', 'Imam Bonjol diasingkan ke Minahasa'],
            ['Jawa (1825–1830)', 'Campur tangan keraton & jalan melewati makam leluhur Diponegoro', 'Pangeran Diponegoro, Sentot Alibasya, Kyai Mojo', 'Taktik Benteng Stelsel Jenderal de Kock; Diponegoro diasingkan ke Makassar'],
            ['Bali (1841–1849)', 'Belanda ingin menghapus Hak Tawan Karang', 'I Gusti Ketut Jelantik', 'Perang Puputan dimenangkan Belanda (1849)'],
            ['Banjar (1857–1905)', 'Belanda ikut campur suksesi dan memihak Sultan Tamjidillah', 'Pangeran Antasari', 'Antasari wafat (sakit); Banjar dikuasai Belanda'],
            ['Aceh (1873–1912)', 'Perjanjian Siak, Traktat Sumatera, serangan ke Kutaraja', 'Teuku Umar, Cik Di Tiro, Cut Nyak Dien, Panglima Polim', 'Konsentrasi Stelsel, Snouck Hurgronje, Marsose, Plakat Pendek (1904)'],
            ['Batak (1878–1907)', 'Belanda menduduki wilayah Tapanuli', 'Sisingamangaraja XII', 'Gugur ditembak pasukan Marsose Letkol van Daalen'],
          ],
        },
      },
    ],
  },
  {
    id: 'set-08',
    setCode: 'SET 08',
    grade: 'Kelas 11',
    eraKey: 'pergerakan',
    title: 'Pergerakan Nasional Indonesia',
    subtitle: 'Politik Etis, Faktor Pendorong & Organisasi Pergerakan Nasional (1908–1939)',
    description:
      'Dari berdirinya Budi Utomo 1908, Sarekat Islam, Indische Partij, Perhimpunan Indonesia, PNI, hingga GAPI menuju Indonesia berparlemen.',
    tag: 'Bab Prioritas TKA • Set 08',
    bgTone: 'lilac',
    illustration: 'flag',
    recommendedPackageId: 'paket-4',
    sections: [
      {
        id: 's08-etik',
        title: 'A. Politik Etis & Latar Belakang Pergerakan',
        summary: 'Kritik C.Th. van Deventer (Een Eereschuld, 1899) melahirkan Trilogi Van Deventer: Edukasi, Irigasi, dan Emigrasi.',
        points: [
          'Edukasi melahirkan kaum terpelajar dari sekolah seperti HIS, ELS, MULO, HBS, AMS, dan STOVIA (Sekolah Dokter Jawa).',
          'Faktor Internal: Penderitaan rakyat, munculnya golongan terpelajar, perkembangan media & transportasi, kenangan kejayaan lampau, kesadaran bersatu.',
          'Faktor Eksternal: Kemenangan Jepang atas Rusia (1905), gerakan nasionalisme Asia-Afrika, masuknya paham baru (liberalisme, nasionalisme, demokrasi, pan-islamisme).',
        ],
      },
      {
        id: 's08-organisasi',
        title: 'B. Perkembangan Organisasi Pergerakan Nasional',
        summary: 'Pergeseran dari organisasi sosial-budaya kooperatif menuju partai politik non-kooperatif.',
        points: [
          'Indische Partij (1912) oleh Tiga Serangkai (Douwes Dekker, Suwardi Suryaningrat, Tjipto Mangunkusumo) dilarang Belanda akibat artikel "Als ik eens Nederlander was".',
          'PNI (1927) oleh Soekarno: Pidato pembelaan terkenal "Indonesia Menggugat".',
        ],
        table: {
          headers: ['Organisasi & Tahun', 'Tokoh Utama', 'Tujuan & Keterangan'],
          rows: [
            ['Budi Utomo (20 Mei 1908)', 'Dr. Wahidin S., Dr. Sutomo', 'Memajukan pendidikan & budaya; ruang lingkup Jawa & Madura; surat kabar Darmo Kondo'],
            ['Indische Vereeniging (1908)', 'R.M. Notosuroto, Husein Djajadiningrat', 'Perkumpulan pelajar Indonesia di Belanda; berubah menjadi Perhimpunan Indonesia (1922)'],
            ['SDI (1911) / SI (1912)', 'H. Samanhudi / H.O.S. Cokroaminoto', 'Memperkuat ekonomi pribumi; terpecah tahun 1921 menjadi SI Merah & SI Putih'],
            ['Indische Partij (1912)', 'Tiga Serangkai', 'Mewujudkan Indonesia merdeka (non-kooperatif pertama); surat kabar De Expres'],
            ['Muhammadiyah (1912) & NU (1926)', 'K.H. Ahmad Dahlan & K.H. Hasyim Asy’ari', 'Bidang keagamaan, sosial, dan pendidikan'],
            ['ISDV (1914) / PKI (1920)', 'Sneevliet / Semaun, Alimin, Darsono', 'Ideologi sosialis-komunis; melakukan pemberontakan 1926–1927'],
            ['Perhimpunan Indonesia (1922)', 'M. Hatta, Sutan Sjahrir, Ali Sastroamidjojo', 'Mewujudkan Indonesia merdeka; majalah Indonesia Merdeka'],
            ['PNI (1927) & PNI Baru (1931)', 'Soekarno / Sartono', 'Kemerdekaan Indonesia dengan kekuatan sendiri (non-kooperatif)'],
            ['Parindra (1935), Gerindo (1937), GAPI (1939)', 'Dr. Sutomo, M.H. Thamrin, A.K. Gani, Abikusno', 'Menuju Indonesia berparlemen; muncul pasca kegagalan Petisi Sutardjo'],
          ],
        },
      },
    ],
  },
  {
    id: 'set-09',
    setCode: 'SET 09',
    grade: 'Kelas 11',
    eraKey: 'pergerakan',
    title: 'Pendudukan Jepang di Indonesia',
    subtitle: 'Kapitulasi Kalijati, Kebijakan Militer-Ekonomi & Perlawanan Rakyat (1942–1945)',
    description:
      'Masuknya Jepang melalui Tarakan dan Kalijati, organisasi propaganda (3A, PUTERA, Jawa Hokokai), PETA, hingga perlawanan bawah tanah dan PETA Blitar.',
    tag: 'Materi Inti Kelas 11 • Set 09',
    bgTone: 'lilac',
    illustration: 'flag',
    recommendedPackageId: 'paket-4',
    sections: [
      {
        id: 's09-masuk',
        title: 'A. Latar Belakang & Masuknya Jepang (1942)',
        summary: 'Usai menyerang Pearl Harbour (7 Des 1941), Jepang menyerbu Asia Tenggara untuk menguasai bahan baku industri dan sumber daya manusia.',
        points: [
          '11 Januari 1942: Jepang mendarat di Tarakan, Kalimantan Timur. 1 Maret 1942 mendarat di Jawa (Semarang, Banten, Indramayu).',
          '8 Maret 1942: Belanda (Ter Poorten) menyerah tanpa syarat kepada Jepang (Jenderal Hitoshi Imamura) di Kalijati, Subang.',
          'Pembagian wilayah militer: Tentara ke-25 AD (Sumatera, Bukittinggi), Tentara ke-16 AD (Jawa-Madura, Jakarta), Armada ke-2 AL (Indonesia Timur, Makassar).',
        ],
      },
      {
        id: 's09-kebijakan',
        title: 'B. Kebijakan Politik, Ekonomi, Militer & Birokrasi',
        summary: 'Seluruh kebijakan diarahkan untuk memenangkan Perang Asia Timur Raya (Perang Pasifik).',
        points: [
          'Politik: Membubarkan semua partai kecuali MIAI; membentuk Gerakan 3A (Mr. Samsudin), PUTERA (Empat Serangkai: Soekarno, Hatta, Ki Hajar Dewantara, K.H. Mas Mansyur), dan Jawa Hokokai.',
          'Ekonomi: Menyita aset Belanda, menanam padi & pohon jarak, wajib serah 60% hasil panen, koperasi Kumiyai.',
          'Militer & Semi Militer: Heiho (pasukan cadangan), PETA (Daidanco, Cudanco, Shodanco, Bundanco, Giyuhei), Seinendan, Keibodan, Fujinkai, Gakukotai, Hizbullah.',
          'Sosial-Budaya & Birokrasi: Romusha, Seikerei (menghormati matahari), Tencosetsu, Indonesianisasi (Bahasa Indonesia, lagu Indonesia Raya), Tonarigumi (RT), serta struktur wilayah Syu (karesidenan) hingga Ku (desa).',
        ],
      },
      {
        id: 's09-perlawanan',
        title: 'C. Perlawanan Rakyat & Dampak Pendudukan',
        summary: 'Perjuangan melalui jalur kooperatif maupun non-kooperatif serta warisan masa pendudukan Jepang.',
        points: [
          'Perlawanan Ulama: Teungku Abdul Jalil & Teungku Hamid (Aceh), K.H. Madriyas (Indramayu), K.H. Zaenal Mustofa (Singaparna, Tasikmalaya).',
          'Perlawanan PETA: Shodanco Supriyadi (Blitar) dan Bundanco Khusaeri (Cilacap).',
          'Gerakan Bawah Tanah: Kelompok Amir Sjarifuddin, Sutan Sjahrir, Sukarni, dan Ahmad Subardjo.',
          'Dampak Positif: Indonesianisasi bahasa & jabatan pemerintahan, latihan militer pemuda, persiapan kemerdekaan. Dampak Negatif: kelaparan, kemiskinan, kerusakan alam, korban romusha.',
        ],
      },
    ],
  },
  {
    id: 'set-10',
    setCode: 'SET 10',
    grade: 'Kelas 12',
    eraKey: 'pergerakan',
    title: 'Peristiwa Seputar Proklamasi 1945',
    subtitle: 'BPUPKI, PPKI, Rengasdengklok, Perumusan Teks & Alat Kelengkapan Negara',
    description:
      'Kronologi lengkap menuju Proklamasi 17 Agustus 1945 hingga sidang-sidang PPKI dan pembentukan struktur pemerintahan awal RI.',
    tag: 'Materi Inti Kelas 12 • Set 10',
    bgTone: 'peach',
    illustration: 'monument',
    recommendedPackageId: 'paket-4',
    sections: [
      {
        id: 's10-bpupki',
        title: 'A. Persiapan Kemerdekaan: BPUPKI & PPKI',
        summary: 'Janji Kaiso (7 September 1944) ditindaklanjuti dengan pembentukan BPUPKI dan kemudian PPKI.',
        points: [
          'BPUPKI (Dokuritsu Junbi Cosakai) dibentuk 1 Maret 1945, diketuai Dr. K.R.T. Radjiman Wedyodiningrat.',
          'Sidang I BPUPKI (29 Mei–1 Juni 1945): Usulan dasar negara oleh Muh. Yamin (29 Mei), Soepomo (31 Mei), dan Soekarno — Lahirnya Pancasila (1 Juni 1945). Panitia Sembilan merumuskan Piagam Jakarta (22 Juni 1945).',
          'Sidang II BPUPKI (10–16 Juli 1945): Membentuk Panitia Perancang UUD (Soekarno), Ekonomi (Hatta), Pembela Tanah Air (Abikusno), wilayah & bentuk negara.',
          'PPKI dibentuk 7 Agustus 1945 diketuai Ir. Soekarno (21 anggota + 6 tambahan tanpa izin Jepang).',
        ],
      },
      {
        id: 's10-proklamasi',
        title: 'B. Rengasdengklok, Perumusan & Pembacaan Proklamasi',
        summary: 'Dinamika golongan muda dan golongan tua setelah Jepang menyerah kepada Sekutu.',
        points: [
          '14 Agustus 1945: Jepang menyerah kepada Sekutu. Golongan muda rapat di Gedung Bakteriologi dipimpin Chaerul Saleh mendesak proklamasi secepatnya.',
          '16 Agustus 1945: Peristiwa Rengasdengklok untuk menjauhkan Soekarno-Hatta dari pengaruh Jepang; Ahmad Subardjo menjamin keselamatan kembali ke Jakarta.',
          'Malam 16–17 Agustus: Perumusan teks proklamasi di rumah Laksamana Maeda (Jl. Imam Bonjol No. 1) oleh Soekarno, Hatta, dan Ahmad Subardjo; usul penandatanganan oleh Sukarni; diketik oleh Sayuti Melik.',
          '17 Agustus 1945 pukul 10.00 WIB di Jl. Pegangsaan Timur No. 56: Pembacaan teks proklamasi oleh Soekarno-Hatta; pengibaran Merah Putih oleh Latief Hendraningrat dan S. Suhud.',
          'Penyebaran berita: Radio Domei & Hoso Kanri Kyoku, surat kabar Suara Asia, pamflet, dan utusan PPKI.',
        ],
      },
      {
        id: 's10-ppki',
        title: 'C. Sidang PPKI & Pembentukan Alat Kelengkapan Negara',
        summary: 'Keputusan strategis PPKI pada 18, 19, dan 22 Agustus 1945 serta maklumat awal kemerdekaan.',
        points: [
          '18 Agustus 1945: Mengesahkan UUD 1945, memilih Soekarno-Hatta sebagai Presiden & Wapres (usul Otto Iskandardinata), dan membentuk KNIP.',
          '19 Agustus 1945: Membagi Indonesia menjadi 8 provinsi dan mengangkat 12 menteri departemen + 4 pejabat tinggi.',
          '22 Agustus 1945: Membentuk KNID, BKR (cikal bakal TKR/TNI atas protes Oerip Sumohardjo menjadi TKR pada 5 Oktober 1945), dan rencana PNI sebagai partai tunggal.',
          'Maklumat Wapres No. X (16 Okt 1945): KNIP diberi kekuasaan legislatif; Maklumat 3 Nov 1945 (pembentukan partai politik); Maklumat 14 Nov 1945 (sistem Kabinet Parlementer dipimpin Sutan Sjahrir).',
        ],
      },
    ],
  },
];
