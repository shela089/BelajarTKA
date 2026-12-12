import type { QuizPackage } from '../types';

export const packet6: QuizPackage = {
  id: 'paket-6',
  code: 'PAKET 06',
  title: 'Simulasi TKA Sejarah Lengkap & Sejarah Dunia',
  subtitle: 'Paket Tryout #6: Peradaban Dunia, Revolusi, Organisasi Global & HOTS TKA',
  gradeTag: 'Kelas 10–12',
  eraKey: 'campuran',
  durationMinutes: 30,
  difficulty: 'HOTS TKA',
  description:
    '20 soal komprehensif mencakup Peradaban Dunia, Revolusi Besar, Organisasi Global (GNB, ASEAN, OKI, APEC, MEE), dan soal TKA 2025 bertipe HOTS.',
  questions: [
    {
      id: 'p6-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Peradaban Lembah Sungai Indus',
      sourceTag: 'SPMB 2002 Kode 630 (Set 18)',
      prompt:
        'Kemajuan peradaban Mohenjo Daro dan Harappa tampak dalam reruntuhan kota yang ditinggalkan suku bangsa Dravida. Berikut hal-hal yang ditemukan dalam reruntuhan kota tersebut, kecuali...',
      options: [
        { key: 'A', text: 'Meterai berbentuk cap yang terbuat dari tanah liat' },
        { key: 'B', text: 'Saluran air (sanitasi) untuk pengairan dan kota' },
        { key: 'C', text: 'Jalan-jalan yang berliku sempit tanpa perencanaan tata kota' },
        { key: 'D', text: 'Alat-alat pertanian dan rumah tangga yang teratur' },
        { key: 'E', text: 'Perencanaan tata kota yang tertata rapi dengan sistem blok' },
      ],
      correctKey: 'C',
      explanation:
        'Kota Mohenjo Daro dan Harappa justru terkenal karena tata kotanya yang sangat modern, lurus, dan teratur dengan sistem sanitasi dan saluran air yang baik.',
    },
    {
      id: 'p6-q2',
      number: 2,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Demokrasi Yunani Kuno',
      sourceTag: 'SBMPTN 2013 Kode 247 (Set 18)',
      prompt:
        'Warga masyarakat polis Athena (Yunani Kuno) yang memperoleh hak suara dalam pemilihan umum dan dewan rakyat adalah...',
      options: [
        { key: 'A', text: 'Semua warga kota Yunani tanpa terkecuali' },
        { key: 'B', text: 'Hanya warga laki-laki dewasa yang berstatus merdeka' },
        { key: 'C', text: 'Kaum laki-laki, perempuan, serta budak dewasa' },
        { key: 'D', text: 'Hanya para filsuf dan panglima perang' },
        { key: 'E', text: 'Pendatang asing yang membayar pajak kota' },
      ],
      correctKey: 'B',
      explanation:
        'Dalam demokrasi langsung Athena, hak politik (memilih dan dipilih) hanya dimiliki oleh warga negara laki-laki dewasa yang merdeka (bukan budak, perempuan, atau pendatang asing).',
    },
    {
      id: 'p6-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Dinasti Han & Kong Hu Cu',
      sourceTag: 'SIMAK UI 2012 Kode 823 (Set 18)',
      prompt:
        'Para pejabat Dinasti Han di Tiongkok diajarkan menghormati ajaran Kong Hu Cu (Konfusianisme). Ajaran yang harus dipahami oleh pejabat Dinasti Han terkait dengan...',
      items1234: [
        '1. Cara memperlakukan orang tua dengan baik',
        '2. Cara memperlakukan kaum jompo dengan baik',
        '3. Cara menghormati orang lain dengan baik',
        '4. Cara menghormati raja/penguasa dengan bijaksana',
      ],
      options: [
        { key: 'A', text: 'Jika (1), (2), dan (3) benar' },
        { key: 'B', text: 'Jika (1) dan (3) benar' },
        { key: 'C', text: 'Jika (2) dan (4) benar' },
        { key: 'D', text: 'Jika hanya (4) yang benar' },
        { key: 'E', text: 'Jika semuanya benar' },
      ],
      correctKey: 'E',
      explanation:
        'Ajaran Kong Hu Cu menekankan etika sosial, bakti kepada orang tua, penghormatan kepada yang tua, keharmonisan antarsesama, serta kesetiaan yang bijaksana kepada raja.',
    },
    {
      id: 'p6-q4',
      number: 4,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Peradaban Mesopotamia',
      sourceTag: '45 Contoh Soal TKA #8',
      prompt:
        'Pernyataan di bawah ini terkait dengan peradaban Lembah Sungai Eufrat dan Tigris (Mesopotamia), kecuali...',
      options: [
        { key: 'A', text: 'Mengenal bercocok tanam dan sistem irigasi' },
        { key: 'B', text: 'Huruf tulisannya berupa tulisan paku (piktograf/cuneiform)' },
        { key: 'C', text: 'Menggunakan hukum tertulis Codex Hammurabi' },
        { key: 'D', text: 'Masih berada pada zaman praaksara (belum mengenal tulisan)' },
        { key: 'E', text: 'Terdapat bangunan pemujaan bertingkat model Ziggurat' },
      ],
      correctKey: 'D',
      explanation:
        'Peradaban Mesopotamia (Sumeria, Babylonia, Assyria) sudah mengenal tulisan paku (cuneiform), perpustakaan Assurbanipal, Codex Hammurabi, dan bangunan Ziggurat sehingga sudah memasuki masa sejarah (bukan praaksara).',
    },
    {
      id: 'p6-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Revolusi Perancis',
      sourceTag: 'SIMAK UI 2013 Kode 635 (Set 19)',
      prompt:
        'Istilah "kiri" dalam politik muncul setelah pecahnya Revolusi Perancis (1789). Pada awalnya istilah ini mengandung arti...',
      options: [
        { key: 'A', text: 'Golongan komunis internasional' },
        { key: 'B', text: 'Golongan sosialis Marxis' },
        { key: 'C', text: 'Golongan buruh pabrik dan petani' },
        { key: 'D', text: 'Golongan oposisi di parlemen yang menghendaki perubahan terhadap pemerintah' },
        { key: 'E', text: 'Golongan bangsawan pendukung raja absolut' },
      ],
      correctKey: 'D',
      explanation:
        'Dalam sidang Majelis Nasional Perancis 1789, kelompok pendukung perubahan/oposisi terhadap kekuasaan raja duduk di sisi kiri ketua sidang, sedangkan pendukung konservatif duduk di sisi kanan.',
    },
    {
      id: 'p6-q6',
      number: 6,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Revolusi Amerika',
      sourceTag: 'UM UGM 2004 Kode 332 (Set 19)',
      prompt:
        'Dalam pembentukan UUD Amerika tahun 1789 terjadi perpecahan antara Blok Utara dengan Blok Selatan.',
      sebabReason:
        'Blok Utara di bawah pimpinan Alexander Hamilton menghendaki kekuasaan sebesar-besarnya ada pada pemerintahan pusat dan anti perbudakan.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'C',
      explanation:
        'Pernyataan benar (terjadi perbedaan Blok Utara pimpinan Hamilton dan Blok Selatan pimpinan Thomas Jefferson). Namun alasan kurang tepat pada bagian "anti perbudakan" sebagai fokus utama perpecahan UUD 1789 — perselisihan utamanya adalah pembagian wewenang pemerintah pusat vs negara bagian.',
    },
    {
      id: 'p6-q7',
      number: 7,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Revolusi Industri',
      sourceTag: 'SPMB 2003 Kode 230 (Set 19)',
      prompt:
        'Revolusi Industri di Inggris memunculkan kemiskinan dan peningkatan pengangguran. Untuk mengatasi hal tersebut, pemerintah mengeluarkan Poor Law pada 1834 yang berisi...',
      items1234: [
        '1. Pembangunan rumah-rumah kerja bagi pengemis dan penganggur',
        '2. Pembangunan rumah-rumah perawatan untuk pengemis dan penganggur yang cacat atau sakit',
        '3. Pemberian bantuan pada mereka yang tidak dapat bekerja karena lanjut usia',
        '4. Anak-anak usia sembilan tahun hanya boleh bekerja selama sembilan jam dengan dua jam pendidikan',
      ],
      options: [
        { key: 'A', text: 'Jika (1), (2), dan (3) benar' },
        { key: 'B', text: 'Jika (1) dan (3) benar' },
        { key: 'C', text: 'Jika (2) dan (4) benar' },
        { key: 'D', text: 'Jika hanya (4) yang benar' },
        { key: 'E', text: 'Jika semuanya benar' },
      ],
      correctKey: 'A',
      explanation:
        'Poor Law 1834 mengatur rumah kerja, rumah perawatan bagi yang sakit/cacat, dan bantuan bagi lanjut usia (1, 2, 3 benar). Sedangkan aturan jam kerja anak merupakan bagian dari Factory Act 1833.',
    },
    {
      id: 'p6-q8',
      number: 8,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Nasionalisme Turki',
      sourceTag: 'UMPTN 2001 Kode 460 (Set 20)',
      prompt:
        'Politik Westernisasi Mustafa Kemal Pasha di Turki berupaya memodernkan Turki dengan melakukan beberapa kebijakan, antara lain...',
      items1234: [
        '1. Mengadakan pemisahan antara agama dengan urusan negara (sekularisme)',
        '2. Menjalankan kebijakan ekonomi yang etatis',
        '3. Membuat UUD negara yang sesuai dengan konstitusi negara Barat',
        '4. Mengganti huruf Arab sebagai huruf resmi dengan huruf Latin',
      ],
      options: [
        { key: 'A', text: 'Jika (1), (2), dan (3) benar' },
        { key: 'B', text: 'Jika (1) dan (3) benar' },
        { key: 'C', text: 'Jika (2) dan (4) benar' },
        { key: 'D', text: 'Jika hanya (4) yang benar' },
        { key: 'E', text: 'Jika semuanya benar' },
      ],
      correctKey: 'E',
      explanation:
        'Modernisasi/Westernisasi Kemal Ataturk meliputi sekularisasi negara, ekonomi etatis, konstitusi modern ala Barat, serta penggantian aksara Arab ke alfabet Latin (semuanya benar).',
    },
    {
      id: 'p6-q9',
      number: 9,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Nasionalisme Cina',
      sourceTag: 'UM UGM 2004 Kode 131 (Set 20)',
      prompt:
        'Dalam sejarah Cina dikenal istilah Wuchang Day (Double Ten Day) pada bulan Oktober 1911, yakni ketika...',
      options: [
        { key: 'A', text: 'Dr. Sun Yat Sen mendirikan Partai Komunis Cina' },
        { key: 'B', text: 'Chiang Kai Shek memproklamasikan berdirinya negara Taiwan' },
        { key: 'C', text: 'Penyerahan kedaulatan Hongkong kepada Kerajaan Inggris' },
        { key: 'D', text: 'Kaum nasionalis menggulingkan Dinasti Manchu dan mengumumkan berdirinya Republik Cina' },
        { key: 'E', text: 'Kekalahan bangsa Cina dalam Perang Candu I' },
      ],
      correctKey: 'D',
      explanation:
        'Meledaknya gudang mesiu di Wuchang (9–10 Oktober 1911) memicu revolusi kaum nasionalis Cina yang meruntuhkan Dinasti Manchu dan melahirkan Republik Cina.',
    },
    {
      id: 'p6-q10',
      number: 10,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Politik Air Hangat Rusia',
      sourceTag: 'SIMAK UI 2010 Kode 805 (Set 21)',
      prompt:
        'Salah satu kelemahan Imperium Rusia adalah kurangnya pelabuhan yang terbebas dari es yang membeku. Oleh karena itu, muncul politik "Air Hangat". Pelabuhan era kekaisaran Rusia di pantai Pasifik yang terbebas dari es saat musim dingin adalah...',
      options: [
        { key: 'A', text: 'Pelabuhan St. Petersburg' },
        { key: 'B', text: 'Pelabuhan Vladivostok' },
        { key: 'C', text: 'Pelabuhan Archangelsk' },
        { key: 'D', text: 'Pelabuhan Sevastopol' },
        { key: 'E', text: 'Pelabuhan Bering' },
      ],
      correctKey: 'B',
      explanation:
        'Vladivostok adalah kota pelabuhan maritim terbesar Rusia di tepi Samudra Pasifik dekat Tiongkok dan Korea yang relatif bebas es sepanjang tahun.',
    },
    {
      id: 'p6-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Perang Dingin',
      sourceTag: 'UMB-PTN 2013 Kode 192 (Set 21)',
      prompt:
        'Dalam rangka mencari sekutu baru menghadapi Uni Soviet, Amerika Serikat mendekati RRC (Tiongkok) pada tahun 1971–1972 yang terkenal dengan sebutan "Diplomasi Pingpong". Peristiwa ini terjadi pada masa Presiden...',
      options: [
        { key: 'A', text: 'John F. Kennedy' },
        { key: 'B', text: 'Richard Nixon' },
        { key: 'C', text: 'Lyndon B. Johnson' },
        { key: 'D', text: 'George H.W. Bush' },
        { key: 'E', text: 'Ronald Reagan' },
      ],
      correctKey: 'B',
      explanation:
        'Diplomasi Pingpong digagas Presiden Richard Nixon setelah kejuaraan tenis meja dunia di Nagoya (1971) sebagai pembuka normalisasi hubungan diplomatik AS–RRC pada Februari 1972.',
    },
    {
      id: 'p6-q12',
      number: 12,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Organisasi Dunia (ASEAN)',
      sourceTag: 'SPMB 2004 Kode 561 (Set 22)',
      prompt:
        'Pada umumnya negara-negara sosialis seperti RRC dan Uni Soviet menaruh curiga terhadap berdirinya ASEAN karena dianggap pro-Barat. Sebagai tandingannya, Uni Soviet membentuk pakta...',
      options: [
        { key: 'A', text: 'Asian Collective Act' },
        { key: 'B', text: 'Asian Collective Security Act' },
        { key: 'C', text: 'Asian Collective Security System' },
        { key: 'D', text: 'Asian Collective System' },
        { key: 'E', text: 'Asian Mutual Collective Act' },
      ],
      correctKey: 'C',
      explanation:
        'Uni Soviet mengusulkan Asian Collective Security System (1969) sebagai konsep keamanan kolektif Asia untuk membendung pengaruh Barat dan RRC di Asia Tenggara.',
    },
    {
      id: 'p6-q13',
      number: 13,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Organisasi Konferensi Islam (OKI)',
      sourceTag: 'SPMB 2005 Kode 491 (Set 22)',
      prompt:
        'Faktor-faktor yang melatarbelakangi lahirnya Organisasi Konferensi Islam (OKI) pada tahun 1969 adalah...',
      items1234: [
        '1. Rasa khawatir umat Islam atas jatuhnya kota Yerusalem ke tangan Israel pada tahun 1967',
        '2. Berakhirnya Perang Teluk II antara Irak dan Kuwait',
        '3. Pembakaran Masjid Al-Aqsa pada tanggal 21 Agustus 1969 oleh Israel',
        '4. Runtuhnya Uni Soviet di kawasan Asia Tengah',
      ],
      options: [
        { key: 'A', text: 'Jika (1), (2), dan (3) benar' },
        { key: 'B', text: 'Jika (1) dan (3) benar' },
        { key: 'C', text: 'Jika (2) dan (4) benar' },
        { key: 'D', text: 'Jika hanya (4) yang benar' },
        { key: 'E', text: 'Jika semuanya benar' },
      ],
      correctKey: 'B',
      explanation:
        'OKI lahir dari KTT Islam 1969 di Rabat sebagai reaksi langsung atas pembakaran Masjid Al-Aqsa (21 Ags 1969) serta pendudukan Yerusalem oleh Israel sejak Perang 1967 (1 dan 3 benar).',
    },
    {
      id: 'p6-q14',
      number: 14,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Integrasi Ekonomi Eropa (MEE)',
      sourceTag: 'SIMAK UI 2009 Kode 957 (Set 22)',
      prompt:
        'Pada tahun 2001 Mata Uang Bersama Eropa (EURO) mulai dipergunakan di kawasan Masyarakat Ekonomi Eropa (Uni Eropa). Salah satu negara anggota yang tetap menggunakan mata uangnya sendiri adalah...',
      options: [
        { key: 'A', text: 'Jerman' },
        { key: 'B', text: 'Inggris' },
        { key: 'C', text: 'Perancis' },
        { key: 'D', text: 'Belanda' },
        { key: 'E', text: 'Spanyol' },
      ],
      correctKey: 'B',
      explanation:
        'Inggris (Britania Raya) bersama Denmark dan Swedia memilih tetap mempertahankan mata uang nasionalnya (Poundsterling) dan tidak bergabung dalam zona mata uang Euro.',
    },
    {
      id: 'p6-q15',
      number: 15,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 12 • ASEAN',
      sourceTag: 'SIMAK UI 2011 Kode 814 (Set 22)',
      prompt:
        'Hubungan yang kurang baik antara Indonesia dengan Malaysia akhir-akhir ini dapat mengancam keharmonisan kawasan ASEAN.',
      sebabReason:
        'Indonesia dan Malaysia merupakan dua negara yang berperan penting dalam pembentukan ASEAN pada tahun 1967.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'B',
      explanation:
        'Kedua pernyataan benar (konflik bilateral anggota dapat mengganggu stabilitas ASEAN, dan Indonesia serta Malaysia termasuk 5 negara pendiri ASEAN), namun keduanya tidak memiliki hubungan sebab-akibat langsung.',
    },
    {
      id: 'p6-q16',
      number: 16,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Sumber Primer & Sekunder',
      sourceTag: 'TKA Sejarah 2025 #8',
      prompt:
        'Dalam meneliti Konferensi Asia Afrika 1955, seorang siswa membaca naskah pidato asli Presiden Soekarno (1955) dan buku sejarah kontemporer terbitan tahun 2015 tentang KAA. Bagaimana perbedaan karakteristik antara dua bahan yang digunakan siswa tersebut?',
      options: [
        { key: 'A', text: 'Keduanya memiliki bobot primer yang sama karena membahas topik identik' },
        { key: 'B', text: 'Buku lebih unggul mutlak sehingga naskah pidato tidak perlu diverifikasi' },
        { key: 'C', text: 'Naskah pidato tidak memiliki konteks zaman dibandingkan buku terbitan baru' },
        { key: 'D', text: 'Naskah pidato adalah sumber sekunder, sedangkan buku adalah sumber primer' },
        { key: 'E', text: 'Naskah pidato merupakan pandangan langsung pelaku sejarah (primer), sedangkan buku berisi interpretasi retrospektif dari penulis (sekunder)' },
      ],
      correctKey: 'E',
      explanation:
        'Naskah pidato asli 1955 merupakan sumber primer yang lahir sejaman dari pelaku sejarah langsung, sementara buku sejarah tahun 2015 merupakan sumber sekunder berisi analisis retrospektif sejarawan.',
    },
    {
      id: 'p6-q17',
      number: 17,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Sumber Primer Surabaya',
      sourceTag: 'KENAL TKA Paket 1 #4',
      prompt:
        'Dalam menulis sejarah Pertempuran Surabaya 10 November 1945, sejarawan harus membedakan sumber primer dan sekunder. Pernyataan berikut yang termasuk kategori sumber primer untuk merekonstruksi Pertempuran Surabaya adalah... (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Wawancara langsung dengan seorang pejuang yang terlibat dalam pertempuran' },
        { key: 'B', text: 'Arsip surat kabar lokal yang terbit pada minggu kedua November 1945' },
        { key: 'C', text: 'Dokumen resmi militer Inggris/Belanda mengenai situasi pertempuran saat itu' },
        { key: 'D', text: 'Buku sejarah nasional terbitan tahun 2022 yang membahas Pertempuran Surabaya' },
        { key: 'E', text: 'Artikel jurnal ilmiah tahun 2005 yang menafsirkan strategi perjuangan rakyat Surabaya' },
      ],
      correctKeys: ['A', 'B', 'C'],
      explanation:
        'Sumber primer berasal dari saksi/pelaku langsung atau arsip sejaman peristiwa (A, B, C). Buku terbitan 2022 dan artikel jurnal 2005 termasuk sumber sekunder.',
    },
    {
      id: 'p6-q18',
      number: 18,
      kind: 'kategori',
      topicBadge: 'Kelas 10 • Sumpah Palapa Majapahit',
      sourceTag: 'TKA Sejarah 2025 #14',
      prompt:
        'Gajah Mada mengucapkan Sumpah Palapa untuk menyatukan Nusantara hingga membawa Majapahit mencapai puncak kejayaan pada masa Hayam Wuruk. Pilih Tepat atau Tidak Tepat mengenai penafsiran pentingnya Sumpah Palapa bagi Majapahit!',
      categoryLabels: ['Tepat', 'Tidak Tepat'],
      categoryRows: [
        {
          statement: 'Sumpah Palapa bertujuan menyatukan Nusantara di bawah pengaruh Majapahit.',
          correctOption: 'Tepat',
        },
        {
          statement: 'Sumpah Palapa hanya berfokus pada perluasan wilayah daratan di Pulau Jawa saja.',
          correctOption: 'Tidak Tepat',
        },
        {
          statement: 'Sumpah Palapa mencerminkan cita-cita luhur dan visi politik besar Kerajaan Majapahit.',
          correctOption: 'Tepat',
        },
      ],
      explanation:
        'Sumpah Palapa bertujuan menyatukan wilayah Nusantara lintas laut (bukan hanya daratan Jawa — sehingga pernyataan 2 Tidak Tepat) dan menjadi visi besar pemersatu politik Majapahit (pernyataan 1 dan 3 Tepat).',
    },
    {
      id: 'p6-q19',
      number: 19,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Perang Tellumpoccoe',
      sourceTag: 'TKA Sejarah 2025 #18',
      prompt:
        'Perang Tellumpoccoe terjadi pada 1582–1611 di Sulawesi Selatan sebagai konflik antara Kesultanan Gowa-Tallo dan aliansi kerajaan Bugis (Bone, Wajo, Soppeng). Bagaimana dampak perang tersebut dalam kehidupan ekonomi di Nusantara? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Kemenangan Gowa-Tallo memperkuat kontrol atas jalur perdagangan rempah di Indonesia Timur' },
        { key: 'B', text: 'Perang tersebut menjadikan Bone sebagai penguasa tunggal jalur pelayaran Makassar' },
        { key: 'C', text: 'Gowa-Tallo menjadi penguasa perekonomian di jalur pelayaran sekitar Sulawesi Selatan' },
        { key: 'D', text: 'Perdagangan di Sulawesi Selatan berhenti total selama seratus tahun' },
        { key: 'E', text: 'Pengaruh Bone di bidang ekonomi melemah setelah kalah menghadapi Gowa-Tallo' },
      ],
      correctKeys: ['A', 'C', 'E'],
      explanation:
        'Kemenangan Gowa-Tallo atas persekutuan Tellumpoccoe mengukuhkan Makassar (Somba Opu) sebagai pusat niaga utama Indonesia Timur yang mengontrol perdagangan rempah (A, C) dan melemahkan dominasi ekonomi Bone (E).',
    },
    {
      id: 'p6-q20',
      number: 20,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Perubahan & Keberlanjutan',
      sourceTag: 'KENAL TKA Paket 1 #2',
      prompt:
        'Pada masa Orde Baru, pembangunan dipusatkan di kota-kota besar terutama di Pulau Jawa. Hingga kini ketimpangan infrastruktur dan akses pendidikan antara wilayah barat dan timur Indonesia masih terasa. Kesenjangan sosial antarwilayah yang dialami pelajar saat ini dapat dikaitkan dengan...',
      options: [
        { key: 'A', text: 'Keberlanjutan pola pembangunan yang tidak merata sejak masa Orde Baru' },
        { key: 'B', text: 'Program transmigrasi yang mengurangi jumlah penduduk di daerah tertinggal' },
        { key: 'C', text: 'Pengaruh budaya global yang merusak nilai-nilai pendidikan tradisional lokal' },
        { key: 'D', text: 'Kesalahan sistem desentralisasi yang melarang daerah membangun sekolah' },
        { key: 'E', text: 'Kurangnya minat belajar masyarakat desa terhadap teknologi modern' },
      ],
      correctKey: 'A',
      explanation:
        'Dalam konsep waktu sejarah, ketimpangan yang masih berlangsung hingga masa kini merupakan contoh konsep keberlanjutan (continuity) dari pola pembangunan sentralistik masa Orde Baru.',
    },
  ],
};
