export interface TimelineEvent {
  id: string;
  year: string;
  sortOrder: number;
  eraKey: 'praaksara' | 'kerajaan' | 'kolonial' | 'pergerakan' | 'kontemporer';
  eraLabel: string;
  title: string;
  summary: string;
  keyFigures: string[];
  chapterId: string;
  packageId: string;
}

export interface HistoryFlashcard {
  id: string;
  eraLabel: string;
  grade: 'Kelas 10' | 'Kelas 11' | 'Kelas 12';
  frontTitle: string;
  frontHint: string;
  backAnswer: string;
  keyFact: string;
  chapterId: string;
}

export const HISTORY_TIMELINE: TimelineEvent[] = [
  {
    id: 'tl-01',
    year: '± 1,5 Juta – 500 SM',
    sortOrder: 1,
    eraKey: 'praaksara',
    eraLabel: 'Praaksara',
    title: 'Kehidupan Manusia Purba & Kebudayaan Batu–Logam',
    summary:
      'Dimulai dari Meganthropus paleojavanicus dan Pithecanthropus erectus (Sangiran, Trinil) pada masa berburu-meramu (Paleolitikum), berlanjut ke revolusi Neolitikum (bercocok tanam, beliung persegi, kapak lonjong), tradisi Megalitikum (menhir, dolmen, punden berundak), hingga masa Perundagian (nekara Pejeng, teknik a cire perdue dan bivalve).',
    keyFigures: ['Eugene Dubois', 'G.H.R. von Koenigswald', 'Teuku Jacob'],
    chapterId: 'set-02',
    packageId: 'paket-1',
  },
  {
    id: 'tl-02',
    year: 'Abad IV – VII M',
    sortOrder: 2,
    eraKey: 'kerajaan',
    eraLabel: 'Hindu-Buddha',
    title: 'Kutai, Tarumanegara, dan Kejayaan Maritim Sriwijaya',
    summary:
      'Masuknya aksara Pallawa dan bahasa Sanskerta menandai zaman sejarah lewat tujuh Yupa Kutai (Raja Mulawarman) dan prasasti Tarumanegara (Purnawarman). Sriwijaya kemudian tampil sebagai kerajaan maritim Buddha terbesar di Asia Tenggara yang menguasai Selat Malaka serta menjadi pusat studi agama Buddha (Sakyakirti).',
    keyFigures: ['Kudungga', 'Mulawarman', 'Purnawarman', 'Dapunta Hyang', 'Balaputradewa'],
    chapterId: 'set-03',
    packageId: 'paket-2',
  },
  {
    id: 'tl-03',
    year: 'Abad VIII – XV M',
    sortOrder: 3,
    eraKey: 'kerajaan',
    eraLabel: 'Hindu-Buddha',
    title: 'Mataram Kuno, Singasari, hingga Puncak Majapahit',
    summary:
      'Dinasti Sanjaya (Hindu) dan Syailendra (Buddha) membangun Candi Prambanan dan Borobudur. Setelah Singasari (Kertanegara & Ekspedisi Pamalayu), Raden Wijaya mendirikan Majapahit (1293) yang mencapai puncak keemasan pada masa Hayam Wuruk dan Mahapatih Gajah Mada (Sumpah Palapa) dengan karya sastra Negarakertagama & Sutasoma.',
    keyFigures: ['Sanjaya', 'Kertanegara', 'Raden Wijaya', 'Hayam Wuruk', 'Gajah Mada', 'Mpu Tantular'],
    chapterId: 'set-03',
    packageId: 'paket-2',
  },
  {
    id: 'tl-04',
    year: 'Abad XIII – XVII M',
    sortOrder: 4,
    eraKey: 'kerajaan',
    eraLabel: 'Kesultanan Islam',
    title: 'Samudera Pasai, Demak, Mataram Islam, hingga Makassar',
    summary:
      'Islam berkembang melalui perdagangan, perkawinan, pendidikan pesantren, tasawuf, dan akulturasi seni. Berdiri Samudera Pasai (Malik al-Saleh), Aceh Darussalam (Sultan Iskandar Muda), Demak (Raden Patah & Wali Songo), Mataram Islam (Sultan Agung), Ternate-Tidore (Sultan Baabullah), dan Gowa-Tallo (Sultan Hasanuddin).',
    keyFigures: ['Malik al-Saleh', 'Raden Patah', 'Sultan Iskandar Muda', 'Sultan Agung', 'Sultan Hasanuddin'],
    chapterId: 'set-04',
    packageId: 'paket-2',
  },
  {
    id: 'tl-05',
    year: '1511 – 1799',
    sortOrder: 5,
    eraKey: 'kolonial',
    eraLabel: 'Kolonialisme',
    title: 'Kedatangan Portugis, Monopoli VOC, dan Perlawanan Awal',
    summary:
      'Setelah Portugis menaklukkan Malaka (1511), Belanda mendirikan kongsi dagang VOC (1602) dengan hak oktroi (monopoli, mencetak uang, membentuk tentara, perang). Kebijakan verplichte leverantie, contingenten, dan pelayaran hongi memicu perlawanan Sultan Agung (1628–1629), Sultan Ageng Tirtayasa, dan Sultan Hasanuddin.',
    keyFigures: ['Alfonso de Albuquerque', 'J.P. Coen', 'Sultan Baabullah', 'Sultan Ageng Tirtayasa'],
    chapterId: 'set-05',
    packageId: 'paket-3',
  },
  {
    id: 'tl-06',
    year: '1830 – 1901',
    sortOrder: 6,
    eraKey: 'kolonial',
    eraLabel: 'Kolonialisme',
    title: 'Perang Kolonial Abad XIX, Tanam Paksa, dan Politik Pintu Terbuka',
    summary:
      'Pasca bubarnya VOC (1799), pemerintahan Daendels-Raffles berlanjut ke Perang Diponegoro (1825–1830), Perang Padri (1821–1837), dan Perang Aceh (1873–1904). Pemerintah Hindia Belanda menerapkan Cultuurstelsel (Van den Bosch, 1830), lalu beralih ke UU Agraria 1870 & Ekonomi Liberal hingga Politik Etis (1901).',
    keyFigures: ['Pangeran Diponegoro', 'Tuanku Imam Bonjol', 'Cut Nyak Dien', 'Van den Bosch', 'Douwes Dekker'],
    chapterId: 'set-06',
    packageId: 'paket-3',
  },
  {
    id: 'tl-07',
    year: '1908 – 1928',
    sortOrder: 7,
    eraKey: 'pergerakan',
    eraLabel: 'Pergerakan Nasional',
    title: 'Budi Utomo, Sarekat Islam, Indische Partij, hingga Sumpah Pemuda',
    summary:
      'Berdirinya Budi Utomo (20 Mei 1908) mengawali fase organisasi modern. Disusul Sarekat Islam (1911/1912), Indische Partij (Tiga Serangkai, 1912), Perhimpunan Indonesia (Manifesto Politik 1925), PNI (1927), dan Kongres Pemuda II yang melahirkan ikrar Sumpah Pemuda (28 Oktober 1928).',
    keyFigures: ['Dr. Sutomo', 'H.O.S. Tjokroaminoto', 'Douwes Dekker', 'Ki Hajar Dewantara', 'Soekarno'],
    chapterId: 'set-08',
    packageId: 'paket-4',
  },
  {
    id: 'tl-08',
    year: '1942 – 17 Agt 1945',
    sortOrder: 8,
    eraKey: 'pergerakan',
    eraLabel: 'Jepang & Proklamasi',
    title: 'Pendudukan Jepang, BPUPKI–PPKI, Rengasdengklok, dan Proklamasi',
    summary:
      'Jepang menduduki Indonesia sejak Maret 1942 (Perjanjian Kalijati) dan membentuk Putera, PETA, Seinendan, serta romusha. Menjelang kekalahan Sekutu, dibentuk BPUPKI (rumusan Pancasila & UUD 1945) dan PPKI. Setelah peristiwa Rengasdengklok (16 Agustus), Proklamasi Kemerdekaan dibacakan 17 Agustus 1945 pukul 10.00 WIB.',
    keyFigures: ['Soekarno', 'Moh. Hatta', 'Ahmad Soebardjo', 'Sayuti Melik', 'Sutan Sjahrir'],
    chapterId: 'set-10',
    packageId: 'paket-4',
  },
  {
    id: 'tl-09',
    year: '1945 – 1950',
    sortOrder: 9,
    eraKey: 'kontemporer',
    eraLabel: 'Revolusi & Demokrasi',
    title: 'Perjuangan Bersenjata & Diplomasi hingga Pengakuan Kedaulatan',
    summary:
      'Indonesia mempertahankan kemerdekaan lewat Pertempuran Surabaya (10 Nov 1945), Bandung Lautan Api, Puputan Margarana, Serangan Umum 1 Maret 1949, serta jalur diplomasi: Perjanjian Linggarjati (1947), Renville (1948), Roem-Royen (1949), hingga Konferensi Meja Bundar (KMB) di Den Haag (27 Desember 1949).',
    keyFigures: ['Bung Tomo', 'Jenderal Sudirman', 'Sri Sultan Hamengkubuwono IX', 'Moh. Hatta'],
    chapterId: 'set-11',
    packageId: 'paket-5',
  },
  {
    id: 'tl-10',
    year: '1950 – 1966',
    sortOrder: 10,
    eraKey: 'kontemporer',
    eraLabel: 'Demokrasi Liberal–Terpimpin',
    title: 'Demokrasi Liberal, KAA 1955, Dekrit Presiden 1959, dan G30S/PKI',
    summary:
      'Masa Demokrasi Liberal ditandai jatuh bangunnya 7 kabinet, suksesnya Konferensi Asia-Afrika Bandung (1955) & Pemilu I 1955, serta pergolakan daerah (DI/TII, PRRI/Permesta). Kebuntuan Konstituante memicu Dekrit Presiden 5 Juli 1959 menuju Demokrasi Terpimpin, Trikora (Irian Barat), hingga peristiwa 1965 dan Supersemar 1966.',
    keyFigures: ['Ali Sastroamidjojo', 'Ir. Djuanda', 'Soekarno', 'A.H. Nasution', 'Soeharto'],
    chapterId: 'set-14',
    packageId: 'paket-5',
  },
  {
    id: 'tl-11',
    year: '1966 – 1998 – Kini',
    sortOrder: 11,
    eraKey: 'kontemporer',
    eraLabel: 'Orde Baru & Reformasi',
    title: 'Pembangunan Orde Baru, Krisis Moneter, dan Era Reformasi 1998',
    summary:
      'Orde Baru menjalankan Trilogi Pembangunan, Pelita, swasembada beras, dan penyederhanaan partai (1973), namun menguatnya sentralisasi & KKN serta krisis moneter 1997 memicu gerakan mahasiswa. Soeharto mengundurkan diri 21 Mei 1998, membuka era Reformasi (B.J. Habibie, Amandemen UUD 1945, Otonomi Daerah, Pemilu langsung).',
    keyFigures: ['Soeharto', 'B.J. Habibie', 'Abdurrahman Wahid', 'Megawati Soekarnoputri'],
    chapterId: 'set-16',
    packageId: 'paket-5',
  },
  {
    id: 'tl-12',
    year: '1947 – 1991 – Kini',
    sortOrder: 12,
    eraKey: 'kontemporer',
    eraLabel: 'Sejarah Dunia',
    title: 'Perang Dingin, Gerakan Non-Blok, Runtuhnya Blok Timur & ASEAN',
    summary:
      'Rivalitas ideologi AS (Blok Barat/NATO) dan Uni Soviet (Blok Timur/Pakta Warsawa) melahirkan Gerakan Non-Blok (1961) dengan Indonesia sebagai pemrakarsa. Glasnost & Perestroika Gorbachev mengakhiri Uni Soviet (1991), sementara di Asia Tenggara Indonesia aktif mendirikan ASEAN (1967) dan mengirim Pasukan Garuda.',
    keyFigures: ['Mikhail Gorbachev', 'Adam Malik', 'Jawaharlal Nehru', 'Gamal Abdul Nasser'],
    chapterId: 'set-18',
    packageId: 'paket-6',
  },
];

