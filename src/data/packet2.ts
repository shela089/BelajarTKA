import type { QuizPackage } from '../types';

export const packet2: QuizPackage = {
  id: 'paket-2',
  code: 'PAKET 02',
  title: 'Kerajaan Hindu-Buddha & Kesultanan Islam',
  subtitle: 'Paket Tryout #2: Kutai hingga Majapahit & Jaringan Kesultanan Islam',
  gradeTag: 'Kelas 10',
  eraKey: 'kerajaan',
  durationMinutes: 30,
  difficulty: 'Menengah',
  description:
    '20 soal mengenai teori masuknya Hindu-Buddha dan Islam, prasasti, akulturasi budaya, hingga dinamika politik dan ekonomi kerajaan Nusantara.',
  questions: [
    {
      id: 'p2-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Mataram Kuno',
      sourceTag: 'UM UGM 2003 Kode 421 (Set 03)',
      prompt: 'Gelar berikut ini dipakai penguasa Kerajaan Mataram Kuno, kecuali...',
      options: [
        { key: 'A', text: 'Sima' },
        { key: 'B', text: 'Pu' },
        { key: 'C', text: 'Rakai' },
        { key: 'D', text: 'Dyah' },
        { key: 'E', text: 'Abhiseka' },
      ],
      correctKey: 'A',
      explanation:
        'Sima bukan gelar penguasa Mataram Kuno melainkan nama ratu dari Kerajaan Holing (Kalingga), yaitu Ratu Sima. Sementara Pu (Mpu), Rakai, Dyah, dan Abhiseka merupakan gelar raja/penguasa Mataram Kuno.',
    },
    {
      id: 'p2-q2',
      number: 2,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Sistem Politik Tradisional',
      sourceTag: 'SBMPTN 2013 Kode 245 (Set 03)',
      prompt:
        'Proses pergantian kekuasaan di masa kerajaan-kerajaan tradisional sering diwarnai oleh tindak kekerasan.',
      sebabReason:
        'Batas wilayah administrasi kerajaan tradisional tidak bersifat permanen.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'B',
      explanation:
        'Pernyataan benar karena suksesi dinasti kerajaan sering memicu perebutan tahta berdarah. Alasan juga benar karena batas wilayah kerajaan tradisional berubah-ubah mengikuti kemenangan atau kekalahan perang, tetapi keduanya tidak berhubungan sebab-akibat.',
    },
    {
      id: 'p2-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Akulturasi Hindu-Buddha',
      sourceTag: 'SIMAK UI 2013 Kode 533 (Set 03)',
      prompt:
        'Perpaduan antara kebudayaan lokal dan kebudayaan Hindu-Buddha di Indonesia terjadi karena...',
      items1234: [
        '1. superioritas kebudayaan Hindu-Buddha',
        '2. masyarakat Indonesia memiliki local genius',
        '3. tekanan kekuasaan raja-raja Hindu-Buddha di Indonesia',
        '4. penyebaran Hindu-Buddha menggunakan media tradisi yang sudah ada',
      ],
      options: [
        { key: 'A', text: 'Jika (1), (2), dan (3) benar' },
        { key: 'B', text: 'Jika (1) dan (3) benar' },
        { key: 'C', text: 'Jika (2) dan (4) benar' },
        { key: 'D', text: 'Jika hanya (4) yang benar' },
        { key: 'E', text: 'Jika semuanya benar' },
      ],
      correctKey: 'C',
      explanation:
        'Agama dan kebudayaan Hindu-Buddha mudah diterima melalui akulturasi karena masyarakat Nusantara memiliki kecerdasan lokal (local genius) untuk mengolah unsur luar dan penyebarannya memakai media tradisi yang telah ada.',
    },
    {
      id: 'p2-q4',
      number: 4,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Teori Masuknya Hindu-Buddha',
      sourceTag: 'KENAL TKA Paket 1 #5',
      prompt:
        'Sumber sejarah menunjukkan adanya peran aktif masyarakat Indonesia dalam menimba ilmu langsung ke pusat ajaran di India, lalu menyebarkannya kembali di Nusantara. Berdasarkan bukti tersebut, teori yang paling meyakinkan adalah...',
      options: [
        { key: 'A', text: 'Teori Ksatria, karena bangsawan India memiliki pengaruh besar dalam kerajaan Nusantara' },
        { key: 'B', text: 'Teori Waisya, sebab interaksi dagang menjadi jalur utama pertukaran budaya' },
        { key: 'C', text: 'Teori Brahmana, karena upacara keagamaan hanya sah dibawakan kaum Brahmana' },
        { key: 'D', text: 'Teori Arus Balik, sebab ada bukti masyarakat Nusantara belajar ke India seperti tercatat dalam Prasasti Nalanda' },
        { key: 'E', text: 'Teori Campuran, karena setiap teori memiliki kelemahan' },
      ],
      correctKey: 'D',
      explanation:
        'Teori Arus Balik oleh F.D.K. Bosch menekankan peran aktif pelajar/cendekiawan Nusantara (termasuk dari Sriwijaya yang tercatat dalam Prasasti Nalanda) belajar agama Buddha ke India lalu menyebarkannya di tanah air.',
    },
    {
      id: 'p2-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Singasari',
      sourceTag: 'KENAL TKA Paket 1 #6',
      prompt:
        'Pada masa pemerintahan Kertanegara dari Kerajaan Singasari, dilancarkan Ekspedisi Pamalayu ke wilayah Sumatra pada tahun 1275. Ekspedisi ini bukan semata ekspansi militer, tetapi juga strategi politik menghalau invasi Mongol. Makna politik Ekspedisi Pamalayu menunjukkan bahwa...',
      options: [
        { key: 'A', text: 'Kertanegara berupaya menaklukkan Majapahit untuk memperluas kerajaan' },
        { key: 'B', text: 'Singasari sedang menghindari konfrontasi dengan kerajaan di Pulau Jawa' },
        { key: 'C', text: 'Singasari ingin memperkuat posisi terhadap ancaman eksternal sekaligus membangun pengaruh regional' },
        { key: 'D', text: 'Singasari ingin memulihkan hubungan dagang dengan Sriwijaya' },
        { key: 'E', text: 'Ekspedisi tersebut merupakan bentuk isolasi politik Singasari' },
      ],
      correctKey: 'C',
      explanation:
        'Ekspedisi Pamalayu bertujuan merangkul Kerajaan Melayu dan wilayah Sumatra sebagai benteng pertahanan regional menghadapi ancaman ekspansi Kubilai Khan (Mongol).',
    },
    {
      id: 'p2-q6',
      number: 6,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Kutai',
      sourceTag: 'Bank Soal Hindu-Buddha #2',
      prompt:
        'Perhatikan nama-nama raja Kutai berikut: (1) Mulawarman, (2) Kudungga, (3) Aswawarman. Berdasarkan isi prasasti Yupa, urutan sesuai generasinya dari yang tertua adalah...',
      options: [
        { key: 'A', text: '2, 1, dan 3' },
        { key: 'B', text: '3, 2, dan 1' },
        { key: 'C', text: '2, 3, dan 1' },
        { key: 'D', text: '1, 2, dan 3' },
        { key: 'E', text: '1, 3, dan 2' },
      ],
      correctKey: 'C',
      explanation:
        'Dalam Prasasti Yupa disebutkan bahwa Kudungga (pendiri) berputra Aswawarman (wangsakerta/pendiri dinasti), dan Aswawarman memiliki tiga putra dengan yang paling termasyhur adalah Mulawarman (puncak kejayaan).',
    },
    {
      id: 'p2-q7',
      number: 7,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Tarumanegara',
      sourceTag: 'Bank Soal Hindu-Buddha #249',
      prompt:
        'Prasasti Tarumanegara terpenting yang berisi antara lain tentang pembuatan saluran pengairan Sungai Gomati sepanjang 6.122 tombak (± 11 km) adalah...',
      options: [
        { key: 'A', text: 'Prasasti Lebak' },
        { key: 'B', text: 'Prasasti Tugu' },
        { key: 'C', text: 'Prasasti Ciaruteun' },
        { key: 'D', text: 'Prasasti Kebon Kopi' },
        { key: 'E', text: 'Prasasti Cidanghiang' },
      ],
      correctKey: 'B',
      explanation:
        'Prasasti Tugu merupakan prasasti terpanjang dari Tarumanegara yang menceritakan penggalian Sungai Candrabhaga dan Sungai Gomati oleh Raja Purnawarman untuk irigasi dan mencegah banjir.',
    },
    {
      id: 'p2-q8',
      number: 8,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Sriwijaya',
      sourceTag: 'Bank Soal Hindu-Buddha #14',
      prompt:
        'Berdasarkan catatan I-Tsing, pada abad ke-7 Masehi Kerajaan Sriwijaya menjadi pusat kajian ilmiah agama Buddha di Asia Tenggara. Banyak biksu Tiongkok termasuk I-Tsing belajar di Sriwijaya di bawah bimbingan guru besar agama Buddha bernama...',
      options: [
        { key: 'A', text: 'Wiradharma' },
        { key: 'B', text: 'Lokapala' },
        { key: 'C', text: 'Hwi-Ning' },
        { key: 'D', text: 'Sakyakirti' },
        { key: 'E', text: 'Dapunta Hyang' },
      ],
      correctKey: 'D',
      explanation:
        'Sesuai Set 03, Sakyakirti adalah pendeta/mahaguru Buddha terkenal di Sriwijaya yang membimbing I-Tsing dan menerjemahkan kitab suci Buddha.',
    },
    {
      id: 'p2-q9',
      number: 9,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Majapahit',
      sourceTag: 'Bank Soal Hindu-Buddha #127',
      prompt:
        'Perang saudara di kalangan keluarga istana Majapahit setelah wafatnya Hayam Wuruk antara Wikramawardhana dan Bhre Wirabumi yang melemahkan kekuatan Majapahit adalah...',
      options: [
        { key: 'A', text: 'Perang Paregreg' },
        { key: 'B', text: 'Perang Bubat' },
        { key: 'C', text: 'Perang Puputan' },
        { key: 'D', text: 'Perang Ganter' },
        { key: 'E', text: 'Perang Pralaya' },
      ],
      correctKey: 'A',
      explanation:
        'Perang Paregreg (1404–1406) adalah perang perebutan takhta antara Wikramawardhana (pusat) dan Bhre Wirabumi (Blambangan/timur) yang mempercepat kemunduran Majapahit.',
    },
    {
      id: 'p2-q10',
      number: 10,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Relief Candi Borobudur',
      sourceTag: 'TKA Sejarah 2025 #10',
      prompt:
        'Candi Borobudur memiliki ribuan panel relief, salah satunya Relief Karmawibhangga Panel nomor 65 yang menggambarkan petak sawah penuh bulir padi serta tikus-tikus yang memakan tanaman padi sementara warga menjaga ladang. Apa penggambaran yang tepat tentang kehidupan sosial masyarakat Jawa Kuno dari relief tersebut?',
      options: [
        { key: 'A', text: 'Masyarakat menjadikan anjing sebagai penjaga utama dari semua hama laut' },
        { key: 'B', text: 'Masyarakat belum mengenal metode penyimpanan padi, sehingga padi langsung dikonsumsi' },
        { key: 'C', text: 'Padi menjadi satu-satunya tanaman yang sudah bisa dibudidayakan masyarakat Mataram Kuno' },
        { key: 'D', text: 'Masyarakat hanya menjadikan padi sebagai sesajen dewa' },
        { key: 'E', text: 'Masyarakat Jawa Kuno sudah menghadapi hama tikus ketika membudidayakan padi di sawah' },
      ],
      correctKey: 'E',
      explanation:
        'Panel Karmawibhangga ke-65 secara visual memperlihatkan aktivitas pertanian padi masyarakat Jawa Kuno sekaligus gangguan hama tikus di sawah yang harus dihalau petani.',
    },
    {
      id: 'p2-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Teori Masuknya Islam',
      sourceTag: 'TKA Sejarah 2025 #11',
      prompt:
        'Agama Islam masuk ke Nusantara melalui berbagai cara, salah satunya jalur perdagangan. Beberapa ahli berpendapat Islam dibawa oleh para pedagang dari Gujarat. Apa bukti utama yang mendukung Teori Gujarat tersebut?',
      options: [
        { key: 'A', text: 'Makam Sunan Ampel di Surabaya' },
        { key: 'B', text: 'Nisan Syekh Rukunuddin di Barus' },
        { key: 'C', text: 'Nisan Syekh Jumadil Kubro di Troloyo' },
        { key: 'D', text: 'Makam Fatimah binti Maimun di Gresik abad ke-11' },
        { key: 'E', text: 'Nisan Sultan Malik Al-Saleh di Samudera Pasai' },
      ],
      correctKey: 'E',
      explanation:
        'Snouck Hurgronje mengemukakan Teori Gujarat dengan bukti utama kesamaan corak batu nisan Sultan Malik Al-Saleh di Samudera Pasai (wafat 1297 M) dengan batu nisan dari Gujarat, India.',
    },
    {
      id: 'p2-q12',
      number: 12,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Penyebaran Islam',
      sourceTag: 'SIMAK UI 2012 Kode 823 (Set 04)',
      prompt:
        'Pada abad ke-10 M, ajaran agama Islam telah tersebar hingga ke kota-kota pantai di anak benua India.',
      sebabReason:
        'Pedagang Arab dan India telah menjalin hubungan perdagangan sebelum abad ke-10 M.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Sejak sebelum abad ke-10 M, pedagang Arab telah berlayar dan berdagang di kota-kota pesisir anak benua India (seperti Gujarat dan Malabar), sehingga ajaran Islam ikut tersebar di wilayah tersebut.',
    },
    {
      id: 'p2-q13',
      number: 13,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Kerajaan Gowa-Tallo',
      sourceTag: 'SIMAK UI 2013 Kode 533 (Set 04)',
      prompt:
        'Meski telah memeluk Islam sejak abad ke-15, raja-raja di Goa dan Tallo, Sulawesi Selatan tetap menjalin hubungan erat dengan pedagang Portugis yang Katolik.',
      sebabReason:
        'Baik raja-raja Gowa dan Tallo maupun Portugis tidak merasa menghadapi ancaman bersama yaitu kekuasaan kompeni Belanda yang berupaya memonopoli perdagangan rempah-rempah di Maluku.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'C',
      explanation:
        'Pernyataan benar (Gowa-Tallo menjalin hubungan dagang dengan Portugis), tetapi alasannya salah: mereka justru bekerja sama karena menghadapi ancaman BERSAMA yaitu monopoli perdagangan VOC (Belanda) di kawasan Indonesia Timur.',
    },
    {
      id: 'p2-q14',
      number: 14,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Pengaruh Islam',
      sourceTag: 'UM UGM 2003 Kode 432 (Set 04)',
      prompt:
        'Pengaruh Islam lebih kuat mengakar pada masyarakat yang belum terlalu kuat terpengaruh oleh kebudayaan Hindu-Buddha, seperti di wilayah...',
      options: [
        { key: 'A', text: 'Aceh dan Sumatera Timur' },
        { key: 'B', text: 'Jawa Timur dan Jawa Tengah' },
        { key: 'C', text: 'Sulawesi Selatan dan Sumatera Barat' },
        { key: 'D', text: 'Kalimantan Barat dan Aceh' },
        { key: 'E', text: 'Banten dan Sumatera Barat' },
      ],
      correctKey: 'C',
      explanation:
        'Sulawesi Selatan dan Sumatera Barat merupakan wilayah yang sedikit sekali mendapat pengaruh langsung pusat kerajaan Hindu-Buddha, sehingga tradisi dan syariat Islam mengakar sangat kuat.',
    },
    {
      id: 'p2-q15',
      number: 15,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Sosial Masyarakat Islam',
      sourceTag: 'KENAL TKA Paket 1 #7',
      prompt:
        'Masuknya Islam ke Nusantara menggeser struktur sosial berbasis kasta menjadi lebih egaliter. Bukti bahwa masuknya Islam berdampak terhadap hilangnya sistem kasta di Nusantara dapat dianalisis melalui... (Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Tumbuhnya pesantren yang menerima semua kalangan tanpa memandang keturunan atau status sosial' },
        { key: 'B', text: 'Peningkatan peran para ulama dan santri dalam struktur pemerintahan kerajaan bercorak Islam' },
        { key: 'C', text: 'Pembentukan kerajaan Islam yang tidak lagi memakai struktur sosial warisan Hindu seperti kasta ksatria' },
        { key: 'D', text: 'Pengaruh dakwah para wali yang mendorong masyarakat berpindah dari sistem kasta ke kesetaraan umat' },
        { key: 'E', text: 'Pengadopsian hukum adat Hindu yang disesuaikan dengan kasta brahmana' },
      ],
      correctKeys: ['A', 'C', 'D'],
      explanation:
        'Hilangnya sistem kasta tampak dari pendidikan pesantren yang terbuka untuk semua kalangan (A), kesultanan Islam yang tidak menggunakan sistem kasta warisan Hindu (C), serta dakwah para wali yang menekankan kesetaraan di hadapan Tuhan (D).',
    },
    {
      id: 'p2-q16',
      number: 16,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Akulturasi Islam',
      sourceTag: 'KENAL TKA Paket 1 #8',
      prompt:
        'Kedatangan Islam ke Indonesia tidak serta-merta menggantikan budaya lokal, melainkan mengalami proses akulturasi. Akulturasi budaya lokal dengan Islam dapat diamati melalui... (Pilihlah jawaban yang benar! Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Pertunjukan gamelan dan pembacaan syair keagamaan dalam perayaan Maulid Nabi di keraton' },
        { key: 'B', text: 'Digunakannya candi-candi Hindu sebagai tempat salat berjemaah utama' },
        { key: 'C', text: 'Penyelenggaraan Grebeg dan Sekaten sebagai sarana dakwah sekaligus pesta rakyat tahunan' },
        { key: 'D', text: 'Arsitektur atap masjid bertajug tumpang tiga menyerupai bangunan suci pra-Islam/Hindu' },
        { key: 'E', text: 'Dipertahankannya upacara ngaben sebagai bentuk ritual Islam di Bali' },
      ],
      correctKeys: ['A', 'C', 'D'],
      explanation:
        'Bentuk nyata akulturasi Islam dan budaya lokal antara lain gamelan dalam Maulid Nabi (A), tradisi Grebeg dan Sekaten (C), serta atap masjid tumpang tiga seperti pada Masjid Agung Demak (D).',
    },
    {
      id: 'p2-q17',
      number: 17,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Ekonomi Kerajaan Banten',
      sourceTag: 'TKA Sejarah 2025 #2',
      prompt:
        'Banten ditaklukkan Demak di bawah pimpinan Fatahillah dan segera tumbuh menjadi pelabuhan penting di Selat Sunda setelah Malaka jatuh ke tangan Portugis tahun 1511. Apa saja faktor yang memengaruhi perkembangan ekonomi Kerajaan Banten pada periode tersebut? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Pedagang India dan Arab tidak berlabuh lagi di Malaka setelah dikuasai Portugis' },
        { key: 'B', text: 'Banten menjadi tujuan pedagang karena menghasilkan lada dan pala yang banyak' },
        { key: 'C', text: 'Pedagang dari wilayah bagian Timur Nusantara banyak yang datang ke Banten' },
        { key: 'D', text: 'Situasi Majapahit memburuk sehingga Banten langsung menggantikannya di Jawa Timur' },
        { key: 'E', text: 'Banten merupakan pelabuhan tertutup khusus bagi pedagang Eropa saja' },
      ],
      correctKeys: ['A', 'B', 'C'],
      explanation:
        'Pasca jatuhnya Malaka ke Portugis (1511), pedagang Muslim (India & Arab) mengalihkan rute ke Selat Sunda/Banten (A); Banten juga kaya akan komoditas lada (B) dan menjadi simpul kedatangan pedagang dari Nusantara Timur (C).',
    },
    {
      id: 'p2-q18',
      number: 18,
      kind: 'mcma',
      topicBadge: 'Kelas 10 • Ekonomi Kerajaan Demak',
      sourceTag: 'TKA Sejarah 2025 #7',
      prompt:
        'Demak awalnya bagian dari wilayah Majapahit lalu didirikan menjadi kerajaan Islam oleh Raden Fatah. Apa saja faktor yang membuat Demak memiliki peran penting dalam bidang ekonomi? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Demak terkenal sebagai penghasil beras yang mempunyai daerah pertanian luas' },
        { key: 'B', text: 'Situasi politik Banten sangat kacau sehingga Demak menggantikan Banten' },
        { key: 'C', text: 'Demak memiliki komoditas ekspor seperti beras, kain tenun, lilin, kayu jati, dan garam' },
        { key: 'D', text: 'Demak tidak menerapkan pajak masuk bagi kapal-kapal yang singgah' },
        { key: 'E', text: 'Demak menjadi pelabuhan penghubung antara wilayah timur dan barat Nusantara' },
      ],
      correctKeys: ['A', 'C', 'E'],
      explanation:
        'Demak merupakan kerajaan agraris-maritim yang subur dengan komoditas andalan beras, kayu jati, garam, lilin, dan kain tenun (A, C), serta berperan sebagai bandar transito penghubung Maluku (timur) dan Malaka (barat) (E).',
    },
    {
      id: 'p2-q19',
      number: 19,
      kind: 'kategori',
      topicBadge: 'Kelas 10 • Jejak Budaya Walisongo',
      sourceTag: 'TKA Sejarah 2025 #16',
      prompt:
        'Walisongo menggunakan berbagai pendekatan budaya dalam menyebarkan Islam di Jawa. Tentukan kategori Tepat atau Tidak Tepat untuk setiap pernyataan tentang jejak budaya Islam di Jawa berikut!',
      categoryLabels: ['Tepat', 'Tidak Tepat'],
      categoryRows: [
        {
          statement: 'Pembaharuan bentuk wayang yang sebelumnya berbentuk gambar manusia menjadi gambar dekoratif',
          correctOption: 'Tepat',
        },
        {
          statement: 'Menggunakan tembang-tembang Jawa dalam menyampaikan tuntunan-tuntunan hidup',
          correctOption: 'Tepat',
        },
        {
          statement: 'Pertunjukan tari Sanghyang saat melakukan upacara keagamaan Islam tradisional',
          correctOption: 'Tidak Tepat',
        },
      ],
      explanation:
        'Walisongo (khususnya Sunan Kalijaga) memodifikasi wayang kulit menjadi figur stilasi/dekoratif agar sesuai ajaran Islam (Tepat) dan menciptakan tembang macapat seperti Ilir-ilir (Tepat). Tari Sanghyang adalah tarian ritual sakral Hindu Bali, bukan tradisi Islam Jawa (Tidak Tepat).',
    },
    {
      id: 'p2-q20',
      number: 20,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Kerajaan Aceh & Sastra',
      sourceTag: 'Bank Soal Kerajaan Islam #50',
      prompt:
        'Kitab Bustanussalatin yang berisi rangkuman ajaran Islam serta kisah para raja Aceh yang ditulis pada masa Sultan Iskandar Thani dikarang oleh...',
      options: [
        { key: 'A', text: 'Samsuddin As-Sumaterani' },
        { key: 'B', text: 'Muzaffar Syah' },
        { key: 'C', text: 'Hamzah Fansuri' },
        { key: 'D', text: 'Raja Ali Haji' },
        { key: 'E', text: 'Nuruddin Ar-Raniri' },
      ],
      correctKey: 'E',
      explanation:
        'Sesuai Set 04, Nuruddin Ar-Raniri adalah ulama dan penasihat Kesultanan Aceh pada masa Sultan Iskandar Thani yang menulis kitab terkenal Bustanussalatin.',
    },
  ],
};
