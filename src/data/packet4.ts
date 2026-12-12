import type { QuizPackage } from '../types';

export const packet4: QuizPackage = {
  id: 'paket-4',
  code: 'PAKET 04',
  title: 'Pergerakan Nasional, Jepang & Proklamasi',
  subtitle: 'Paket Tryout #4: Budi Utomo, Indische Partij, Jepang & Proklamasi 1945',
  gradeTag: 'Kelas 11–12',
  eraKey: 'pergerakan',
  durationMinutes: 30,
  difficulty: 'HOTS TKA',
  description:
    '20 soal tentang Politik Etis, strategi organisasi pergerakan nasional, masa pendudukan Jepang, hingga detik-detik Proklamasi Kemerdekaan Indonesia 1945.',
  questions: [
    {
      id: 'p4-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Politik Etis',
      sourceTag: 'KENAL TKA Paket 1 #13',
      prompt:
        'Politik Etis yang mulai diterapkan pemerintah Belanda pada awal abad ke-20 membuka akses pendidikan Barat kepada sebagian kecil masyarakat bumiputra. Dampak penerapan Politik Etis terhadap tumbuhnya gerakan kebangsaan tercermin dalam...',
      options: [
        { key: 'A', text: 'Peningkatan jumlah petani yang mengikuti pelatihan militer di sekolah bumiputra' },
        { key: 'B', text: 'Kemunculan kelompok bangsawan yang memonopoli perdagangan di pesisir' },
        { key: 'C', text: 'Terbentuknya organisasi modern seperti Budi Utomo yang digerakkan oleh kaum terpelajar' },
        { key: 'D', text: 'Berkembangnya sistem tanam paksa di kalangan priyayi dan santri' },
        { key: 'E', text: 'Berkurangnya pengaruh pendidikan pesantren di pedalaman Jawa' },
      ],
      correctKey: 'C',
      explanation:
        'Program Edukasi dalam Politik Etis melahirkan golongan terpelajar (seperti mahasiswa STOVIA) yang memelopori lahirnya organisasi modern pertama, Budi Utomo, pada 20 Mei 1908.',
    },
    {
      id: 'p4-q2',
      number: 2,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Strategi Pergerakan',
      sourceTag: 'KENAL TKA Paket 1 #14',
      prompt:
        'Perbedaan strategi perjuangan antara Budi Utomo dan Partai Nasional Indonesia (PNI) pada masa Pergerakan Nasional dapat dilihat dalam...',
      options: [
        { key: 'A', text: 'Budi Utomo mengandalkan kekuatan massa, sedangkan PNI fokus pada jalur pendidikan' },
        { key: 'B', text: 'Budi Utomo memilih jalur diplomasi bersenjata, sedangkan PNI menggunakan militer' },
        { key: 'C', text: 'PNI bersifat kooperatif terhadap Belanda, sementara Budi Utomo bersikap non-kooperatif' },
        { key: 'D', text: 'PNI menempuh jalur politik non-kooperatif yang radikal, sedangkan Budi Utomo mengutamakan penguatan budaya dan pendidikan secara kooperatif' },
        { key: 'E', text: 'Budi Utomo menolak bentuk organisasi modern, sedangkan PNI berbentuk kerajaan' },
      ],
      correctKey: 'D',
      explanation:
        'Budi Utomo menempuh jalur kooperatif dengan fokus memajukan pendidikan dan budaya Jawa-Madura, sedangkan PNI (1927) bersifat non-kooperatif dan menuntut kemerdekaan penuh dengan kekuatan sendiri.',
    },
    {
      id: 'p4-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Indische Partij',
      sourceTag: 'KENAL TKA Paket 1 #15',
      prompt:
        'Tiga Serangkai (Douwes Dekker, Suwardi Suryaningrat, dan dr. Tjipto Mangunkusumo) adalah pendiri Indische Partij tahun 1912 yang bersifat nonkooperatif dan menentang diskriminasi kolonial. Relevansi nilai dan semangat para tokoh tersebut terhadap tantangan kehidupan berbangsa saat ini tercermin dalam...',
      options: [
        { key: 'A', text: 'Semangat mempertahankan budaya lokal melalui gerakan isolasi nasional' },
        { key: 'B', text: 'Penolakan terhadap sistem demokrasi dan kembali ke sistem kerajaan' },
        { key: 'C', text: 'Keberanian menyuarakan keadilan, kesetaraan, dan persatuan dalam menghadapi ketimpangan dan intoleransi' },
        { key: 'D', text: 'Ajakan untuk menghapus batas wilayah negara demi solidaritas global' },
        { key: 'E', text: 'Perlunya menolak keberadaan partai politik sebagai warisan kolonial' },
      ],
      correctKey: 'C',
      explanation:
        'Indische Partij memperjuangkan kesetaraan hak semua warga tanpa diskriminasi ras dan menyuarakan keadilan. Nilai ini relevan masa kini dalam menjaga persatuan dan melawan ketimpangan maupun intoleransi.',
    },
    {
      id: 'p4-q4',
      number: 4,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Budi Utomo',
      sourceTag: 'SIMAK UI 2012 Kode 821 (Set 08)',
      prompt:
        'Sebab utama keluarnya Dr. Soetomo dari Budi Utomo dan mendirikan Indonesische Studie Club adalah...',
      options: [
        { key: 'A', text: 'Asas kebangsaan Jawa tidak sesuai lagi dengan perkembangan rasa kebangsaan yang ada di masyarakat' },
        { key: 'B', text: 'Budi Utomo menolak keikutsertaan golongan priyayi dalam kepengurusan' },
        { key: 'C', text: 'Budi Utomo terlalu radikal dalam menentang pemerintah Hindia Belanda' },
        { key: 'D', text: 'Budi Utomo langsung berubah haluan menjadi partai politik komunis' },
        { key: 'E', text: 'Dr. Soetomo dilarang menulis di surat kabar Darmo Kondo' },
      ],
      correctKey: 'A',
      explanation:
        'Dr. Soetomo kecewa karena Budi Utomo mempertahankan keeksklusifan priyayi Jawa-Madura sehingga tidak sesuai lagi dengan perkembangan semangat kebangsaan Indonesia yang lebih luas.',
    },
    {
      id: 'p4-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Kebijakan Pendidikan Kolonial',
      sourceTag: 'SPMB 2003 Kode 331 (Set 08)',
      prompt:
        'Dalam rangka mengawasi dan membatasi perkembangan nasionalisme Indonesia melalui lembaga pendidikan formal, pemerintah Hindia-Belanda menerbitkan peraturan...',
      items1234: [
        '1. Exorbitante Rechten',
        '2. Wilde Scholen Ordonantie',
        '3. Goeroe Ordonantie',
        '4. Toezicht Ordonantie',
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
        'Keempat aturan tersebut digunakan Belanda untuk membatasi pergerakan dan sekolah partikelir: Exorbitante Rechten (hak mengasingkan), Wilde Scholen Ordonantie (UU sekolah liar), Goeroe Ordonantie (izin guru), dan Toezicht Ordonantie (pengawasan izin aktivitas sekolah).',
    },
    {
      id: 'p4-q6',
      number: 6,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Petisi Sutardjo',
      sourceTag: 'SPMB 2005 Kode 390 (Set 08)',
      prompt:
        'Sebagian kaum pergerakan nasional menilai "Petisi Soetardjo" sebagai suatu langkah mundur dari perjuangan bangsa Indonesia.',
      sebabReason:
        'Perjuangan yang dicanangkan kaum pergerakan nasional adalah mencapai Indonesia merdeka tanpa ikatan apa pun dari pemerintah Belanda.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Petisi Soetardjo (1936) hanya meminta otonomi Indonesia dalam kerangka Kerajaan Belanda dalam 10 tahun. Bagi kaum nasionalis non-kooperatif yang menuntut kemerdekaan penuh tanpa ikatan kolonial, hal itu dinilai sebagai langkah mundur.',
    },
    {
      id: 'p4-q7',
      number: 7,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Sumpah Pemuda 1928',
      sourceTag: 'TKA Sejarah 2025 #12',
      prompt:
        'Sumpah Pemuda tanggal 28 Oktober 1928 merupakan hasil Kongres Pemuda II yang menyatukan pemuda dari berbagai suku dan bahasa sebagai satu identitas bangsa Indonesia. Bagaimana perbandingan persatuan dan nasionalisme di masyarakat sebelum dan sesudah Sumpah Pemuda?',
      options: [
        { key: 'A', text: 'Sebelum adanya Sumpah Pemuda, masyarakat berjuang untuk daerahnya masing-masing, sedangkan sesudahnya muncul perasaan sebagai sebuah bangsa yang satu' },
        { key: 'B', text: 'Sebelum adanya Sumpah Pemuda, masyarakat berjuang mendukung kolonialisme, sedangkan sesudahnya berjuang per kelompok' },
        { key: 'C', text: 'Sebelum adanya Sumpah Pemuda, masyarakat berjuang untuk daerahnya masing-masing, sedangkan sesudahnya tidak ada perubahan' },
        { key: 'D', text: 'Sebelum adanya Sumpah Pemuda, masyarakat telah berjuang sebagai satu bangsa, sedangkan sesudahnya tidak ada perbedaan signifikan' },
        { key: 'E', text: 'Sebelum adanya Sumpah Pemuda, perasaan satu bangsa sudah kuat, lalu melemah sesudahnya' },
      ],
      correctKey: 'A',
      explanation:
        'Sumpah Pemuda merupakan titik balik dari perjuangan bersifat kedaerahan (Jong Java, Jong Sumatranen Bond, dll.) menuju kesadaran nasional yang utuh sebagai satu tanah air, satu bangsa, dan satu bahasa Indonesia.',
    },
    {
      id: 'p4-q8',
      number: 8,
      kind: 'mcma',
      topicBadge: 'Kelas 11 • Relevansi Ki Hajar Dewantara',
      sourceTag: 'TKA Sejarah 2025 #4b',
      prompt:
        'Ki Hajar Dewantara mendirikan Taman Siswa sebagai bentuk perlawanan terhadap diskriminasi pendidikan kolonial dan aktif menyuarakan pentingnya pendidikan nasional melalui media. Manakah pernyataan yang mencerminkan ide Ki Hajar Dewantara dan masih relevan untuk masa kini? (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Pentingnya pendidikan sebagai alat membangun bangsa' },
        { key: 'B', text: 'Menggunakan segala cara kekerasan untuk mencapai tujuan yang diinginkan' },
        { key: 'C', text: 'Mempertahankan semua tradisi tanpa melakukan perubahan atau kritik' },
        { key: 'D', text: 'Mendorong penggunaan media/pers secara bijak untuk menyebarkan informasi yang benar dan mencerdaskan' },
        { key: 'E', text: 'Menjaga persatuan dan semangat nasionalisme di tengah keberagaman Indonesia' },
      ],
      correctKeys: ['A', 'D', 'E'],
      explanation:
        'Semangat Ki Hajar Dewantara berfokus pada pendidikan nasional yang memerdekakan (A), pemanfaatan pers/media untuk penyadaran publik (D), dan penguatan persatuan serta jati diri bangsa di tengah keberagaman (E).',
    },
    {
      id: 'p4-q9',
      number: 9,
      kind: 'mcma',
      topicBadge: 'Kelas 11 • Relevansi Moh. Hatta',
      sourceTag: 'TKA Sejarah 2025 #20',
      prompt:
        'Mohammad Hatta memperjuangkan kemerdekaan melalui diplomasi, pendidikan, dan menggagas koperasi sebagai pilar ekonomi kerakyatan. Jika Anda seorang pemuda yang ingin menghidupkan semangat Mohammad Hatta masa kini, tindakan tepat yang mencerminkan semangat tersebut adalah... (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Mendirikan koperasi digital untuk memberdayakan UMKM lokal' },
        { key: 'B', text: 'Aktif berdiplomasi dan berdialog dalam organisasi internasional pemuda' },
        { key: 'C', text: 'Menggalang dana investor asing untuk mendominasi dan mematikan pasar lokal' },
        { key: 'D', text: 'Menyebarkan nilai-nilai ekonomi kerakyatan dengan memahami literasi keuangan' },
        { key: 'E', text: 'Mendorong penguasaan pasar sepenuhnya oleh korporasi monopoli besar' },
      ],
      correctKeys: ['A', 'B', 'D'],
      explanation:
        'Semangat Bung Hatta tercermin melalui pemberdayaan koperasi dan UMKM (A), diplomasi cerdas di kancah internasional (B), serta edukasi ekonomi kerakyatan dan literasi keuangan (D).',
    },
    {
      id: 'p4-q10',
      number: 10,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Perlawanan terhadap Jepang',
      sourceTag: 'TKA Sejarah 2025 #4a',
      prompt:
        'Perlawanan Aceh yang dipimpin Teuku Abdul Jalil pada November 1942 di Cot Plieng merupakan salah satu perlawanan rakyat menghadapi pendudukan Jepang. Apakah yang menjadi alasan utama perlawanan Teuku Abdul Jalil terhadap Jepang di Aceh?',
      options: [
        { key: 'A', text: 'Didirikannya gunseikanbu sebagai pusat militer' },
        { key: 'B', text: 'Penerapan Seikerei (membungkuk ke arah timur matahari terbit)' },
        { key: 'C', text: 'Dibentuknya lembaga ekonomi Kumiyai di desa-desa' },
        { key: 'D', text: 'Penggunaan bahasa Indonesia di sekolah-sekolah' },
        { key: 'E', text: 'Pemberlakuan penanggalan tahun Masehi' },
      ],
      correctKey: 'B',
      explanation:
        'Kewajiban Seikerei (membungkuk ke arah matahari/Kaisar Jepang di Tokyo) dianggap oleh para ulama seperti Teuku Abdul Jalil di Aceh maupun K.H. Zaenal Mustofa di Singaparna bertentangan dengan akidah Islam (syirik).',
    },
    {
      id: 'p4-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Perlawanan Singaparna',
      sourceTag: 'TKA Sejarah 2025 #22',
      prompt:
        'Perlawanan yang dipimpin oleh K.H. Zaenal Mustofa meletus pada bulan Februari 1944 di Singaparna, Tasikmalaya, Jawa Barat. Apakah yang mendorong perlawanan K.H. Zaenal Mustofa kepada Jepang di Singaparna?',
      options: [
        { key: 'A', text: 'Perlakuan kejam militer Jepang, romusha, dan pemaksaan seikerei yang menyebabkan penderitaan rakyat' },
        { key: 'B', text: 'Kewajiban rakyat untuk menanam tanaman tebu untuk pabrik gula Belanda' },
        { key: 'C', text: 'Rakyat wajib membayar pajak tanah (landrente) kepada Inggris' },
        { key: 'D', text: 'Sistem sewa tanah (Agrarische Wet) yang menjerat petani' },
        { key: 'E', text: 'Kelaparan akibat adanya kebijakan Tanam Paksa (Cultuur Stelsel)' },
      ],
      correctKey: 'A',
      explanation:
        'K.H. Zaenal Mustofa menentang keras kesewenang-wenangan militer Jepang, eksploitasi romusha, perampasan hasil panen, serta kewajiban seikerei yang menyengsarakan rakyat.',
    },
    {
      id: 'p4-q12',
      number: 12,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Ekonomi Pendudukan Jepang',
      sourceTag: 'UM-UGM 2013 Kode 271 (Set 09)',
      prompt:
        'Tanaman yang wajib ditanam oleh masyarakat Indonesia terutama di Jawa pada masa pendudukan Jepang untuk menunjang logistik perang Pasifik adalah...',
      items1234: [
        '1. jarak',
        '2. tembakau',
        '3. kapas',
        '4. nila',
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
        'Jepang melarang tanaman perkebunan era Belanda (seperti tembakau, teh, kopi, nila) dan mewajibkan rakyat menanam padi, pohon jarak (untuk pelumas mesin pesawat/perang), dan kapas (untuk bahan sandang militer).',
    },
    {
      id: 'p4-q13',
      number: 13,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Organisasi Tonarigumi',
      sourceTag: 'UMB PTN 2010 Kode 131 (Set 09)',
      prompt:
        'Salah satu peninggalan pendudukan Jepang yang masih dilestarikan adalah Tonarigumi atau Rukun Tetangga (RT). Berikut ini tujuan pembentukan Tonarigumi oleh tentara Jepang, kecuali...',
      options: [
        { key: 'A', text: 'Mengorganisasi seluruh penduduk menjadi sel-sel pengawasan' },
        { key: 'B', text: 'Melakukan mobilisasi penduduk untuk kepentingan perang' },
        { key: 'C', text: 'Melakukan indoktrinasi kemerdekaan penuh bagi rakyat Indonesia' },
        { key: 'D', text: 'Melakukan pengawasan dan penangkapan terhadap penduduk yang dicurigai' },
        { key: 'E', text: 'Melakukan pelaporan kepada tentara Jepang mengenai kondisi pedesaan setiap minggu' },
      ],
      correctKey: 'C',
      explanation:
        'Tonarigumi dibentuk sebagai sistem pengawasan dan mobilisasi sosial hingga tingkat terbawah (pelaporan mingguan, pemantauan orang dicurigai, kerja bakti/romusha), bukan untuk mengindoktrinasi kemerdekaan penuh Indonesia.',
    },
    {
      id: 'p4-q14',
      number: 14,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Bahasa Indonesia Era Jepang',
      sourceTag: 'SPMB 2005 Kode 491 (Set 09)',
      prompt:
        'Pada zaman pendudukan Jepang, pengembangan bahasa Indonesia mendapat peluang semakin besar setelah Jepang melarang penggunaan bahasa Belanda.',
      sebabReason:
        'Bangsa Indonesia belum bisa berbahasa Jepang, sehingga bahasa Indonesia digunakan untuk bidang administrasi, pendidikan, komunikasi massa, dan kesusastraan.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Larangan bahasa Belanda guna menghapus pengaruh Barat sementara masyarakat belum menguasai bahasa Jepang membuat bahasa Indonesia dipakai secara resmi dalam administrasi, pendidikan, dan media massa.',
    },
    {
      id: 'p4-q15',
      number: 15,
      kind: 'kategori',
      topicBadge: 'Kelas 11 • Karakteristik Kebijakan Jepang',
      sourceTag: 'TKA Sejarah 2025 #24',
      prompt:
        'Jepang menjadi negara industri sejak Restorasi Meiji dan kebutuhan modal serta bahan baku memicu ekspansi ke Indonesia. Pilihlah Benar atau Salah pada pernyataan mengenai karakteristik kebijakan Jepang di Indonesia!',
      categoryLabels: ['Benar', 'Salah'],
      categoryRows: [
        {
          statement: 'Jepang mengutamakan kegiatan ekonomi rakyat untuk mendukung kepentingan militer dan Perang Pasifik.',
          correctOption: 'Benar',
        },
        {
          statement: 'Jepang membagi wilayah Indonesia menjadi tiga pemerintahan militer (Tentara ke-25, ke-16, dan Armada ke-2).',
          correctOption: 'Benar',
        },
        {
          statement: 'Jepang melarang total pembentukan organisasi semi militer bagi pemuda Indonesia.',
          correctOption: 'Salah',
        },
      ],
      explanation:
        'Jepang memang mengarahkan seluruh ekonomi untuk kepentingan perang (Benar) dan membagi Indonesia menjadi 3 wilayah komando militer: Sumatera, Jawa-Madura, dan Indonesia Timur (Benar). Namun Jepang justru aktif membentuk organisasi semi militer (Seinendan, Keibodan, Fujinkai, Hizbullah) untuk memobilisasi pemuda (Salah).',
    },
    {
      id: 'p4-q16',
      number: 16,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Kapitulasi Kalijati',
      sourceTag: '45 Contoh Soal TKA #37',
      prompt:
        'Penguasaan Jepang atas seluruh wilayah Indonesia pada 8 Maret 1942 ditandai dengan...',
      options: [
        { key: 'A', text: 'Keberhasilan Jepang mengusir Armada Sekutu dalam perang di Laut Jawa' },
        { key: 'B', text: 'Keberhasilan Jepang menghancurkan pangkalan militer Amerika di Hawaii' },
        { key: 'C', text: 'Menyerahnya Belanda di wilayah Aceh' },
        { key: 'D', text: 'Pernyataan Belanda bahwa Jakarta sebagai kota terbuka' },
        { key: 'E', text: 'Menyerahnya Belanda tanpa syarat kepada Jepang di Kalijati, Subang' },
      ],
      correctKey: 'E',
      explanation:
        'Pada 8 Maret 1942 di Kalijati (Subang), Letjen Ter Poorten mewakili Belanda menandatangani penyerahan tanpa syarat kepada Jenderal Hitoshi Imamura dari Jepang.',
    },
    {
      id: 'p4-q17',
      number: 17,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Peristiwa Proklamasi',
      sourceTag: '45 Contoh Soal TKA #22',
      prompt:
        'Kekalahan Jepang atas Sekutu sudah didengar para pemuda melalui radio ilegal sebelum Soekarno-Hatta kembali dari Dalat. Setibanya Soekarno-Hatta di Jakarta, tindakan pertama yang dilakukan para pemuda Indonesia adalah...',
      options: [
        { key: 'A', text: 'Menemui golongan tua untuk menanyakan kebenaran berita tersebut' },
        { key: 'B', text: 'Melakukan koordinasi membentuk Kabinet Parlementer' },
        { key: 'C', text: 'Mengadakan rapat di Gedung Pancasila bersama Jenderal Nishimura' },
        { key: 'D', text: 'Membentuk Panitia Persiapan Kemerdekaan Indonesia' },
        { key: 'E', text: 'Menemui dan mendesak Soekarno-Hatta agar segera menyelenggarakan proklamasi kemerdekaan' },
      ],
      correctKey: 'E',
      explanation:
        'Setelah rapat di Gedung Bakteriologi dipimpin Chaerul Saleh, utusan pemuda (Wikana, Sukarni, Darwis) langsung menemui Soekarno di Pegangsaan Timur No. 56 mendesak agar proklamasi kemerdekaan segera dilaksanakan tanpa campur tangan PPKI/Jepang.',
    },
    {
      id: 'p4-q18',
      number: 18,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 12 • Menjelang Proklamasi',
      sourceTag: 'SIMAK UI 2014 (Set 10)',
      prompt:
        'Pada malam tanggal 16 Agustus 1945, sepulang dari Rengasdengklok, rencananya akan diadakan rapat PPKI, tetapi tidak diperoleh izin dari pemerintah pendudukan Jepang di Jawa.',
      sebabReason:
        'Pasca kekalahan Jepang dari Sekutu dalam Perang Asia Timur Raya, Jepang telah menjadi alat Sekutu.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Ketika Soekarno-Hatta dan Laksamana Maeda menemui Mayor Jenderal Nishimura (Somubucho), Nishimura menolak memberi izin karena Jepang sudah menyerah kepada Sekutu dan diperintahkan menjaga status quo sampai pasukan Sekutu tiba.',
    },
    {
      id: 'p4-q19',
      number: 19,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Awal Kemerdekaan',
      sourceTag: 'SIMAK UI 2010 Kode 805 (Set 10)',
      prompt:
        'Pada pertengahan November 1945 Kabinet Presidensil pimpinan Soekarno diganti dengan Kabinet Parlementer di bawah pimpinan Sutan Sjahrir dengan alasan agar...',
      options: [
        { key: 'A', text: 'Presiden Soekarno berkonsentrasi dalam tugasnya sebagai Kepala Negara' },
        { key: 'B', text: 'Sutan Sjahrir dapat menempatkan kelompok militer dalam jajaran kabinet' },
        { key: 'C', text: 'Belanda segera mengakui kedaulatan penuh Republik Indonesia Serikat' },
        { key: 'D', text: 'Indonesia dapat menghapus peran Komite Nasional Indonesia Pusat' },
        { key: 'E', text: 'Golongan muda tidak lagi menuntut pembubaran TKR' },
      ],
      correctKey: 'A',
      explanation:
        'Melalui Maklumat Pemerintah 14 November 1945, sistem kabinet berubah menjadi parlementer dengan Sutan Sjahrir sebagai Perdana Menteri (kepala pemerintahan), sehingga Presiden Soekarno dapat berkonsentrasi menjalankan tugas sebagai Kepala Negara.',
    },
    {
      id: 'p4-q20',
      number: 20,
      kind: 'pg',
      topicBadge: 'Kelas 12 • Pengembangan Bahasa Nasional',
      sourceTag: 'SIMAK UI 2013 Kode 638 (Set 10)',
      prompt:
        'Pada tahun 1947 Menteri PP dan K, Mr. Suwandi, melakukan upaya pengembangan bahasa Indonesia dengan membentuk Komisi Bahasa. Tugas dari Komisi Bahasa tersebut adalah...',
      items1234: [
        '1. menetapkan ejaan bahasa Indonesia',
        '2. menetapkan istilah-istilah dalam bahasa Indonesia',
        '3. menyusun atau menyempurnakan kamus bahasa Indonesia untuk pelajaran di sekolah',
        '4. menetapkan bahasa Indonesia sebagai satu-satunya bahasa dagang internasional',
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
        'Komisi Bahasa yang dibentuk 16 Juni 1947 oleh Menteri Mr. Suwandi bertugas menetapkan Ejaan Republik (Ejaan Soewandi), membakukan istilah-istilah baru, dan menyusun kamus bahasa Indonesia untuk sekolah (1, 2, dan 3 benar).',
    },
  ],
};