export const HISTORY_FLASHCARDS: HistoryFlashcard[] = [
  {
    id: 'fc-01',
    eraLabel: 'Ilmu Sejarah',
    grade: 'Kelas 10',
    frontTitle: 'Diakronis vs Sinkronis',
    frontHint: 'Apa perbedaan utama kedua cara berpikir sejarah ini?',
    backAnswer:
      'Diakronis berarti memanjang dalam waktu tetapi terbatas dalam ruang (kronologis/proses perubahan). Sinkronis berarti meluas dalam ruang tetapi terbatas dalam waktu (menggunakan pendekatan ilmu sosial seperti ekonomi/sosiologi).',
    keyFact: 'Kata kunci: Diakronis = waktu (kronologi); Sinkronis = ruang & struktur sosial.',
    chapterId: 'set-01',
  },
  {
    id: 'fc-02',
    eraLabel: 'Ilmu Sejarah',
    grade: 'Kelas 10',
    frontTitle: '4 Tahapan Penelitian Sejarah',
    frontHint: 'Sebutkan urutan metode penelitian sejarah yang benar!',
    backAnswer:
      '1) Heuristik (pengumpulan sumber), 2) Verifikasi / Kritik Sumber (ekstern untuk keaslian fisik, intern untuk kredibilitas isi), 3) Interpretasi (penafsiran fakta), dan 4) Historiografi (penulisan sejarah).',
    keyFact: 'Sebelum Heuristik dimulai dengan Pemilihan Topik.',
    chapterId: 'set-01',
  },
  {
    id: 'fc-03',
    eraLabel: 'Praaksara',
    grade: 'Kelas 10',
    frontTitle: 'Revolusi Kebudayaan Neolitikum',
    frontHint: 'Mengapa masa bercocok tanam (Neolitikum) disebut revolusi peradaban?',
    backAnswer:
      'Karena terjadi perubahan pola hidup mendasar dari food gathering (berburu-meramu dan nomaden) menjadi food producing (bercocok tanam, beternak, dan hidup menetap/sedenter).',
    keyFact: 'Hasil budaya khas: beliung persegi, kapak lonjong, gerabah.',
    chapterId: 'set-02',
  },
  {
    id: 'fc-04',
    eraLabel: 'Hindu-Buddha',
    grade: 'Kelas 10',
    frontTitle: 'Teori Masuknya Hindu-Buddha ke Nusantara',
    frontHint: 'Siapa tokoh di balik Teori Brahmana, Ksatria, Waisya, dan Arus Balik?',
    backAnswer:
      'Brahmana: J.C. van Leur (kaum pendeta menguasai bahasa Sanskerta & ritual Vratyastoma); Ksatria: F.D.K. Bosch/R.C. Majumdar/C.C. Berg; Waisya: N.J. Krom; Arus Balik: F.D.K. Bosch (pelajar Nusantara belajar langsung ke India/Nalanda).',
    keyFact: 'Prasasti tertua Kutai berbahasa Sanskerta & huruf Pallawa menguatkan Teori Brahmana.',
    chapterId: 'set-03',
  },
  {
    id: 'fc-05',
    eraLabel: 'Kesultanan Islam',
    grade: 'Kelas 10',
    frontTitle: 'Wujud Akulturasi Budaya Islam–Nusantara',
    frontHint: 'Sebutkan ciri khas arsitektur masjid kuno dan makam Islam di Indonesia!',
    backAnswer:
      'Atap tumpang bersusun ganjil (mengikuti bentuk meru), tidak memakai kubah, terdapat kentongan/bedug, menara Masjid Kudus menyerupai candi Hindu-Jawa, dan nisan/makam berada di bukit (seperti makam Imogiri).',
    keyFact: 'Sunan Kalijaga juga memanfaatkan wayang kulit & gamelan sebagai media dakwah.',
    chapterId: 'set-04',
  },
  {
    id: 'fc-06',
    eraLabel: 'Kolonialisme',
    grade: 'Kelas 11',
    frontTitle: 'Hak Oktroi VOC (1602)',
    frontHint: 'Apa saja hak istimewa yang dimiliki VOC dari pemerintah Belanda?',
    backAnswer:
      'Hak monopoli perdagangan di Timur Tanjung Harapan, mencetak mata uang sendiri, memiliki tentara & membangun benteng, menyatakan perang atau berdamai dengan raja lokal, serta mengangkat pegawai sendiri.',
    keyFact: 'VOC bubar pada 31 Desember 1799 karena korupsi, biaya perang, dan persaingan dagang.',
    chapterId: 'set-05',
  },
  {
    id: 'fc-07',
    eraLabel: 'Kolonialisme',
    grade: 'Kelas 11',
    frontTitle: 'Perbedaan Tanam Paksa & Ekonomi Liberal',
    frontHint: 'Apa perubahan mendasar setelah terbitnya UU Agraria 1870?',
    backAnswer:
      'Tanam Paksa (1830–1870) dikelola langsung oleh negara (monopoli pemerintah). Setelah UU Agraria 1870 (Politik Pintu Terbuka), modal swasta asing bebas masuk menyewa tanah perkebunan hingga 75 tahun.',
    keyFact: 'Politik Etis (1901) dicetuskan Van Deventer lewat Trilogi: Irigasi, Edukasi, Emigrasi.',
    chapterId: 'set-06',
  },
  {
    id: 'fc-08',
    eraLabel: 'Pergerakan Nasional',
    grade: 'Kelas 11',
    frontTitle: 'Perubahan Strategi Sebelum vs Sesudah 1908',
    frontHint: 'Mengapa perjuangan pasca 1908 dianggap jauh lebih efektif?',
    backAnswer:
      'Sebelum 1908 bersifat kedaerahan, fisik/bersenjata, bergantung pada tokoh karismatik (raja/ulama), dan belum terorganisasi. Sesudah 1908 bersifat nasional, kooperatif/non-kooperatif melalui organisasi modern, dan dipimpin golongan terpelajar.',
    keyFact: '20 Mei 1908 (Budi Utomo) diperingati sebagai Hari Kebangkitan Nasional.',
    chapterId: 'set-08',
  },
  {
    id: 'fc-09',
    eraLabel: 'Jepang & Proklamasi',
    grade: 'Kelas 11',
    frontTitle: 'Makna Peristiwa Rengasdengklok (16 Agustus 1945)',
    frontHint: 'Mengapa golongan muda membawa Soekarno–Hatta ke Rengasdengklok?',
    backAnswer:
      'Untuk menjauhkan Soekarno–Hatta dari pengaruh Jepang dan mendesak agar Proklamasi Kemerdekaan segera dilaksanakan oleh kekuatan bangsa Indonesia sendiri tanpa menunggu janji PPKI buatan Jepang.',
    keyFact: 'Jalan tengah dicapai berkat jaminan Ahmad Soebardjo bahwa proklamasi terjadi paling lambat 17 Agustus 1945.',
    chapterId: 'set-10',
  },
  {
    id: 'fc-10',
    eraLabel: 'Revolusi Kemerdekaan',
    grade: 'Kelas 12',
    frontTitle: 'Linggarjati, Renville, Roem-Royen, dan KMB',
    frontHint: 'Bagaimana perkembangan wilayah RI dari Linggarjati hingga KMB?',
    backAnswer:
      'Linggarjati (1947): Belanda mengakui RI de facto atas Jawa, Madura, Sumatra. Renville (1948): wilayah RI makin sempit di balik Garis Van Mook. Roem-Royen (1949): pengembalian pemerintahan RI ke Yogyakarta. KMB (1949): pengakuan kedaulatan RIS oleh Belanda (kecuali Irian Barat ditunda 1 tahun).',
    keyFact: 'RIS dibubarkan dan kembali ke NKRI pada 17 Agustus 1950.',
    chapterId: 'set-11',
  },
  {
    id: 'fc-11',
    eraLabel: 'Demokrasi & Orde Baru',
    grade: 'Kelas 12',
    frontTitle: 'Dekrit Presiden 5 Juli 1959',
    frontHint: 'Apa 3 isi pokok Dekrit Presiden 5 Juli 1959?',
    backAnswer:
      '1) Pembubaran Badan Konstituante, 2) Berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta 3) Pembentukan MPRS dan DPAS dalam waktu sesingkat-singkatnya.',
    keyFact: 'Dekrit menandai berakhirnya Demokrasi Liberal dan dimulainya Demokrasi Terpimpin.',
    chapterId: 'set-14',
  },
  {
    id: 'fc-12',
    eraLabel: 'Sejarah Dunia',
    grade: 'Kelas 12',
    frontTitle: 'Politik Luar Negeri Bebas Aktif & GNB',
    frontHint: 'Apa peran strategis Indonesia dalam Perang Dingin?',
    backAnswer:
      'Indonesia mencetuskan politik Bebas Aktif ("Mendayung antara Dua Karang" – Moh. Hatta), menjadi tuan rumah KAA 1955 di Bandung (Dasasila Bandung), serta menjadi salah satu pendiri Gerakan Non-Blok (1961) dan ASEAN (1967).',
    keyFact: 'Bebas = tidak memihak blok militer mana pun; Aktif = ikut menjaga perdamaian dunia.',
    chapterId: 'set-18',
  },
];
