import type { QuizPackage } from '../types';

export const packet3: QuizPackage = {
  id: 'paket-3',
  code: 'PAKET 03',
  title: 'Kolonialisme, Imperialisme & Perlawanan Rakyat',
  subtitle: 'Paket Tryout #3: Penjelajahan Samudera, VOC, Tanam Paksa & Perang Daerah',
  gradeTag: 'Kelas 11',
  eraKey: 'kolonial',
  durationMinutes: 30,
  difficulty: 'HOTS TKA',
  description:
    '20 soal tentang penjelajahan Eropa, kebijakan VOC, Daendels, Raffles, Tanam Paksa, Ekonomi Liberal, serta perlawanan Diponegoro, Pattimura, Aceh, hingga Bali.',
  questions: [
    {
      id: 'p3-q1',
      number: 1,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Kedatangan Bangsa Eropa',
      sourceTag: 'TKA Sejarah 2025 #3',
      prompt:
        'Pada bulan April 1595, Belanda memulai pelayaran menuju Nusantara di bawah pimpinan Cornelis de Houtman melalui rute Pantai Barat Afrika – Tanjung Harapan – Samudra Hindia – Selat Sunda – Banten dan tiba pada tahun 1596. Apa tujuan utama Bangsa Belanda datang ke Nusantara?',
      options: [
        { key: 'A', text: 'Membuktikan kegemilangan dunia Timur' },
        { key: 'B', text: 'Menunjukkan kehebatan Eropa di mata Asia' },
        { key: 'C', text: 'Menguasai bandar perdagangan di Malaka' },
        { key: 'D', text: 'Mencari sumber penghasil rempah-rempah' },
        { key: 'E', text: 'Melakukan eksplorasi ilmiah untuk kepentingan Belanda' },
      ],
      correctKey: 'D',
      explanation:
        'Setelah pelabuhan Lisabon ditutup oleh Raja Philip II (Spanyol-Portugal), Belanda dilarang membeli rempah-rempah di sana sehingga terpaksa berlayar mencari langsung daerah penghasil rempah-rempah di Nusantara.',
    },
    {
      id: 'p3-q2',
      number: 2,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Penjelajahan Spanyol',
      sourceTag: 'TKA Sejarah 2025 #15',
      prompt:
        'Bangsa Spanyol melakukan penjelajahan samudera dengan tokoh antara lain Christophorus Columbus, Francisco Pizarro, dan Ferdinand Magellan. Manakah jalur pelayaran Bangsa Spanyol sehingga sampai di Nusantara?',
      options: [
        { key: 'A', text: 'Eropa – Samudra Atlantik – Benua Amerika – Samudra Pasifik – Filipina – Malaka' },
        { key: 'B', text: 'Eropa – Samudra Atlantik – Benua Amerika – Samudra Pasifik – Filipina – Maluku' },
        { key: 'C', text: 'Eropa – Samudra Atlantik – Benua Amerika – Samudra Pasifik – Goa India – Malaka' },
        { key: 'D', text: 'Eropa – Pantai Barat Afrika – Tanjung Harapan – Pantai Timur Afrika – Kalikut India – Malaka' },
        { key: 'E', text: 'Eropa – Pantai Barat Afrika – Tanjung Harapan – Pantai Timur Afrika – Kalikut India – Maluku' },
      ],
      correctKey: 'B',
      explanation:
        'Berdasarkan Perjanjian Tordesillas, Spanyol berlayar ke arah barat melintasi Samudra Atlantik menuju Amerika, menyeberangi Samudra Pasifik (Magellan tiba di Filipina 1521), lalu dilanjutkan Sebastian del Cano hingga tiba di Maluku (Tidore).',
    },
    {
      id: 'p3-q3',
      number: 3,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Penjelajahan Belanda',
      sourceTag: 'SIMAK UI 2011 Kode 811 (Set 06)',
      prompt:
        'Pada akhir abad ke-16 Belanda memulai pelayaran ke Timur. Informasi tentang peta jalur pelayaran Portugis ke Hindia Timur dibuat oleh seorang Belanda bernama...',
      options: [
        { key: 'A', text: 'Willem Janszoon' },
        { key: 'B', text: 'Jacob van Heemskerk' },
        { key: 'C', text: 'Jacob van Neck' },
        { key: 'D', text: 'Jan Huygen van Linschoten' },
        { key: 'E', text: 'Olivier van Noort' },
      ],
      correctKey: 'D',
      explanation:
        'Jan Huygen van Linschoten menyusun buku panduan rute pelayaran Portugis (Itinerario) setelah bekerja di kapal Portugis, yang kemudian memandu ekspedisi Cornelis de Houtman.',
    },
    {
      id: 'p3-q4',
      number: 4,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Faktor Penjelajahan',
      sourceTag: 'SNMPTN 2011 Kode 993 (Set 05)',
      prompt:
        'Salah satu faktor pendorong kedatangan orang-orang Eropa ke Indonesia pada akhir abad ke-16 adalah kesulitan memperoleh rempah-rempah dengan harga murah di Eropa.',
      sebabReason:
        'Pada waktu itu, di Eropa berkembang paham merkantilis yang berusaha memupuk kekayaan sebanyak-banyaknya sebagai ukuran kesejahteraan dan kekuasaan negara.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'B',
      explanation:
        'Pernyataan benar (jatuhnya Konstantinopel membuat rempah-rempah langka & mahal di Eropa) dan alasan benar (merkantilisme berkembang di Eropa pra-abad ke-18), tetapi tidak berhubungan sebab-akibat langsung.',
    },
    {
      id: 'p3-q5',
      number: 5,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Pengaruh Portugis',
      sourceTag: 'SPMB 2006 Kode 631 (Set 05)',
      prompt:
        'Pengaruh yang paling besar dan langgeng dari kedatangan orang-orang Portugis di Nusantara pada abad ke-16 adalah...',
      items1234: [
        '1. Penyebaran agama Katolik di beberapa daerah Maluku',
        '2. Mental berdagang dan pelayaran yang kuat',
        '3. Kacaunya jaringan perdagangan laut karena ditaklukkannya Malaka',
        '4. Keahlian membuat perahu layar modern',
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
        'Kedatangan Portugis berdampak besar pada penyebaran agama Katolik di Maluku/NTT oleh Franciscus Xaverius (1) dan kacaunya jaringan dagang Nusantara setelah Malaka jatuh pada 1511 (3).',
    },
    {
      id: 'p3-q6',
      number: 6,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Kebijakan VOC',
      sourceTag: 'Bank Soal Kolonialisme #27',
      prompt:
        'Salah satu kebijakan VOC untuk menjaga harga rempah-rempah tetap stabil dengan cara menebang kelebihan jumlah tanaman rempah-rempah disebut...',
      options: [
        { key: 'A', text: 'Ekstirpasi' },
        { key: 'B', text: 'Verplichte Leverantie' },
        { key: 'C', text: 'Contingenten' },
        { key: 'D', text: 'Hongi Tochten' },
        { key: 'E', text: 'Preangerstelsel' },
      ],
      correctKey: 'A',
      explanation:
        'Ekstirpasi adalah hak VOC untuk memusnahkan atau menebang kelebihan tanaman rempah agar tidak terjadi overproduksi yang menjatuhkan harga di pasar Eropa.',
    },
    {
      id: 'p3-q7',
      number: 7,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Pemerintahan Daendels',
      sourceTag: 'Bank Soal Kolonialisme #40',
      prompt:
        'Perhatikan data kebijakan kolonial berikut: (1) Menetapkan sistem sewa tanah, (2) Melanjutkan penerapan ekstirpasi, (3) Menerapkan perdagangan bebas, (4) Membagi Pulau Jawa menjadi sembilan prefektur, (5) Membangun jalan raya Anyer–Panarukan, (6) Membangun pangkalan angkatan laut di Merak dan Ujung Kulon. Kebijakan Gubernur Jenderal H.W. Daendels ditunjukkan nomor...',
      options: [
        { key: 'A', text: '1, 2, dan 3' },
        { key: 'B', text: '4, 5, dan 6' },
        { key: 'C', text: '1, 3, dan 5' },
        { key: 'D', text: '2, 3, dan 4' },
        { key: 'E', text: '3, 4, dan 5' },
      ],
      correctKey: 'B',
      explanation:
        'Daendels membagi Jawa menjadi prefektur (4), membangun Jalan Raya Pos Anyer–Panarukan (5), serta membangun pangkalan laut di Merak dan Ujung Kulon (6) untuk mempertahankan Jawa dari serangan Inggris.',
    },
    {
      id: 'p3-q8',
      number: 8,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Pemerintahan Raffles',
      sourceTag: 'Bank Soal Kolonialisme #43',
      prompt:
        'Faktor penyebab kegagalan sistem sewa tanah (land rent) yang diterapkan Letnan Gubernur Thomas Stamford Raffles di Jawa antara lain...',
      options: [
        { key: 'A', text: 'Raffles menjunjung tinggi feodalisme rakyat Jawa' },
        { key: 'B', text: 'Rakyat belum terbiasa memakai uang sebagai alat pembayaran pajak' },
        { key: 'C', text: 'Pemerintahan Raffles terlalu singkat karena Perjanjian Tuntang' },
        { key: 'D', text: 'Rakyat hanya mau menanam kopi untuk pasar Eropa' },
        { key: 'E', text: 'Raffles mewajibkan penyerahan hasil bumi tanpa pembayaran' },
      ],
      correctKey: 'B',
      explanation:
        'Sistem landrente menuntut pembayaran pajak dalam bentuk uang tunai, sementara masyarakat pedesaan Jawa kala itu belum terbiasa dengan sistem ekonomi uang dan masih terikat hubungan feodal.',
    },
    {
      id: 'p3-q9',
      number: 9,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Politik Etis & Kolonial',
      sourceTag: 'TKA Sejarah 2025 #17',
      prompt:
        'Pada akhir abad ke-19 di perkebunan kolonial Sumatera Timur, diberlakukan sanksi hukuman fisik keras bernama poenale sanctie bagi pekerja perkebunan (kuli kontrak) yang dianggap melanggar peraturan atau melarikan diri. Pengaruh praktik poenale sanctie terhadap kehidupan pekerja pada masa kolonial adalah...',
      options: [
        { key: 'A', text: 'Membuat para pekerja mendapatkan jaminan upah minimum' },
        { key: 'B', text: 'Menurunkan produktivitas perkebunan karena kuli dibebaskan' },
        { key: 'C', text: 'Menciptakan kesetaraan hukum antara kuli dan pegawai Eropa' },
        { key: 'D', text: 'Menjadikan pekerja bebas memilih kontrak baru di luar negeri' },
        { key: 'E', text: 'Menjadi bentuk penindasan yang menimbulkan ketakutan dan eksploitasi di kalangan pekerja perkebunan' },
      ],
      correctKey: 'E',
      explanation:
        'Poenale Sanctie dalam Koeli Ordonantie memberi wewenang kepada pemilik perkebunan menghukum kuli secara sewenang-wenang apabila melanggar kontrak atau melarikan diri, sehingga menimbulkan ketakutan dan penindasan.',
    },
    {
      id: 'p3-q10',
      number: 10,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Sistem Tanam Paksa',
      sourceTag: 'Bank Soal Kolonialisme #223',
      prompt:
        'Seorang tokoh Belanda yang menulis buku Max Havelaar dengan mengisahkan penderitaan Saijah dan Adinda di Lebak akibat sistem Tanam Paksa adalah...',
      options: [
        { key: 'A', text: 'E.F.E. Douwes Dekker' },
        { key: 'B', text: 'Eduard Douwes Dekker (Multatuli)' },
        { key: 'C', text: 'C.Th. van Deventer' },
        { key: 'D', text: 'Baron van Hoevell' },
        { key: 'E', text: 'Snouck Hurgronje' },
      ],
      correctKey: 'B',
      explanation:
        'Eduard Douwes Dekker menggunakan nama pena Multatuli saat menulis Max Havelaar (1860) yang membongkar penyimpangan Tanam Paksa di Lebak, Banten. (E.F.E. Douwes Dekker adalah cucu keponakannya yang mendirikan Indische Partij).',
    },
    {
      id: 'p3-q11',
      number: 11,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Pembukaan Terusan Suez',
      sourceTag: 'Bank Soal Kolonialisme #86',
      prompt:
        'Pada tahun 1869 Terusan Suez dibuka oleh Ferdinand de Lesseps dan mampu memangkas jarak pelayaran Eropa–Asia hingga 7.000 km. Pembukaan Terusan Suez menjadi pelancar kebijakan Pintu Terbuka (Ekonomi Liberal 1870) di Hindia Belanda karena...',
      options: [
        { key: 'A', text: 'Memberi kemudahan transportasi dan akses cepat bagi para pemodal Eropa untuk berinvestasi di Hindia Belanda' },
        { key: 'B', text: 'Menghentikan seluruh perdagangan rempah-rempah di Samudra Hindia' },
        { key: 'C', text: 'Mengharuskan kapal Belanda berlayar memutar lewat Tanjung Harapan' },
        { key: 'D', text: 'Menutup pelabuhan Nusantara bagi perusahaan swasta asing' },
        { key: 'E', text: 'Menghapuskan Undang-Undang Agraria 1870 secara otomatis' },
      ],
      correctKey: 'A',
      explanation:
        'Terusan Suez mempercepat lalu lintas kapal barang dan mobilitas investor Eropa ke Asia/Hindia Belanda, sehingga mendukung pelaksanaan sistem Ekonomi Liberal (open door policy).',
    },
    {
      id: 'p3-q12',
      number: 12,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Politik Pintu Terbuka',
      sourceTag: 'KENAL TKA Paket 1 #10',
      prompt:
        'Motivasi kedatangan bangsa Eropa ke Nusantara didorong semangat 3G, awalnya untuk mencari rempah-rempah lalu berkembang menjadi penguasaan wilayah, ekonomi, militer, dan politik. Kronologi ini menunjukkan bahwa...',
      options: [
        { key: 'A', text: 'Misi keagamaan merupakan satu-satunya faktor terbentuknya hubungan dagang' },
        { key: 'B', text: 'Perubahan hubungan Eropa dan Nusantara berlangsung bertahap, dari niat dagang menjadi kekuasaan kolonial' },
        { key: 'C', text: 'Penguasaan wilayah Nusantara terjadi serentak tanpa perubahan waktu' },
        { key: 'D', text: 'Kedatangan bangsa Eropa tidak memengaruhi tatanan politik Nusantara' },
        { key: 'E', text: 'VOC tidak memiliki kepentingan politik di Nusantara' },
      ],
      correctKey: 'B',
      explanation:
        'Hubungan Eropa–Nusantara bertransformasi secara bertahap: berawal dari hubungan dagang mencari rempah, lalu berkembang menjadi monopoli VOC, hingga penjajahan teritorial oleh pemerintah kolonial.',
    },
    {
      id: 'p3-q13',
      number: 13,
      kind: 'mcma',
      topicBadge: 'Kelas 11 • Politik Devide et Impera',
      sourceTag: 'KENAL TKA Paket 1 #11',
      prompt:
        'Politik devide et impera menjadi senjata utama Belanda menghadapi perlawanan rakyat Indonesia dengan mengadu domba elite lokal dan memanfaatkan konflik internal. Pernyataan berikut mencerminkan keberhasilan politik devide et impera Belanda yaitu... (Jawaban benar lebih dari satu.)',
      options: [
        { key: 'A', text: 'Perlawanan Pattimura di Maluku gagal karena adanya pengkhianatan dan penangkapan oleh sekutu lokal Belanda' },
        { key: 'B', text: 'Kekalahan Kesultanan Gowa dengan memanfaatkan perseteruan antara Sultan Hasanuddin dengan Arung Palaka (Bone)' },
        { key: 'C', text: 'Perpecahan antara Sultan Ageng Tirtayasa dan anaknya Sultan Haji dimanfaatkan Belanda untuk menguasai Banten' },
        { key: 'D', text: 'Pecahnya solidaritas pemimpin Ternate menyebabkan gagalnya perlawanan Sultan Baabullah' },
        { key: 'E', text: 'Lepasnya daerah pesisir Mataram akibat provokasi VOC sehingga Sultan Agung gagal menyerang Batavia' },
      ],
      correctKeys: ['B', 'C'],
      explanation:
        'Contoh paling jelas keberhasilan politik devide et impera VOC adalah memanfaatkan konflik Sultan Hasanuddin vs Arung Palaka di Makassar (B) serta konflik Sultan Ageng Tirtayasa vs putranya Sultan Haji di Banten (C). Sultan Baabullah justru berhasil mengusir Portugis dari Ternate.',
    },
    {
      id: 'p3-q14',
      number: 14,
      kind: 'kategori',
      topicBadge: 'Kelas 11 • Perang Diponegoro',
      sourceTag: 'KENAL TKA Paket 1 #12',
      prompt:
        'Perlawanan Pangeran Diponegoro (1825–1830) dipicu akumulasi ketidakpuasan terhadap kebijakan Belanda. Tentukan Benar atau Salah untuk setiap pernyataan terkait kebijakan Belanda pendorong Perang Diponegoro!',
      categoryLabels: ['Benar', 'Salah'],
      categoryRows: [
        {
          statement: 'Pembangunan jalan lintas yang memotong tanah makam leluhur Pangeran Diponegoro di Tegalrejo.',
          correctOption: 'Benar',
        },
        {
          statement: 'Pemaksaan sistem Tanam Paksa (Cultuur Stelsel) atas rakyat Mataram sebelum 1825.',
          correctOption: 'Salah',
        },
        {
          statement: 'Intervensi Belanda dalam suksesi kepemimpinan dan urusan internal Keraton Yogyakarta.',
          correctOption: 'Benar',
        },
      ],
      explanation:
        'Pernyataan 1 Benar (sebab khusus pemasangan patok jalan melewati makam leluhur Diponegoro). Pernyataan 2 Salah karena Tanam Paksa baru diterapkan tahun 1830 SETELAH Perang Diponegoro berakhir. Pernyataan 3 Benar (campur tangan Belanda di Keraton Yogyakarta termasuk pengurangan hak bangsawan).',
    },
    {
      id: 'p3-q15',
      number: 15,
      kind: 'kategori',
      topicBadge: 'Kelas 11 • Perlawanan Maluku vs Portugis',
      sourceTag: 'TKA Sejarah 2025 #21',
      prompt:
        'Persaingan Portugis dan Spanyol di Maluku diakhiri Perjanjian Saragosa (1529), membuat Portugis semakin berkuasa memonopoli perdagangan di Maluku. Pilihlah Benar atau Salah mengenai strategi perlawanan rakyat Maluku menghadapi Portugis!',
      categoryLabels: ['Benar', 'Salah'],
      categoryRows: [
        {
          statement: 'Menyeimbangkan pengaruh asing melalui kerja sama dengan penguasa wilayah Papua, Jawa, dan Sumatra.',
          correctOption: 'Benar',
        },
        {
          statement: 'Melakukan perlawanan terbuka melalui serangan militer baik darat maupun laut pada Portugis.',
          correctOption: 'Benar',
        },
        {
          statement: 'Melakukan hubungan diplomasi dengan menyetujui perjanjian monopoli mutlak bersama Portugis.',
          correctOption: 'Salah',
        },
      ],
      explanation:
        'Rakyat Maluku di bawah Sultan Hairun dan Sultan Baabullah menolak monopoli mutlak Portugis (pernyataan 3 Salah) dan melawan dengan menggalang dukungan regional serta melancarkan pengepungan/serangan militer darat dan laut (pernyataan 1 dan 2 Benar).',
    },
    {
      id: 'p3-q16',
      number: 16,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Perlawanan Rakyat Aceh',
      sourceTag: 'UM UGM 2005 Kode 831 (Set 07)',
      prompt:
        'Meskipun Kerajaan Aceh menyerah pada Belanda pada tahun 1903, namun rakyat Aceh tidak pernah menyerah pada Belanda dan terus mengobarkan perang.',
      sebabReason:
        'Sesudah tahun 1903, perlawanan rakyat Aceh masih terus berlangsung yang dipimpin oleh para ulama.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'A',
      explanation:
        'Meskipun Sultan Aceh secara resmi menandatangani Plakat Pendek (1903/1904), perlawanan rakyat Aceh tetap berlanjut sebagai perang sabil yang dipimpin para ulama (teungku) seperti Teungku Cik Di Tiro hingga pejuang seperti Cut Nyak Dien dan Cut Meutia.',
    },
    {
      id: 'p3-q17',
      number: 17,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Perlawanan Aceh',
      sourceTag: 'Bank Soal Kolonialisme #81',
      prompt:
        'Karena upaya mematahkan perlawanan rakyat Aceh selalu gagal, pemerintah kolonial Belanda akhirnya menggunakan strategi dengan cara...',
      options: [
        { key: 'A', text: 'Memerintahkan Snouck Hurgronje untuk meneliti struktur sosial masyarakat Aceh' },
        { key: 'B', text: 'Menjalin kerja sama militer dengan Inggris untuk menyerang Kutaraja' },
        { key: 'C', text: 'Mengajak seluruh ulama Aceh membagi wilayah Sumatera bagian utara' },
        { key: 'D', text: 'Menyerahkan monopoli perdagangan lada kepada Sultan Aceh' },
        { key: 'E', text: 'Mengembalikan kedaulatan penuh Kesultanan Aceh' },
      ],
      correctKey: 'A',
      explanation:
        'Belanda mengutus Dr. Christian Snouck Hurgronje yang menyamar dan meneliti masyarakat Aceh (tertuang dalam De Atjehers), lalu menyarankan memecah kaum bangsawan (uleebalang) dengan kaum ulama dan membentuk pasukan Marsose.',
    },
    {
      id: 'p3-q18',
      number: 18,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Perang Bali',
      sourceTag: 'Bank Soal Kolonialisme #82',
      prompt:
        'Pemicu terjadinya Perang Bali (Perang Puputan Jagaraga) antara kerajaan-kerajaan Bali melawan Belanda adalah penolakan Belanda terhadap Hak Tawan Karang, yaitu...',
      options: [
        { key: 'A', text: 'Hak mendapat upeti dari setiap pedagang asing yang berlabuh' },
        { key: 'B', text: 'Hak untuk mengambil hasil kekayaan terumbu karang laut' },
        { key: 'C', text: 'Hak menyita barang rampasan perang di wilayah daratan' },
        { key: 'D', text: 'Hak untuk menolak seluruh kapal asing berlabuh di Bali' },
        { key: 'E', text: 'Hak menyita kapal beserta seluruh muatannya yang terdampar di pantai Bali' },
      ],
      correctKey: 'E',
      explanation:
        'Hak Tawan Karang adalah hukum adat kerajaan-kerajaan di Bali untuk menawan dan menyita kapal beserta muatannya yang terdampar di perairan Bali.',
    },
    {
      id: 'p3-q19',
      number: 19,
      kind: 'pg',
      topicBadge: 'Kelas 11 • Perang Padri',
      sourceTag: 'Bank Soal Kolonialisme #93',
      prompt:
        'Perang Padri (1803–1837) awalnya merupakan konflik internal antara Kaum Padri dan Kaum Adat di Sumatera Barat. Pada tahun 1821 Belanda bersedia membantu Kaum Adat karena...',
      options: [
        { key: 'A', text: 'Belanda menghormati tradisi adat Minangkabau sebagai budaya luhur' },
        { key: 'B', text: 'Belanda ingin menguasai Minangkabau yang kaya kopi serta pintu masuk perdagangan lada' },
        { key: 'C', text: 'Belanda ingin menyebarkan ajaran reformasi agama di Sumatera' },
        { key: 'D', text: 'Kaum Adat menjanjikan seluruh pasukan Minangkabau dikirim ke Jawa' },
        { key: 'E', text: 'Belanda diwajibkan oleh Traktat Sumatera untuk melindungi Pagaruyung' },
      ],
      correctKey: 'B',
      explanation:
        'Intervensi Belanda dalam Perang Padri bermotif ekonomi-politik: menguasai wilayah Minangkabau yang kaya komoditas kopi dan memperluas kendali kolonial di Sumatera.',
    },
    {
      id: 'p3-q20',
      number: 20,
      kind: 'sebab-akibat',
      topicBadge: 'Kelas 11 • Perlawanan Maluku',
      sourceTag: 'SBMPTN 2013 Kode 247 (Set 07)',
      prompt:
        'Masyarakat Maluku pada abad XVI memberikan perlawanan secara terus-menerus saat bangsa Spanyol dan Portugis berusaha menjajah mereka.',
      sebabReason:
        'Bangsa Spanyol dan Portugis selalu bekerja sama untuk mengalahkan kerajaan-kerajaan yang ada di Nusantara.',
      options: [
        { key: 'A', text: 'Pernyataan benar, alasan benar, dan keduanya menunjukkan hubungan sebab akibat' },
        { key: 'B', text: 'Pernyataan benar, alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab akibat' },
        { key: 'C', text: 'Pernyataan benar dan alasan salah' },
        { key: 'D', text: 'Pernyataan salah dan alasan benar' },
        { key: 'E', text: 'Pernyataan salah dan alasan salah' },
      ],
      correctKey: 'C',
      explanation:
        'Pernyataan benar (Ternate dan Tidore gigih menentang intervensi asing), tetapi alasan salah karena Spanyol (bersekutu dengan Tidore/Uli Siwa) dan Portugis (bersekutu dengan Ternate/Uli Lima) justru saling bersaing hingga didamaikan Paus lewat Perjanjian Saragosa 1529.',
    },
  ],
};
