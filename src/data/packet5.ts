import type { QuizPackage } from '../types';

export const packet5: QuizPackage = {
  id: 'paket-5',
  code: 'PAKET 05',
  title: 'Revolusi, Demokrasi Liberal–Orde Baru & Reformasi',
  subtitle: 'Paket Tryout #5: Diplomasi Kemerdekaan, Ekonomi 1945–1959, Orba & Reformasi',
  gradeTag: 'Kelas 12',
  eraKey: 'kontemporer',
  durationMinutes: 30,
  difficulty: 'HOTS TKA',
  description:
    '20 soal mengenai perjuangan mempertahankan kemerdekaan, ekonomi pasca-1945, ancaman disintegrasi, Demokrasi Liberal–Terpimpin, Orde Baru, hingga Reformasi.',
  questions: [
    {
      id: 'p5-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Agresi Militer Belanda II',
      sourceTag: 'TKA Sejarah 2025 #27',
      prompt:
        'Agresi Militer Belanda II dimulai pada Desember 1948 ketika Belanda menyerbu Yogyakarta dan menawan Presiden serta Wakil Presiden. Syafruddin Prawiranegara membentuk PDRI di Sumatra Barat, Panglima Soedirman memimpin gerilya, sementara diplomasi di forum internasional tetap berjalan. Apa bentuk respons strategis bangsa Indonesia setelah Agresi Militer Belanda II?',
      options: [
        { key: 'A', text: 'Mendirikan pemerintahan federal di luar Jawa untuk mendapatkan pengakuan Belanda' },
        { key: 'B', text: 'Menawarkan pembentukan negara bersama di bawah pengawasan militer Belanda' },
        { key: 'C', text: 'Menyelamatkan struktur pemerintahan melalui PDRI, bergerilya, dan menekan Belanda lewat diplomasi' },
        { key: 'D', text: 'Menjalin aliansi pertahanan dengan negara-negara boneka bentukan Belanda' },
        { key: 'E', text: 'Mengalihkan pusat kekuasaan ke negara bagian BFO' },
      ],
      correctKey: 'C',
      explanation:
        'Respons strategis RI setelah AMB II adalah membuktikan eksistensi negara tetap ada melalui PDRI di Bukittinggi, perlawanan gerilya TNI (termasuk Serangan Umum 1 Maret 1949), dan tekanan diplomasi internasional melalui PBB/AS/India.',
    },
    {
      id: 'p5-q2',
      number: 2,
      kind: 'mcma',
      topicBadge: 'Kelas 12 • Mempertahankan Kemerdekaan',
      sourceTag: 'TKA Sejarah 2025 #23',
      prompt:
        'Setelah memproklamasikan kemerdekaan 17 Agustus 1945, Indonesia menghadapi ancaman dari Belanda yang ingin menguasai kembali Indonesia maupun gangguan dalam negeri. Perjuangan fisik apa saja yang dilakukan rakyat Indonesia untuk mempertahankan kemerdekaan menghadapi Belanda? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Pertempuran 10 November 1945 di Surabaya' },
        { key: 'B', text: 'Pertempuran 5 Hari di Semarang' },
        { key: 'C', text: 'Serangan Umum 1 Maret 1949 di Yogyakarta' },
        { key: 'D', text: 'Pemberontakan Andi Azis di Makassar' },
        { key: 'E', text: 'Pemberontakan Republik Maluku Selatan (RMS)' },
      ],
      correctKeys: ['A', 'C'],
      explanation:
        'Pertempuran 10 November 1945 (menghadapi Sekutu/Inggris yang diboncengi NICA) dan Serangan Umum 1 Maret 1949 (menghadapi pendudukan Belanda di Yogyakarta) adalah perjuangan fisik mempertahankan kemerdekaan dari Sekutu/Belanda. Pertempuran 5 Hari di Semarang melawan Jepang, sedangkan Andi Azis & RMS adalah pemberontakan separatis dalam negeri.',
    },
    {
      id: 'p5-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Komisi Tiga Negara',
      sourceTag: 'SPMB 2005 Kode 790 (Set 11)',
      prompt:
        'Dalam sengketa Indonesia–Belanda, Australia mewakili pihak Indonesia dalam Komisi Tiga Negara (KTN) karena...',
      options: [
        { key: 'A', text: 'Australia adalah negara tetangga terdekat di selatan' },
        { key: 'B', text: 'Australia mempunyai hubungan baik sebelum kemerdekaan RI' },
        { key: 'C', text: 'Pemerintah monarki Inggris memerintahkan Australia mendukung RI' },
        { key: 'D', text: 'Partai Buruh Australia yang berkuasa di parlemen mendukung perjuangan RI' },
        { key: 'E', text: 'Hubungan diplomatik dengan RI saat itu langsung menguntungkan ekspor Australia' },
      ],
      correctKey: 'D',
      explanation:
        'Australia dipilih oleh Indonesia menjadi anggota KTN karena Partai Buruh Australia serta serikat pekerja pelabuhan di Australia aktif mendukung kemerdekaan RI dan memboikot kapal-kapal Belanda.',
    },
    {
      id: 'p5-q4',
      number: 4,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Konferensi Meja Bundar',
      sourceTag: 'SBMPTN 2014 (Set 11)',
      prompt:
        'Konferensi Meja Bundar (KMB) yang dilaksanakan di Den Haag, Belanda pada tahun 1949 menghasilkan keputusan penting, antara lain...',
      items1234: [
        '1. Belanda harus menarik seluruh pasukan dari wilayah yang dikuasai Republik Indonesia',
        '2. Akan dibentuk pemerintahan Republik Indonesia Serikat (RIS)',
        '3. Belanda akan menyerahkan kedaulatan kepada pemerintah Republik Indonesia Serikat (RIS)',
        '4. Ibu kota Republik Indonesia Serikat dikembalikan ke Jakarta',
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
        'Keempat pernyataan merupakan bagian dari hasil dan implementasi KMB 1949: penarikan pasukan Belanda, pembentukan RIS, penyerahan kedaulatan kepada RIS pada akhir Desember 1949, serta pemindahan pusat pemerintahan ke Jakarta.',
    },
    {
      id: 'p5-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Ekonomi Awal Kemerdekaan',
      sourceTag: 'SIMAK UI 2013 Kode 638 (Set 12)',
      prompt:
        'Tujuan utama nasionalisasi De Javasche Bank menjadi Bank Pemerintah Republik Indonesia (Bank Indonesia) pada 15 Desember 1951 adalah...',
      options: [
        { key: 'A', text: 'Agar bisa langsung menghapus seluruh utang luar negeri KMB' },
        { key: 'B', text: 'Mampu membatasi seluruh kegiatan bank swasta asing' },
        { key: 'C', text: 'Menjadi bank sentral (bank sirkulasi) milik Republik Indonesia' },
        { key: 'D', text: 'Mampu mengawasi seluruh koperasi desa di Indonesia' },
        { key: 'E', text: 'Menggantikan fungsi Kementerian Keuangan secara penuh' },
      ],
      correctKey: 'C',
      explanation:
        'Pemerintah membutuhkan bank sentral/sirkulasi sendiri setelah usulan penggunaan BNI ditolak dalam KMB, sehingga De Javasche Bank dinasionalisasi menjadi Bank Indonesia berdasarkan UU No. 24 tahun 1951.',
    },
    {
      id: 'p5-q6',
      number: 6,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Gerakan Benteng',
      sourceTag: 'SNMPTN 2012 Kode 541 (Set 12)',
      prompt:
        'Penyebab kegagalan kebijakan ekonomi Gerakan Benteng yang dilaksanakan sejak Kabinet Natsir hingga Kabinet Ali Sastroamidjojo adalah...',
      items1234: [
        '1. blokade ekonomi Belanda yang masih berlangsung',
        '2. masa pemerintahan kabinet yang singkat',
        '3. terjadinya krisis moneter Asia',
        '4. munculnya pengusaha "Ali-Baba" dan penyalahgunaan lisensi',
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
        'Kegagalan Program Benteng disebabkan oleh pergantian kabinet yang terlalu singkat (2) serta penyalahgunaan kredit dan munculnya praktik pengusaha boneka "Ali-Baba" (4).',
    },
    {
      id: 'p5-q7',
      number: 7,
      kind: 'kategori',
      topicBadge: 'Kelas 12 • Ekonomi Demokrasi Liberal',
      sourceTag: 'TKA Sejarah 2025 #25',
      prompt:
        'Perhatikan tabel Kondisi Ekonomi Masa Demokrasi Liberal di bawah ini, lalu klik Sesuai atau Tidak Sesuai mengenai dampak negatif kebijakan pemerintah pada masa Demokrasi Parlementer!',
      stimulusTable: {
        title: 'Tabel: Kondisi Ekonomi Masa Demokrasi Liberal',
        headers: ['No', 'Nama Program', 'Kebijakan', 'Dampak'],
        rows: [
          ['1', 'Program Benteng', 'Memberikan lisensi impor untuk kaum pribumi', 'Pengusaha pribumi kurang memiliki jiwa wirausaha'],
          ['2', 'Rencana Sumitro', 'Melaksanakan industrialisasi dengan pembangunan industri dasar', 'Muncul perusahaan-perusahaan yang melayani kepentingan umum'],
          ['3', 'Biro Perancang Negara', 'Merancang RPLT (Rencana Program Lima Tahun)', 'Meningkatnya defisit anggaran pemerintah dari 20% (1950) menjadi 100% (1960)'],
        ],
      },
      categoryLabels: ['Sesuai', 'Tidak Sesuai'],
      categoryRows: [
        {
          statement: 'Kondisi perekonomian memburuk akibat defisit anggaran pemerintah yang terus meningkat.',
          correctOption: 'Sesuai',
        },
        {
          statement: 'Rencana Sumitro merupakan program yang berdampak negatif karena merugikan seluruh lapisan masyarakat.',
          correctOption: 'Tidak Sesuai',
        },
        {
          statement: 'Pemberian lisensi impor dari Program Gerakan Benteng tidak efektif membangkitkan jiwa wirausaha kaum pribumi.',
          correctOption: 'Sesuai',
        },
      ],
      explanation:
        'Berdasarkan tabel: defisit anggaran melonjak dari 20% ke 100% (Sesuai), Program Benteng gagal menumbuhkan jiwa wirausaha pribumi (Sesuai), sedangkan Rencana Sumitro justru berdampak positif memunculkan perusahaan pelayanan kepentingan umum sehingga pernyataan bahwa program tersebut berdampak negatif adalah Tidak Sesuai.',
    },
    {
      id: 'p5-q8',
      number: 8,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Ancaman Disintegrasi',
      sourceTag: 'UMB PTN 2010 Kode 471 (Set 13)',
      prompt:
        'Alasan utama Kahar Muzakar memimpin gerakan separatis DI/TII di Sulawesi Selatan adalah...',
      items1234: [
        '1. Tidak semua anak buah Kahar Muzakar (KGSS) masuk menjadi pasukan APRIS',
        '2. Kekecewaan Kahar Muzakar atas pembubaran Negara Indonesia Timur',
        '3. Keinginan Kahar Muzakar untuk menjadi pemimpin/gubernur di Sulawesi Selatan',
        '4. Konflik Kahar Muzakar dengan pejabat-pejabat kolonial Belanda',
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
        'Penolakan pemerintah terhadap tuntutan agar seluruh anggota KGSS (Komando Gerilya Sulawesi Selatan) diterima sebagai tentara APRIS serta ambisi politik Kahar Muzakar di Sulawesi Selatan menjadi pemicu pemberontakan DI/TII Sulawesi Selatan (1 dan 3 benar).',
    },
    {
      id: 'p5-q9',
      number: 9,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 12 • Gerakan 30 September 1965',
      sourceTag: 'UMB PTN 2013 Kode 192 (Set 13)',
      prompt:
        'Isu tentang "Dewan Jenderal" merebak setelah sebelumnya isu tentang "Dokumen Gilchrist" yang mengungkapkan keterlibatan Inggris dalam upaya penggulingan pemerintahan Presiden Soekarno.',
      sebabReason:
        'Inggris khawatir jika PKI berhasil menguasai Presiden Soekarno akan berdampak pada Pakta Pertahanan Asia Tenggara (SEATO).',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Isu Dokumen Gilchrist dan Dewan Jenderal digunakan untuk menuding adanya kerja sama perwira TNI-AD dengan Inggris/AS yang khawatir Indonesia terlalu condong ke blok kiri dan mengancam kepentingan SEATO di Asia Tenggara.',
    },
    {
      id: 'p5-q10',
      number: 10,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 12 • Demokrasi Liberal',
      sourceTag: 'SPMB 2003 Kode 130 (Set 14)',
      prompt:
        'Perdebatan yang berkepanjangan di Dewan Konstituante tahun 1959 dalam memutuskan masalah UUD telah mendorong pimpinan TNI AD mendesak Presiden Soekarno agar secepatnya menerbitkan Dekrit Presiden.',
      sebabReason:
        'Perbedaan pandangan antara kekuatan politik di Konstituante dinilai oleh pimpinan TNI AD dan sebagian pimpinan politik telah mengarah kepada perpecahan nasional.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Kegagalan Dewan Konstituante menyusun UUD baru serta perdebatan ideologis berkepanjangan dianggap mengancam persatuan bangsa sehingga TNI AD mendukung Presiden Soekarno mengeluarkan Dekrit Presiden 5 Juli 1959.',
    },
    {
      id: 'p5-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Kembali ke NKRI 1950',
      sourceTag: 'UM UGM 2003 Kode 421 (Set 14)',
      prompt:
        'Mosi Integral Natsir pada tahun 1950 yang mendapat dukungan Presiden Soekarno dan mayoritas parlemen berisikan...',
      options: [
        { key: 'A', text: 'Pengukuhan bentuk negara federal Republik Indonesia Serikat' },
        { key: 'B', text: 'Pengembalian ke dalam bentuk Negara Kesatuan Republik Indonesia (NKRI)' },
        { key: 'C', text: 'Pembentukan Dewan Konstituante untuk menyusun UUD baru' },
        { key: 'D', text: 'Perjuangan pembebasan Irian Barat secara militer' },
        { key: 'E', text: 'Pembentukan Kabinet Gotong Royong berkaki empat' },
      ],
      correctKey: 'B',
      explanation:
        'Mosi Integral Mohammad Natsir (3 April 1950) mengusulkan pembubaran negara-negara bagian RIS dan pengembalian Indonesia ke bentuk Negara Kesatuan Republik Indonesia (NKRI) pada 17 Agustus 1950.',
    },
    {
      id: 'p5-q12',
      number: 12,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Politik Mercusuar',
      sourceTag: 'TKA Sejarah 2025 #29',
      prompt:
        'Perhatikan kutipan berikut: "Pembangunan mercusuar dianggap sebagai cara menunjukkan keunggulan Indonesia di mata dunia, namun biaya besar yang dikeluarkan menyebabkan krisis ekonomi semakin parah." (Kahin, 2010). Berdasarkan kutipan tersebut, apa kelemahan utama kebijakan Politik Mercusuar oleh Presiden Soekarno?',
      options: [
        { key: 'A', text: 'Proyek besar gagal menarik dukungan negara-negara Blok Timur' },
        { key: 'B', text: 'Dana pembangunan dialihkan untuk subsidi pangan dan stabilisasi harga' },
        { key: 'C', text: 'Citra internasional Indonesia menguat, tetapi perekonomian rakyat dan kas negara memburuk' },
        { key: 'D', text: 'Proyek pembangunan skala nasional berhasil menurunkan laju inflasi secara cepat' },
        { key: 'E', text: 'Pemerintah berhasil mengintegrasikan petani dalam proyek mercusuar' },
      ],
      correctKey: 'C',
      explanation:
        'Proyek Mercusuar (seperti GBK Senayan, Monas, Ganefo) mengangkat citra Indonesia di kalangan NEFO, tetapi menyedot anggaran negara secara masif di tengah inflasi tinggi sehingga memperparah krisis ekonomi rakyat.',
    },
    {
      id: 'p5-q13',
      number: 13,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 12 • Pembebasan Irian Barat',
      sourceTag: 'UMB-PT 2012 Kode 490 (Set 15)',
      prompt:
        'Dalam rangka merebut kembali Irian Barat secara militer dari tangan kolonialis Belanda, pemerintah Indonesia meminta bantuan peralatan perang dari Uni Soviet.',
      sebabReason:
        'Partai Komunis Indonesia (PKI) berhasil meyakinkan Presiden Soekarno bahwa Amerika Serikat tidak mungkin mengkhianati sekutunya, Belanda.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Dalam situasi Perang Dingin, karena AS enggan memberi bantuan senjata untuk melawan Belanda (sekutunya di NATO), Indonesia membeli peralatan militer dari Uni Soviet untuk operasi Trikora.',
    },
    {
      id: 'p5-q14',
      number: 14,
      kind: 'kategori',
      topicBadge: 'Kelas 12 • Lahirnya Orde Baru',
      sourceTag: 'TKA Sejarah 2025 #5',
      prompt:
        'Tritura (Bubarkan PKI, Turunkan harga, Perombakan kabinet) merupakan respons mahasiswa pasca peristiwa G30S 1965. Tentukan Benar atau Salah untuk setiap pernyataan terkait titik awal lahirnya Orde Baru berikut!',
      categoryLabels: ['Benar', 'Salah'],
      categoryRows: [
        {
          statement: 'Dikeluarkannya Surat Perintah Sebelas Maret (Supersemar) oleh Presiden Soekarno pada 11 Maret 1966.',
          correctOption: 'Benar',
        },
        {
          statement: 'Letjen Soeharto membubarkan Partai Komunis Indonesia (PKI) dan ormas-ormasnya.',
          correctOption: 'Benar',
        },
        {
          statement: 'Penetapan Dewan Jenderal oleh Presiden Soekarno sebagai pengganti kabinet.',
          correctOption: 'Salah',
        },
      ],
      explanation:
        'Supersemar 11 Maret 1966 dikeluarkan oleh Presiden Soekarno kepada Letjen Soeharto (Benar), yang keesokan harinya digunakan Soeharto untuk membubarkan PKI (Benar). Sementara "Dewan Jenderal" adalah isu politik sebelum G30S, bukan lembaga yang ditetapkan Soekarno pasca-Tritura (Salah).',
    },
    {
      id: 'p5-q15',
      number: 15,
      kind: 'kategori',
      topicBadge: 'Kelas 12 • Supersemar & Orde Baru',
      sourceTag: 'TKA Sejarah 2025 #28',
      prompt:
        'Supersemar menjadi titik balik sejarah Indonesia karena memberi dasar legitimasi bagi Letjen Soeharto mengambil langkah strategis. Pilihlah Tepat atau Tidak Tepat untuk setiap fakta kelahiran Orde Baru berikut!',
      categoryLabels: ['Tepat', 'Tidak Tepat'],
      categoryRows: [
        {
          statement: 'Soeharto leluasa menahan 15 menteri yang dianggap terlibat dalam Gerakan 30 September 1965.',
          correctOption: 'Tepat',
        },
        {
          statement: 'Supersemar secara langsung memberikan mandat kepada Soeharto sebagai Presiden Republik Indonesia.',
          correctOption: 'Tidak Tepat',
        },
        {
          statement: 'Soeharto menjadi leluasa mengambil tindakan dalam melakukan pelarangan dan pembubaran terhadap PKI.',
          correctOption: 'Tepat',
        },
      ],
      explanation:
        'Tindakan awal pemegang mandat Supersemar adalah membubarkan PKI (Tepat) dan mengamankan 15 menteri yang diduga terlibat G30S (Tepat). Namun Supersemar adalah surat perintah memulihkan keamanan/ketertiban, bukan pengangkatan langsung sebagai Presiden (Soeharto baru menjadi Pejabat Presiden Maret 1967 dan Presiden penuh Maret 1968 lewat ketetapan MPRS) — sehingga pernyataan 2 Tidak Tepat.',
    },
    {
      id: 'p5-q16',
      number: 16,
      kind: 'mcma',
      topicBadge: 'Kelas 12 • Fusi Partai Orde Baru',
      sourceTag: 'TKA Sejarah 2025 #30',
      prompt:
        'Setelah Pemilu 1971, pemerintah Orde Baru menggulirkan penyederhanaan partai politik karena banyaknya partai dianggap menghambat pembangunan. Apa saja langkah pemerintah dalam mengatasi masalah kepartaian pada awal Orde Baru? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Menciptakan kekuatan politik baru melalui Sekretariat Bersama (Sekber) Golongan Karya' },
        { key: 'B', text: 'Empat partai berhaluan Islam (NU, Parmusi, PSII, Perti) bergabung dalam Partai Persatuan Pembangunan (PPP)' },
        { key: 'C', text: 'Lima partai nasionalis dan non-Islam (PNI, Partai Katolik, Parkindo, Murba, IPKI) bergabung dalam Partai Demokrasi Indonesia (PDI)' },
        { key: 'D', text: 'Mendorong dibentuknya sepuluh partai baru tiap provinsi' },
        { key: 'E', text: 'Menetapkan calon presiden langsung dipilih rakyat mulai Pemilu 1971' },
      ],
      correctKeys: ['A', 'B', 'C'],
      explanation:
        'Orde Baru mengkonsolidasikan kekuatan melalui Golkar (A) serta melakukan fusi partai tahun 1973 menjadi PPP bagi partai Islam (B) dan PDI bagi partai nasionalis/non-Islam (C).',
    },
    {
      id: 'p5-q17',
      number: 17,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Ekonomi Orde Baru',
      sourceTag: 'SIMAK UI 2013 Kode 635 (Set 16)',
      prompt:
        'Pada awal kekuasaannya, Presiden Soeharto mengambil beberapa kebijakan ekonomi yang berlawanan dengan kebijakan Presiden Soekarno, antara lain...',
      options: [
        { key: 'A', text: 'Melarang seluruh perdagangan dengan negara Eropa Barat' },
        { key: 'B', text: 'Membuka kembali hubungan dengan lembaga-lembaga keuangan internasional (IMF, IGGI)' },
        { key: 'C', text: 'Membekukan seluruh penanaman modal asing di Indonesia' },
        { key: 'D', text: 'Menolak bantuan kredit luar negeri untuk pembangunan' },
        { key: 'E', text: 'Menerapkan kembali sistem Ekonomi Terpimpin dan Politik Mercusuar' },
      ],
      correctKey: 'B',
      explanation:
        'Berbeda dengan Soekarno yang menjauh dari Barat, Presiden Soeharto segera membuka kembali kerja sama dengan lembaga keuangan internasional seperti IMF, Bank Dunia, dan IGGI serta menerbitkan UU PMA 1967.',
    },
    {
      id: 'p5-q18',
      number: 18,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Krisis Politik 1998',
      sourceTag: 'SIMAK UI 2012 Kode 824 (Set 17)',
      prompt:
        'Krisis politik 1998 adalah dampak negatif kebijakan pemerintahan Orde Baru yang mempertahankan status quo Presiden Soeharto. Salah satu sumber masalah politik langsung yang memicu aksi demonstrasi mahasiswa 1998 adalah...',
      options: [
        { key: 'A', text: 'Pemilihan ketua RT/RW yang dilakukan secara langsung' },
        { key: 'B', text: 'Pengangkatan kembali Presiden Soeharto oleh MPR hasil Pemilu 1997' },
        { key: 'C', text: 'Pemisahan Polri dari lingkungan ABRI' },
        { key: 'D', text: 'Penghapusan sistem fusi tiga partai politik' },
        { key: 'E', text: 'Pembentukan Komisi Pemberantasan Korupsi oleh MPR' },
      ],
      correctKey: 'B',
      explanation:
        'Di tengah krisis moneter dan tuntutan reformasi, Sidang Umum MPR Maret 1998 tetap mengangkat kembali Soeharto sebagai Presiden untuk ketujuh kalinya, memicu gelombang protes mahasiswa hingga pengunduran dirinya pada 21 Mei 1998.',
    },
    {
      id: 'p5-q19',
      number: 19,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Era Reformasi (Pemilu 2004)',
      sourceTag: 'SIMAK UI 2013 Kode 635 (Set 17)',
      prompt:
        'Sejak Pemilu 2004, MPR RI praktis tidak lagi mempunyai kekuatan politis untuk menentukan arah pembangunan negara secara sepihak karena...',
      options: [
        { key: 'A', text: 'Presiden bukan lagi mandataris yang dipilih oleh MPR' },
        { key: 'B', text: 'MPR dibubarkan dan diganti sepenuhnya oleh DPD' },
        { key: 'C', text: 'MPR tidak lagi memilih presiden, karena presiden dipilih langsung oleh rakyat' },
        { key: 'D', text: 'GBHN tetap menjadi ketetapan mutlak MPR setiap tahun' },
        { key: 'E', text: 'DPR tidak memiliki fungsi pengawasan terhadap presiden' },
      ],
      correctKey: 'C',
      explanation:
        'Amandemen UUD 1945 menetapkan bahwa mulai Pemilu 2004 Presiden dan Wakil Presiden dipilih langsung oleh rakyat (bukan oleh MPR), sehingga presiden bukan lagi mandataris MPR dan GBHN tidak lagi ditetapkan MPR.',
    },
    {
      id: 'p5-q20',
      number: 20,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Pemisahan Polri & ABRI',
      sourceTag: 'UMPTN 2001 Kode 460 (Set 17)',
      prompt:
        'Pada masa pemerintahan Presiden B.J. Habibie, dilakukan pembaruan bidang hankam dengan memisahkan POLRI dari lingkungan ABRI. Pertimbangan utama kebijakan tersebut adalah...',
      options: [
        { key: 'A', text: 'Menghapuskan peran pertahanan negara di perbatasan' },
        { key: 'B', text: 'Meningkatkan profesionalisme POLRI dalam melaksanakan tugas penegakan hukum dan keamanan dalam negeri' },
        { key: 'C', text: 'Menjadikan POLRI bagian langsung dari partai politik pemenang pemilu' },
        { key: 'D', text: 'Mengurangi jumlah personel keamanan di seluruh provinsi' },
        { key: 'E', text: 'Mengembalikan sistem Dwi Fungsi ABRI dalam parlemen' },
      ],
      correctKey: 'B',
      explanation:
        'Pemisahan Polri dan TNI (ABRI) pada masa Reformasi bertujuan mengembalikan fungsi TNI pada pertahanan dan meningkatkan profesionalisme Polri sebagai penegak hukum dan pengayom masyarakat.',
    },
  ],
};
