import type { QuizPackage } from '../types';

export const packet1: QuizPackage = {
  id: 'paket-1',
  code: 'PAKET 01',
  title: 'Dasar Ilmu Sejarah & Kehidupan Praaksara',
  subtitle: 'Paket Tryout #1: Metodologi Sejarah, Konsep Waktu & Manusia Purba',
  gradeTag: 'Kelas 10',
  eraKey: 'praaksara',
  durationMinutes: 30,
  difficulty: 'Menengah',
  description:
    '20 soal pilihan ganda, sebab-akibat, dan analisis sumber dari materi Pengantar Ilmu Sejarah dan Zaman Praaksara Nusantara.',
  questions: [
    {
      id: 'p1-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Dasar Ilmu Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #1',
      prompt:
        'Satu peristiwa sejarah selalu berhubungan dengan peristiwa sebelumnya dan berdampak terhadap peristiwa yang akan datang. Hal ini disebut sebagai hukum...',
      options: [
        { key: 'A', text: 'Diskontinuitas' },
        { key: 'B', text: 'Kontinuitas' },
        { key: 'C', text: 'Diakronis' },
        { key: 'D', text: 'Sinkronis' },
        { key: 'E', text: 'Kausalitas' },
      ],
      correctKey: 'E',
      explanation:
        'Hukum kausalitas (sebab-akibat) menyatakan bahwa setiap peristiwa sejarah memiliki keterkaitan sebab dari peristiwa sebelumnya dan menimbulkan akibat bagi peristiwa sesudahnya.',
    },
    {
      id: 'p1-q2',
      number: 2,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Konsep Berpikir Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #3',
      prompt:
        'Meneliti sejarah Proklamasi Kemerdekaan Indonesia 17 Agustus 1945 dengan cara menelusuri terjadinya peristiwa dari aspek sosial, ekonomi, dan politik termasuk dalam cara berpikir...',
      options: [
        { key: 'A', text: 'Diakronis' },
        { key: 'B', text: 'Empiris' },
        { key: 'C', text: 'Kronologis' },
        { key: 'D', text: 'Sinkronis' },
        { key: 'E', text: 'Kausalitas' },
      ],
      correctKey: 'D',
      explanation:
        'Cara berpikir sinkronis meneliti gejala-gejala peristiwa sejarah yang meluas dalam ruang (mengupas berbagai aspek: sosial, ekonomi, politik) tetapi dalam waktu yang terbatas (17 Agustus 1945).',
    },
    {
      id: 'p1-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Ruang & Waktu Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #5',
      prompt:
        'Peristiwa sejarah Proklamasi Kemerdekaan Indonesia yang dikumandangkan oleh Ir. Soekarno di Jalan Pegangsaan Timur No. 56 Jakarta pada 17 Agustus 1945 adalah awal perjalanan bangsa Indonesia sebagai negara merdeka. Dari pernyataan tersebut yang merupakan unsur ruang sebagai objek sejarah adalah...',
      options: [
        { key: 'A', text: 'Ir. Soekarno' },
        { key: 'B', text: 'Jalan Pegangsaan Timur No. 56 Jakarta' },
        { key: 'C', text: 'Jalan Pegangsaan Timur No. 56 Jakarta pada 17 Agustus 1945' },
        { key: 'D', text: 'Peristiwa sejarah Proklamasi Kemerdekaan Indonesia' },
        { key: 'E', text: '17 Agustus 1945' },
      ],
      correctKey: 'B',
      explanation:
        'Dalam sejarah terdapat tiga unsur utama: manusia (Ir. Soekarno), ruang/tempat terjadinya peristiwa (Jalan Pegangsaan Timur No. 56 Jakarta), dan waktu (17 Agustus 1945).',
    },
    {
      id: 'p1-q4',
      number: 4,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Fungsi Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #6',
      prompt:
        'Setelah mengunjungi Museum Pengkhianatan Komunis (PKI), Gilbert terkesan dengan perjuangan para tentara dalam menumpas PKI. Oleh karena itu, Gilbert bercita-cita menjadi seorang Tentara Nasional Indonesia (TNI). Fungsi sejarah pada cerita tersebut adalah...',
      options: [
        { key: 'A', text: 'Rekreatif' },
        { key: 'B', text: 'Edukatif' },
        { key: 'C', text: 'Inspiratif' },
        { key: 'D', text: 'Instruktif' },
        { key: 'E', text: 'Fungsi sejarah sebagai pendidikan moral' },
      ],
      correctKey: 'C',
      explanation:
        'Menurut Prof. Dr. Nugroho Notosusanto, kegunaan sejarah meliputi edukatif, inspiratif, instruktif, dan rekreatif. Kisah masa lalu yang membangkitkan semangat serta cita-cita merupakan fungsi inspiratif.',
    },
    {
      id: 'p1-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Konsep Waktu',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #7',
      prompt:
        'Penulisan sejarah harus memerhatikan urutan waktunya untuk mencegah salah pemahaman. Penulisan peristiwa yang tidak sesuai dengan urutan waktunya disebut...',
      options: [
        { key: 'A', text: 'Anakronisme' },
        { key: 'B', text: 'Einmalig' },
        { key: 'C', text: 'Rekonstruksi' },
        { key: 'D', text: 'Historiografi' },
        { key: 'E', text: 'Periodisasi' },
      ],
      correctKey: 'A',
      explanation:
        'Anakronisme adalah kerancuan atau ketidaksesuaian penempatan waktu suatu peristiwa/unsur sejarah dengan urutan kronologisnya.',
    },
    {
      id: 'p1-q6',
      number: 6,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Metodologi Sejarah',
      sourceTag: 'SBMPTN 2013 Kode 241 (Set 01)',
      prompt:
        'Salah satu tahap dalam penelitian sejarah adalah kritik sumber yang terdiri atas kritik ekstern dan kritik intern.',
      sebabReason:
        'Kritik ekstern dilakukan untuk memperoleh sumber yang valid dan akurat, sedangkan kritik intern dilakukan untuk mendapatkan sumber yang otentik.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'C',
      explanation:
        'Pernyataan benar bahwa kritik sumber terdiri atas kritik ekstern dan kritik intern. Namun alasan terbalik: kritik ekstern menguji keaslian/otentisitas fisik sumber, sedangkan kritik intern menguji kredibilitas atau kebenaran isi informasi sumber.',
    },
    {
      id: 'p1-q7',
      number: 7,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Metodologi Sejarah',
      sourceTag: 'SBMPTN 2013 Kode 145 (Set 01)',
      prompt:
        'Sikap kritis dalam melakukan penelitian sejarah diutamakan untuk memeriksa akurasi informasi dari sumber-sumber primer.',
      sebabReason:
        'Buku sejarah yang menjadi sumber sekunder tidak perlu dikritisi lagi karena dalam proses penulisannya sudah sesuai dengan kaidah penelitian sejarah.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'C',
      explanation:
        'Pernyataan benar karena sumber primer sangat krusial akurasinya. Namun alasan salah karena sikap kritis (verifikasi) wajib dilakukan terhadap baik sumber primer maupun sumber sekunder.',
    },
    {
      id: 'p1-q8',
      number: 8,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Tahapan Penelitian Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #32',
      prompt: 'Urutan tahapan dalam penelitian sejarah yang benar adalah...',
      options: [
        { key: 'A', text: 'Pemilihan topik, verifikasi, interpretasi, heuristik, dan historiografi' },
        { key: 'B', text: 'Pemilihan topik, heuristik, verifikasi, interpretasi, dan historiografi' },
        { key: 'C', text: 'Pemilihan topik, interpretasi, heuristik, verifikasi, dan historiografi' },
        { key: 'D', text: 'Historiografi, verifikasi, heuristik, interpretasi, dan pemilihan topik' },
        { key: 'E', text: 'Historiografi, verifikasi, heuristik, pemilihan topik, dan interpretasi' },
      ],
      correctKey: 'B',
      explanation:
        'Langkah penelitian sejarah secara berurutan: (1) Pemilihan topik, (2) Heuristik (pengumpulan sumber), (3) Verifikasi/Kritik sumber, (4) Interpretasi (penafsiran), dan (5) Historiografi (penulisan sejarah).',
    },
    {
      id: 'p1-q9',
      number: 9,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Ilmu Bantu Sejarah',
      sourceTag: 'SPMB 2002 Kode 730 (Set 01)',
      prompt:
        'Cara menentukan umur suatu benda peninggalan sejarah dengan membandingkan bentuk benda yang ditemukan disebut metode...',
      options: [
        { key: 'A', text: 'Epigrafi' },
        { key: 'B', text: 'Topografi' },
        { key: 'C', text: 'Stratigrafi' },
        { key: 'D', text: 'Tipologi' },
        { key: 'E', text: 'Metode karbon' },
      ],
      correctKey: 'D',
      explanation:
        'Tipologi adalah ilmu/metode menentukan usia benda purbakala berdasarkan bentuk atau tipe bendanya. Epigrafi meneliti tulisan pada batu/prasasti, stratigrafi meneliti lapisan tanah, dan karbon-14 menggunakan peluruhan radioaktif.',
    },
    {
      id: 'p1-q10',
      number: 10,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Sumber Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #59',
      prompt:
        'Teja, seorang siswa SMA di Bandung, ditugaskan meneliti kehidupannya pada masa balita. Ia mengumpulkan akta kelahiran, kartu keluarga, foto masa kecil, serta melakukan wawancara kepada orang tuanya. Tindakan tersebut termasuk tahapan penelitian sejarah, yakni...',
      options: [
        { key: 'A', text: 'Interpretasi' },
        { key: 'B', text: 'Historiografi' },
        { key: 'C', text: 'Heuristik' },
        { key: 'D', text: 'Metode historis' },
        { key: 'E', text: 'Verifikasi' },
      ],
      correctKey: 'C',
      explanation:
        'Kegiatan mencari, mengumpulkan, dan menghimpun dokumen (akta, kartu keluarga, foto) serta wawancara saksi merupakan tahapan Heuristik.',
    },
    {
      id: 'p1-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Hakikat Sejarah',
      sourceTag: 'Bank Soal Dasar Ilmu Sejarah #45',
      prompt:
        'Novel Arus Balik karya Pramoedya Ananta Toer memiliki latar belakang sejarah yang dibumbui imajinasi pengarang. Dalam ruang lingkup sejarah, karya tersebut termasuk ke dalam...',
      options: [
        { key: 'A', text: 'Sejarah sebagai kisah' },
        { key: 'B', text: 'Mitos' },
        { key: 'C', text: 'Sejarah sebagai seni' },
        { key: 'D', text: 'Sejarah sebagai ilmu' },
        { key: 'E', text: 'Sejarah sebagai peristiwa' },
      ],
      correctKey: 'C',
      explanation:
        'Sesuai materi Set 01, sejarah sebagai seni mengedepankan estetika, kreativitas, imajinasi, emosi, dan gaya bahasa yang umum ditemui dalam novel sejarah, lukisan, film, dan drama.',
    },
    {
      id: 'p1-q12',
      number: 12,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Konsep Berpikir Sejarah',
      sourceTag: 'TKA Sejarah 2025 #1',
      prompt:
        'Pada tahun 1942, Jepang menduduki Indonesia dan melakukan sejumlah kebijakan seperti membubarkan organisasi politik, membentuk PUTERA dan PETA, serta melakukan kerja paksa romusha untuk persiapan perang Pasifik. Manakah pernyataan yang sesuai dengan cara berpikir sejarah sinkronik?',
      options: [
        { key: 'A', text: 'Dampak kebijakan Jepang terhadap perlawanan rakyat' },
        { key: 'B', text: 'Perubahan organisasi dari masa Belanda ke masa Jepang' },
        { key: 'C', text: 'Peristiwa dari masa pra-kemerdekaan hingga masa kemerdekaan' },
        { key: 'D', text: 'Perkembangan politik dari zaman penjajahan hingga kemerdekaan' },
        { key: 'E', text: 'Kondisi sosial, politik, dan ekonomi dalam satu masa pemerintahan' },
      ],
      correctKey: 'E',
      explanation:
        'Berpikir sinkronik menekankan kajian mendalam pada struktur sosial, politik, dan ekonomi dalam satu kurun waktu tertentu (masa pendudukan Jepang), bukan memanjang lintas zaman.',
    },
    {
      id: 'p1-q13',
      number: 13,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Zaman Praaksara',
      sourceTag: 'Bank Soal Praaksara #3',
      prompt:
        'Penentuan umur fosil yang ditemukan di Sangiran berdasarkan lapisan tanah tempat fosil tersebut ditemukan disebut metode...',
      options: [
        { key: 'A', text: 'Tipologi' },
        { key: 'B', text: 'Empirisme' },
        { key: 'C', text: 'Geologi' },
        { key: 'D', text: 'Stratigrafi' },
        { key: 'E', text: 'Kimiawi' },
      ],
      correctKey: 'D',
      explanation:
        'Stratigrafi adalah ilmu yang mempelajari lapisan-lapisan tanah/batuan untuk menentukan umur relatif fosil atau artefak berdasarkan kedalaman lapisannya.',
    },
    {
      id: 'p1-q14',
      number: 14,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Pembabakan Geologi',
      sourceTag: 'Bank Soal Praaksara #5',
      prompt:
        'Munculnya makhluk reptil raksasa seperti dinosaurus berlangsung pada zaman...',
      options: [
        { key: 'A', text: 'Mesolitikum' },
        { key: 'B', text: 'Paleozoikum' },
        { key: 'C', text: 'Mesozoikum' },
        { key: 'D', text: 'Neozoikum' },
        { key: 'E', text: 'Paleolitikum' },
      ],
      correctKey: 'C',
      explanation:
        'Pada zaman Mesozoikum (140 juta tahun SM / Zaman Sekunder / Jurassic), kehidupan ditandai dengan munculnya hewan reptil raksasa seperti dinosaurus.',
    },
    {
      id: 'p1-q15',
      number: 15,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Nenek Moyang Nusantara',
      sourceTag: 'SIMAK UI 2010 Kode 809 (Set 02)',
      prompt:
        'Bangsa Proto-Melayu memasuki wilayah Indonesia melalui dua jalur, yaitu jalur barat dari Semenanjung Melayu ke Sumatera dan jalur timur melalui Filipina ke Sulawesi.',
      sebabReason:
        'Kebudayaan Bangsa Proto-Melayu adalah kebudayaan Batu Muda (Neolithikum); benda hasil kebudayaan mereka masih terbuat dari batu dan telah dikerjakan dengan halus.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Bangsa Proto-Melayu masuk melalui jalur barat (kapak persegi) dan jalur timur (kapak lonjong) sambil membawa kebudayaan Neolithikum yang bercirikan alat batu halus.',
    },
    {
      id: 'p1-q16',
      number: 16,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Zaman Mesolithikum',
      sourceTag: 'SIMAK UI 2010 Kode 804 (Set 02)',
      prompt:
        'Daerah asal dan persebaran kebudayaan kapak pendek (hache courte) pada masa Mesolithikum di Asia Tenggara adalah...',
      options: [
        { key: 'A', text: 'Pegunungan Bacson dan Hoabinh' },
        { key: 'B', text: 'Dataran Rendah Dongson' },
        { key: 'C', text: 'Dataran Tinggi Sa-Huynh' },
        { key: 'D', text: 'Teluk Tonkin' },
        { key: 'E', text: 'Perairan Cina Selatan' },
      ],
      correctKey: 'A',
      explanation:
        'Kapak pendek dan pebble culture merupakan hasil kebudayaan zaman Mesolithikum yang berpusat dan tersebar dari pegunungan Bacson dan Hoabinh di Vietnam Utara.',
    },
    {
      id: 'p1-q17',
      number: 17,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Manusia Purba',
      sourceTag: 'SIMAK UI 2011 Kode 915 (Set 02)',
      prompt:
        'Pada zaman Mesolithikum yang berlangsung pada kala Holosen, perkembangan kebudayaannya berlangsung lebih cepat daripada zaman Paleolithikum. Hal ini disebabkan oleh...',
      options: [
        { key: 'A', text: 'Beragamnya alat yang terbuat dari batu yang telah halus sepenuhnya' },
        { key: 'B', text: 'Berkembangnya teknologi perundagian dalam pembuatan peralatan' },
        { key: 'C', text: 'Perkembangan teknologi logam yang dibawa bangsa Deutro Melayu' },
        { key: 'D', text: 'Pendukung kebudayaan ini sudah mengenal tulisan piktograf' },
        { key: 'E', text: 'Manusia pendukungnya adalah Homo Sapiens yang lebih cerdas dari pendahulunya' },
      ],
      correctKey: 'E',
      explanation:
        'Manusia pendukung masa Mesolithikum adalah Homo Sapiens yang memiliki kapasitas volume otak > 1.300 cc sehingga kemampuan berpikir dan mencipta alat berkembang jauh lebih pesat.',
    },
    {
      id: 'p1-q18',
      number: 18,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Zaman Perundagian',
      sourceTag: 'SIMAK UI 2009 Kode 917 (Set 02)',
      prompt:
        'Masyarakat Indonesia pada masa perundagian telah mengenal aturan pembagian kerja karena...',
      options: [
        { key: 'A', text: 'Mereka telah hidup menetap' },
        { key: 'B', text: 'Merupakan masyarakat dengan kehidupan food producing' },
        { key: 'C', text: 'Teknologi perundagian memerlukan tenaga yang memiliki keahlian khusus' },
        { key: 'D', text: 'Budaya undagi hanya diproduksi oleh golongan bangsawan' },
        { key: 'E', text: 'Hidup dalam kelompok-kelompok suku nomaden' },
      ],
      correctKey: 'C',
      explanation:
        'Pengolahan dan pengecoran logam (a cire perdue dan bivalve) menuntut keterampilan teknik khusus, sehingga muncul kelompok undagi (tukang ahli) dan pembagian tugas masyarakat yang dipimpin Primus Inter Pares.',
    },
    {
      id: 'p1-q19',
      number: 19,
      kind: 'pg',
      topicBadge: 'Kelas 10 • Zaman Megalithikum',
      sourceTag: 'Bank Soal Praaksara #164',
      prompt:
        'Dalam kepercayaan Animisme masyarakat pendukungnya percaya bahwa arwah nenek moyang bersemayam di puncak gunung. Masyarakat di dataran rendah membuat bangunan bertingkat menyerupai gunung sebagai tempat pemujaan, yaitu...',
      options: [
        { key: 'A', text: 'Dolmen' },
        { key: 'B', text: 'Menhir' },
        { key: 'C', text: 'Nekara' },
        { key: 'D', text: 'Sarkofagus' },
        { key: 'E', text: 'Punden berundak-undak' },
      ],
      correctKey: 'E',
      explanation:
        'Punden berundak adalah bangunan batu bertingkat pada zaman Megalithikum yang berfungsi sebagai tempat pemujaan roh nenek moyang dan menjadi prototipe arsitektur candi di Indonesia.',
    },
    {
      id: 'p1-q20',
      number: 20,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 10 • Kebudayaan Dongson',
      sourceTag: 'SIMAK UI 2014 Kode KS 2 (Set 02)',
      prompt:
        'Bukti adanya pengaruh kebudayaan Dongson di Indonesia adalah ditemukannya berbagai hasil kebudayaan batu halus (neolitikum), seperti manik-manik dan perhiasan kubur di Kepulauan Selayar dan Bali.',
      sebabReason:
        'Ciri khas alat kebudayaan Dongson adalah penyerpihan pada satu sisi atau dua sisi permukaan batu kali yang berukuran kecil dan berbentuk segitiga atau segi empat.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'E',
      explanation:
        'Keduanya salah. Kebudayaan Dongson (Vietnam) merupakan kebudayaan zaman Perundagian/Logam (bukan Neolitikum batu halus), dengan benda khas berbahan perunggu seperti nekara, moko, dan kapak corong, bukan penyerpihan batu kali (flakes/pebble Mesolitikum).',
    },
  ],
};
