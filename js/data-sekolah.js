/**
 * ============================================================================
 * PUSAT DATA WEBSITE — SDIT ULUL ALBAB (JARINGAN JSIT)
 * ============================================================================
 *
 * Cara mengedit isi website:
 * 1. Cukup ubah teks, angka, nomor WhatsApp, atau nama file foto di file ini.
 * 2. Jangan hapus tanda kutip ("...") atau koma (,) di akhir baris.
 * 3. Setelah disimpan, muat ulang (refresh) halaman index.html, profil.html,
 *    atau ppdb.html di browser — perubahan langsung tampil di seluruh halaman.
 *
 * Panduan lengkap tersedia di file: PANDUAN-EDIT-DATA.md
 * ============================================================================
 */

window.SCHOOL_DATA = {
  /* ==========================================================================
   * 1. IDENTITAS SEKOLAH & KONTAK
   * ========================================================================== */
  identitas: {
    nama: "SDIT Ulul Albab Kertosono",
    subNama: "Jaringan Sekolah Islam Terpadu (JSIT)",
    badgeSingkat: "Jaringan Sekolah Islam Terpadu (JSIT)",
    tagline: "Sekolah Dasar Islam Terpadu yang hangat, tertata, dan dekat dengan keluarga.",
    /**
     * Logo sekolah:
     * Biarkan kosong ("") untuk memakai logo monogram bawaan.
     * Jika sudah punya file logo asli, simpan di folder assets/images/
     * lalu isi misalnya: "assets/images/logo-ululalbab.png"
     */
    logoGambar: "assets/images/logo sdit.png",
    /** Logo jaringan JSIT untuk sisi kanan navbar */
    logoJsit: "assets/images/logo-jsit-06.png",
    tahunBerdiri: "2014",
    npsn: "69980053",
    akreditasi: "Terakreditasi B",
    alamat: "Jl. Pendidikan Islam No. 14, Kel. Sukamaju, Kec. Harapan Mulya, Kota Contoh 16415",
    alamatSingkat: "Jl. Kh. Abdul Fattah, Dsn. Mentaos, Desa Nglawak, Kec. Kertosono, Kab. Nganjuk",
    jamLayanan: "Senin – Jumat: 07.00 – 15.00 WIB • Sabtu: 08.00 – 12.00 WIB",
    email: "info@sditululalbab.sch.id",
    /**
     * Cara ganti Peta Lokasi:
     * Buka Google Maps -> cari lokasi sekolah -> Bagikan -> Sematkan Peta ->
     * salin isi src="..." lalu tempel di googleMapsEmbed di bawah ini.
     */
    googleMapsEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=106.8166%2C-6.2188%2C106.8366%2C-6.2008&layer=mapnik&marker=-6.2098%2C106.8266",
    googleMapsLink: "https://maps.google.com/?q=SDIT+Ulul+Albab",
    sosialMedia: {
      instagram: "https://instagram.com/sditululalbab.official",
      instagramHandle: "@sditululalbab.official",
      youtube: "https://youtube.com/@sditululalbab",
      facebook: "https://facebook.com/sditululalbab"
    },
    hakCipta: "SDIT Ulul Albab"
  },

  /* ==========================================================================
   * 2. NOMOR WHATSAPP & PESAN OTOMATIS
   * Mengubah nomor di sini otomatis memperbarui seluruh tombol WA di 3 halaman.
   * ========================================================================== */
  whatsapp: {
    /** Format internasional tanpa tanda + dan tanpa spasi (diawali 62) */
    nomor: "6281339411282",
    nomorTampil: "0813-3941-1282",
    namaAdmin: "Admin SDIT Ulul Albab",
    pesan: {
      umum: "Assalamu'alaikum Admin SDIT Ulul Albab, saya ingin bertanya informasi mengenai sekolah.",
      ppdb: "Assalamu'alaikum Admin SDIT Ulul Albab, saya ingin bertanya tentang PPDB dan meminta link formulir pendaftaran terbaru.",
      kunjungan: "Assalamu'alaikum Admin SDIT Ulul Albab, saya ingin menjadwalkan kunjungan atau survey ke sekolah."
    }
  },

  /* ==========================================================================
   * 3. HERO SECTION (BERANDA — FULL-BLEED FOTO SEKOLAH CERAH)
   * ========================================================================== */
  hero: {
    judulSebelum: "Membentuk Generasi Qur'ani yang",
    kataHighlight: [
      "Berakhlak Mulia",
      "Cerdas & Mandiri",
      "Bahagia Belajar",
      "Cinta Al-Qur'an"
    ],
    deskripsi:
      "Sekolah Dasar Islam Terpadu jaringan JSIT dengan kelas kecil, bimbingan tahsin-tahfidz harian, dan lingkungan belajar hangat yang ramah anak.",
    ctaUtamaLabel: "Info & Daftar PPDB",
    ctaUtamaLink: "ppdb.html",
    ctaSekunderLabel: "Tanya via WhatsApp",
    gambar: "https://sd.situkhuwah.sch.id/assets/blog/2115dcfae83772449471a4e1b0879869.jpeg",
    gambarAlt: "Keceriaan siswa SDIT Ulul Albab di lingkungan sekolah yang cerah dan hangat",
    gambarMini: "assets/images/hero-mini.jpg",
    gambarMiniLabel: "Belajar Aktif & Tahfidz",
    badgeKiriLabel: "Lingkungan Aman",
    badgeKiriNilai: "100% Terpadu JSIT",
    ratingSkor: "4.9",
    ratingLabel: "Dipercaya Wali Murid"
  },

  /* ==========================================================================
   * 4. ANGKA KEUNGGULAN (TEPAT DI BAWAH GELOMBANG HERO)
   * ========================================================================== */
  statistik: [
    {
      angka: 10,
      prefix: "",
      suffix: "+",
      label: "Tahun Mengabdi",
      sub: "Tumbuh bersama keluarga sekitar",
      aksen: "ink"
    },
    {
      angka: 15,
      prefix: "1:",
      suffix: "",
      label: "Rasio Guru & Siswa",
      sub: "Pendampingan kelas lebih dekat",
      aksen: "orange"
    },
    {
      angka: 3,
      prefix: "",
      suffix: " Juz",
      label: "Target Hafalan",
      sub: "Juz 30, 29, dan 28 dengan tahsin terjaga",
      aksen: "amber"
    },
    {
      angka: 100,
      prefix: "",
      suffix: "%",
      label: "Terpadu JSIT",
      sub: "Kurikulum nasional & nilai Islam",
      aksen: "ink"
    }
  ],

  /* ==========================================================================
   * 5. PROFIL SEKOLAH, VISI-MISI & SAMBUTAN KEPALA SEKOLAH
   * ========================================================================== */
  profil: {
    judulBeranda: "Ruang Tumbuh yang Hangat untuk Belajar, Mengaji & Berkarya",
    ringkasanBeranda:
      "Berdiri lebih dari sepuluh tahun dan tergabung dalam Jaringan Sekolah Islam Terpadu (JSIT), SDIT Ulul Albab menghadirkan kelas kecil yang akrab. Setiap guru mengenal karakter, perkembangan belajar, serta capaian hafalan Al-Qur'an ananda secara personal.",
    collageFoto1: "assets/images/profil-collage-1.jpg",
    collageFoto1Alt: "Suasana ceria siswa bermain di halaman sekolah",
    collageFoto2: "assets/images/profil-collage-2.jpg",
    collageFoto2Alt: "Semangat siswa SDIT Ulul Albab menuntut ilmu",
    gambarGedung: "assets/images/profil-sekolah.jpg",
    gambarGedungAlt: "Lingkungan ruang belajar SDIT Ulul Albab yang rapi dan terang",
    sejarah: [
      "SDIT Ulul Albab mulai dirintis pada tahun 2014 dari harapan para pendidik dan orang tua di lingkungan sekitar akan hadirnya sekolah dasar Islam yang tidak hanya mengejar nilai akademik, tetapi juga menjaga adab, kebiasaan ibadah, dan kecintaan anak terhadap Al-Qur'an.",
      "Sebagai anggota Jaringan Sekolah Islam Terpadu (JSIT), kami memadukan kurikulum nasional dengan pembinaan karakter Islami yang terstruktur dan ramah usia anak. Dalam satu dekade perjalanan, sekolah kami berkembang secara bertahap dengan tetap menjaga jumlah siswa per kelas tetap proporsional.",
      "Bagi kami, ukuran sekolah yang akrab bukanlah keterbatasan—melainkan keunggulan yang memungkinkan guru, orang tua, dan siswa saling mengenal dekat, berkomunikasi terbuka, dan bersama-sama mengawal masa emas pendidikan dasar."
    ],
    visi:
      "Menjadi Sekolah Dasar Islam Terpadu yang menumbuhkan generasi Qur'ani berakhlak mulia, mencintai ilmu, dan mandiri dalam lingkungan belajar yang hangat serta terpercaya.",
    misi: [
      "Menyelenggarakan bimbingan tahsin dan tahfidz Al-Qur'an harian secara bertahap sesuai kemampuan setiap siswa.",
      "Membiasakan ibadah harian dan adab Islami melalui keteladanan guru di sekolah serta sinergi bersama orang tua di rumah.",
      "Menerapkan pembelajaran kurikulum nasional terpadu JSIT yang aktif, kontekstual, dan menyenangkan.",
      "Menjaga rasio kelas yang kecil agar perkembangan potensi, literasi, dan kemandirian tiap siswa terpantau personal.",
      "Membangun komunikasi kemitraan yang jujur, hangat, dan terbuka antara sekolah dengan seluruh wali murid."
    ],
    nilaiJsit: [
      {
        ikon: "sparkles",
        judul: "Salimul Aqidah",
        sub: "Akidah yang Lurus",
        deskripsi: "Mengenalkan kecintaan kepada Allah dan Rasul-Nya melalui kisah, tadabbur alam, dan pembiasaan positif."
      },
      {
        ikon: "moon",
        judul: "Shahihul Ibadah",
        sub: "Ibadah yang Benar",
        deskripsi: "Pembiasaan wudhu rapi, sholat Dhuha, sholat Dhuhur berjamaah, serta doa-doa harian dengan bimbingan lembut."
      },
      {
        ikon: "heart",
        judul: "Matinul Khuluq",
        sub: "Akhlak yang Kokoh",
        deskripsi: "Melatih jujur, santun kepada orang tua dan guru, saling menghargai teman, serta bertanggung jawab."
      },
      {
        ikon: "compass",
        judul: "Cerdas & Mandiri",
        sub: "Mutsaqqoful Fikri",
        deskripsi: "Menumbuhkan rasa ingin tahu, keberanian bertanya, kemampuan literasi-numerasi, dan kebiasaan merapikan keperluan sendiri."
      }
    ],
    kepalaSekolah: {
      nama: "Ustadzah Yani Purwanti, S.Pd, M.Pd.",
      jabatan: "Kepala SDIT Ulul Albab Kertosono",
      foto: "assets/images/IMG-20260710-WA0169.jpg",
      kutipanSingkat:
        "Di sekolah yang hangat dan kelas yang akrab, setiap anak tidak sekadar menjadi nomor absen—mereka dikenal, didengar, dan dibimbing sepenuh hati.",
      sambutan: [
        "Assalamu'alaikum warahmatullahi wabarakatuh. Segala puji bagi Allah SWT yang terus melimpahkan rahmat dan petunjuk-Nya kepada kita semua. Selamat datang di laman resmi SDIT Ulul Albab.",
        "Memilih sekolah dasar adalah salah satu keputusan terpenting dalam perjalanan tumbuh kembang buah hati. Di usia enam hingga dua belas tahun, anak-anak sedang membangun fondasi iman, adab, kebiasaan membaca Al-Qur'an, dan rasa percaya diri dalam belajar. Karena itulah di SDIT Ulul Albab, kami merancang lingkungan yang tenang, tertata, dan terasa seperti rumah kedua bagi ananda.",
        "Dengan kelas yang tidak terlalu padat, para guru dapat menyapa setiap anak satu per satu, menyimak bacaan ngajinya dengan sabar, dan berkomunikasi erat bersama ayah bunda. Kami mengundang orang tua untuk berkunjung langsung, melihat suasana kelas kami, dan berdiskusi santai bersama tim guru."
      ]
    }
  },

  /* ==========================================================================
   * 6. STRUKTUR ORGANISASI & DEWAN GURU
   * Format Kombinasi: Bagan Hierarki Pimpinan Inti + Grid Kartu Dewan Guru
   * ========================================================================== */
  strukturOrganisasi: {
    tingkat1: [
      {
        nama: "Ir. H. Bambang Sulistyo",
        jabatan: "Ketua Yayasan Pendidikan Ulul Albab",
        keterangan: "Pembina & Arah Kebijakan Yayasan",
        foto: "assets/images/pengurus-01.jpg"
      },
      {
        nama: "Bunda Ratna Dewi, S.E.",
        jabatan: "Ketua Komite Sekolah",
        keterangan: "Mitra Aspirasi Orang Tua & Sekolah",
        foto: "assets/images/pengurus-02.jpg"
      }
    ],
    tingkat2: {
      nama: "Ustadz H. Ahmad Fauzan, S.Pd.I., M.Pd.",
      jabatan: "Kepala Sekolah",
      keterangan: "Penanggung Jawab Pendidikan & Mutu JSIT",
      foto: "assets/images/kepala-sekolah.jpg"
    },
    tingkat3: [
      {
        nama: "Ustadzah Siti Rahmawati, S.Pd.",
        jabatan: "Waka Kurikulum",
        keterangan: "Pengembangan Pembelajaran Terpadu",
        foto: "assets/images/pengurus-03.jpg"
      },
      {
        nama: "Ustadz M. Ridwan Hakim, S.Pd.",
        jabatan: "Waka Kesiswaan",
        keterangan: "Pembinaan Karakter & Ekstrakurikuler",
        foto: "assets/images/pengurus-04.jpg"
      },
      {
        nama: "Ustadz Hafidz Abdurrahman, Lc.",
        jabatan: "Waka Keislaman & Al-Qur'an",
        keterangan: "Program Tahsin, Tahfidz & Ibadah",
        foto: "assets/images/pengurus-05.jpg"
      },
      {
        nama: "Ibu Nurul Aini, A.Md.",
        jabatan: "Tata Usaha & Admin PPDB",
        keterangan: "Layanan Administrasi & Informasi",
        foto: "assets/images/pengurus-06.jpg"
      }
    ],
    dewanGuru: [
      {
        nama: "Ustadzah Nisa Kartika, S.Pd.",
        jabatan: "Wali Kelas 1",
        kategori: "Wali Kelas",
        keterangan: "Pendampingan transisi PAUD ke SD & literasi awal",
        foto: "assets/images/guru-01.jpg"
      },
      {
        nama: "Ustadzah Dewi Lestari, S.Pd.",
        jabatan: "Wali Kelas 2",
        kategori: "Wali Kelas",
        keterangan: "Pembinaan membaca lancar & numerasi dasar",
        foto: "assets/images/guru-02.jpg"
      },
      {
        nama: "Ustadz Arif Pratama, S.Pd.",
        jabatan: "Wali Kelas 3 & 4",
        kategori: "Wali Kelas",
        keterangan: "Pembelajaran tematik aktif & proyek sains",
        foto: "assets/images/guru-03.jpg"
      },
      {
        nama: "Ustadzah Fitri Handayani, S.Pd.",
        jabatan: "Wali Kelas 5 & 6",
        kategori: "Wali Kelas",
        keterangan: "Kemandirian belajar & persiapan kelulusan",
        foto: "assets/images/guru-04.jpg"
      },
      {
        nama: "Ustadz Salman Al-Farisi, S.Ag.",
        jabatan: "Koordinator Tahfidz & Tahsin",
        kategori: "Al-Qur'an & Mapel",
        keterangan: "Halaqah Al-Qur'an & setoran hafalan harian",
        foto: "assets/images/guru-05.jpg"
      },
      {
        nama: "Ustadzah Khadijah Mulyani, S.Pd.I.",
        jabatan: "Guru Al-Qur'an & Bahasa Arab",
        kategori: "Al-Qur'an & Mapel",
        keterangan: "Bimbingan iqro, tahsin dasar & adab harian",
        foto: "assets/images/guru-06.jpg"
      }
    ]
  },

  /* ==========================================================================
   * 7. PROGRAM UNGGULAN (BERGAMBAR), EKSTRAKURIKULER & ALUR HARIAN (BERGAMBAR)
   * ========================================================================== */
  program: {
    unggulan: [
      {
        tag: "Program Al-Qur'an",
        ikon: "book",
        gambar: "assets/images/program-01.jpg",
        judul: "Tahsin & Tahfidz Al-Qur'an",
        deskripsi:
          "Pembelajaran membaca Al-Qur'an berjenjang dalam kelompok kecil (halaqah) setiap pagi dengan target hafalan Juz 30 & Juz 29 yang mutqin."
      },
      {
        tag: "Karakter & Adab",
        ikon: "moon",
        gambar: "assets/images/program-02.jpg",
        judul: "Pembiasaan Ibadah & Adab",
        deskripsi:
          "Praktik wudhu, sholat Dhuha, sholat Dhuhur berjamaah, dzikir pagi, adab makan bersama, dan buku penghubung ibadah di rumah."
      },
      {
        tag: "Standar JSIT",
        ikon: "layers",
        gambar: "assets/images/program-03.jpg",
        judul: "Kurikulum Nasional Terpadu JSIT",
        deskripsi:
          "Memadukan Kurikulum Merdeka dengan pendekatan Islam Terpadu sehingga sains, matematika, dan bahasa selaras dengan nilai keimanan."
      },
      {
        tag: "Rasio 1:15",
        ikon: "users",
        gambar: "assets/images/program-04.jpg",
        judul: "Kelas Kecil, Perhatian Dekat",
        deskripsi:
          "Jumlah siswa yang terkendali memudahkan guru mengenali gaya belajar setiap anak dan membantu langsung bila ada materi yang perlu diulang."
      },
      {
        tag: "Karya & Proyek",
        ikon: "compass",
        gambar: "assets/images/program-05.jpg",
        judul: "Pembelajaran Aktif & Proyek",
        deskripsi:
          "Anak belajar lewat eksperimen sederhana, kunjungan edukatif, market day, dan kegiatan literasi agar ilmu terasa dekat dengan keseharian."
      },
      {
        tag: "Sinergi Rumah",
        ikon: "message",
        gambar: "assets/images/program-06.jpg",
        judul: "Kemitraan Erat Orang Tua",
        deskripsi:
          "Laporan perkembangan hafalan dan karakter disampaikan rutin disertai forum parenting hangat agar pendidikan di sekolah dan rumah sejalan."
      }
    ],
    ekstrakurikuler: [
      { ikon: "compass", nama: "Pramuka SIT", jadwal: "Melatih kemandirian, kerja tim & kepemimpinan" },
      { ikon: "target", nama: "Panahan & Olahraga", jadwal: "Fokus konsentrasi, ketangkasan & kebugaran" },
      { ikon: "book", nama: "Tahfidz Club", jadwal: "Pengayaan muraja'ah & persiapan musabaqah" },
      { ikon: "sparkles", nama: "Seni Islami & Hadroh", jadwal: "Kreativitas kaligrafi, nasyid & seni suara" },
      { ikon: "layers", nama: "Sains & Eksperimen Cilik", jadwal: "Eksplorasi alam & percobaan seru di sekolah" },
      { ikon: "edit", nama: "Literasi & Bercerita", jadwal: "Membaca buku cerita, menulis & percaya diri tampil" }
    ],
    sehariBersamaKami: [
      {
        waktu: "07.15",
        tag: "Pagi Ceria",
        gambar: "assets/images/alur-01.jpg",
        judul: "Penyambutan Hangat & Senyum Salam",
        deskripsi: "Guru menyambut ananda di gerbang sekolah dengan senyum, menata sepatu rapi, dan menyiapkan hati sebelum belajar."
      },
      {
        waktu: "07.45",
        tag: "Halaqah Pagi",
        gambar: "assets/images/alur-02.jpg",
        judul: "Sholat Dhuha, Muraja'ah & Tahsin-Tahfidz",
        deskripsi: "Mengawali pagi dengan sholat Dhuha, dzikir singkat, lalu belajar mengaji serta setoran hafalan dalam kelompok kecil."
      },
      {
        waktu: "09.15",
        tag: "Belajar Aktif",
        gambar: "assets/images/alur-03.jpg",
        judul: "Pembelajaran Terpadu & Istirahat Sehat",
        deskripsi: "Belajar tematik aktif di kelas dengan diselingi istirahat makan bekal sehat dan bermain bersama teman."
      },
      {
        waktu: "12.00",
        tag: "Ibadah Siang",
        gambar: "assets/images/alur-04.jpg",
        judul: "Sholat Dhuhur Berjamaah & Makan Bersama",
        deskripsi: "Melatih tertib berwudhu, sholat berjamaah di mushola sekolah, dan pembiasaan adab makan dengan tenang."
      },
      {
        waktu: "13.30",
        tag: "Bakat & Pulang",
        gambar: "assets/images/alur-05.jpg",
        judul: "Pengembangan Diri, Refleksi & Doa Pulang",
        deskripsi: "Kegiatan literasi atau ekstrakurikuler terjadwal, merapikan kelas bersama, doa penutup, lalu dijemput ayah bunda."
      }
    ]
  },

  /* ==========================================================================
   * 8. FASILITAS (BERGAMBAR) & GALERI KEGIATAN
   * ========================================================================== */
  fasilitas: [
    {
      tag: "Kelas Nyaman",
      ikon: "home",
      gambar: "assets/images/fasilitas-01.jpg",
      nama: "Ruang Kelas Terang & Nyaman",
      keterangan: "Ventilasi baik, tertata rapi, dan kapasitas kelas kecil yang kondusif."
    },
    {
      tag: "Pusat Ibadah",
      ikon: "moon",
      gambar: "assets/images/fasilitas-02.jpg",
      nama: "Mushola Sekolah",
      keterangan: "Pusat pembiasaan sholat berjamaah dan halaqah Al-Qur'an siswa."
    },
    {
      tag: "Literasi",
      ikon: "book",
      gambar: "assets/images/fasilitas-03.jpg",
      nama: "Perpustakaan & Sudut Baca",
      keterangan: "Koleksi buku cerita Islami, ensiklopedia anak, dan sudut baca santai."
    },
    {
      tag: "Ruang Gerak",
      ikon: "sun",
      gambar: "assets/images/fasilitas-04.jpg",
      nama: "Halaman & Area Bermain",
      keterangan: "Ruang terbuka aman untuk olahraga pagi, upacara, dan Pramuka SIT."
    },
    {
      tag: "Kesehatan",
      ikon: "shield",
      gambar: "assets/images/fasilitas-05.jpg",
      nama: "UKS & Lingkungan Aman",
      keterangan: "Ruang kesehatan bersih dengan pengawasan guru selama jam sekolah."
    },
    {
      tag: "Gizi Anak",
      ikon: "heart",
      gambar: "assets/images/fasilitas-06.jpg",
      nama: "Kantin Sehat Terpantau",
      keterangan: "Jajanan higienis serta mendorong kebiasaan membawa bekal sehat."
    }
  ],

  /**
   * Galeri Foto:
   * Kategori yang tersedia: "Kegiatan Al-Qur'an", "Belajar di Kelas", "Ekstrakurikuler", "Fasilitas"
   */
  galeri: [
    {
      gambar: "assets/images/galeri-01.jpg",
      judul: "Halaqah Tahfidz Pagi",
      kategori: "Kegiatan Al-Qur'an",
      deskripsi: "Pendampingan membaca dan menghafal Al-Qur'an dalam kelompok kecil agar makhraj terjaga."
    },
    {
      gambar: "assets/images/galeri-02.jpg",
      judul: "Tadarus & Bimbingan Tahsin",
      kategori: "Kegiatan Al-Qur'an",
      deskripsi: "Ananda belajar membaca Al-Qur'an dengan suasana tenang dan penuh semangat."
    },
    {
      gambar: "assets/images/galeri-03.jpg",
      judul: "Diskusi & Menulis di Kelas",
      kategori: "Belajar di Kelas",
      deskripsi: "Pembelajaran aktif yang mengajak siswa berani bertanya dan bekerja sama."
    },
    {
      gambar: "assets/images/galeri-04.jpg",
      judul: "Kreativitas & Proyek Tematik",
      kategori: "Belajar di Kelas",
      deskripsi: "Mengasah motorik halus, literasi, dan daya imajinasi melalui kegiatan berkarya."
    },
    {
      gambar: "assets/images/galeri-05.jpg",
      judul: "Kegiatan Luar Ruang & Olahraga",
      kategori: "Ekstrakurikuler",
      deskripsi: "Melatih kebugaran, sportivitas, dan kekompakan melalui kegiatan lapangan."
    },
    {
      gambar: "assets/images/galeri-06.jpg",
      judul: "Ekstrakurikuler Pramuka & Seni",
      kategori: "Ekstrakurikuler",
      deskripsi: "Membangun kemandirian dan keberanian tampil di depan teman-teman."
    },
    {
      gambar: "assets/images/galeri-07.jpg",
      judul: "Ruang Kelas Bersih & Terang",
      kategori: "Fasilitas",
      deskripsi: "Penataan meja dan sudut kelas yang mendukung fokus belajar siswa."
    },
    {
      gambar: "assets/images/galeri-08.jpg",
      judul: "Perpustakaan & Sudut Literasi",
      kategori: "Fasilitas",
      deskripsi: "Menumbuhkan kebiasaan gemar membaca sejak kelas awal sekolah dasar."
    }
  ],

  /* ==========================================================================
   * 9. TESTIMONI ORANG TUA & ALUMNI
   * ========================================================================== */
  testimoni: [
    {
      bintang: 5,
      sorotan: "Semangat berangkat & lancar Juz 30",
      kutipan:
        "Alhamdulillah, anak saya jadi lebih senang bangun pagi dan semangat berangkat sekolah. Gurunya sangat sabar menyimak ngaji dari dasar sampai sekarang lancar hafalan Juz 30.",
      nama: "Ibu Rina Wulandari",
      peran: "Wali Murid Kelas 3",
      foto: "assets/images/testimoni-01.jpg"
    },
    {
      bintang: 5,
      sorotan: "Perhatian guru terasa sangat dekat",
      kutipan:
        "Karena kelasnya tidak terlalu besar, kami merasa anak benar-benar diperhatikan. Kalau ada perkembangan belajar atau hafalan, wali kelas langsung memberi kabar dengan ramah.",
      nama: "Bapak Hendra Wijaya",
      peran: "Wali Murid Kelas 5",
      foto: "assets/images/testimoni-02.jpg"
    },
    {
      bintang: 5,
      sorotan: "Adab harian terbawa sampai ke rumah",
      kutipan:
        "Yang paling terasa di rumah adalah adabnya. Sekarang tanpa disuruh sudah terbiasa merapikan sandal, berdoa sebelum makan, dan mengingatkan sholat berjamaah.",
      nama: "Ibu Siti Maryam",
      peran: "Wali Murid Kelas 2",
      foto: "assets/images/testimoni-03.jpg"
    },
    {
      bintang: 5,
      sorotan: "Bekal kuat saat lanjut ke SMPIT",
      kutipan:
        "Bekal hafalan dan kebiasaan belajar mandiri dari SDIT Ulul Albab sangat membantu putri kami saat melanjutkan ke jenjang SMPIT. Lingkungan guru dan teman-temannya selalu dirindukan.",
      nama: "Bapak Dedi Kurniawan",
      peran: "Orang Tua Alumni Angkatan 2025",
      foto: "assets/images/testimoni-04.jpg"
    }
  ],

  /* ==========================================================================
   * 10. INFORMASI PPDB (TANPA INFORMASI BIAYA & TANPA FORM INPUT)
   * Pendaftaran resmi memakai Google Form yang dikirim langsung admin via WA.
   * ========================================================================== */
  ppdb: {
    tahunAjaran: "2027/2028",
    statusBadge: "Gelombang 1 Sedang Dibuka",
    ringkasanBeranda:
      "Pendaftaran peserta didik baru SDIT Ulul Albab dilakukan secara praktis bersama admin kami. Hubungi WhatsApp sekolah untuk berkonsultasi dan mendapatkan tautan formulir pendaftaran resmi terbaru.",
    judulHalaman: "Penerimaan Peserta Didik Baru (PPDB)",
    subjudulHalaman:
      "Kami menyambut hangat ayah dan bunda yang sedang mencari lingkungan SDIT yang akrab, tertata, dan menguatkan karakter Qur'ani ananda. Karena tautan formulir (Google Form) diperbarui secara berkala, silakan hubungi admin melalui WhatsApp untuk mendapatkan link terbaru.",
    gelombang: [
      {
        nama: "Gelombang 1 (Inden)",
        periode: "Januari – Maret",
        status: "Sedang Dibuka",
        aktif: true,
        deskripsi: "Kesempatan awal untuk berkonsultasi, survey sekolah lebih leluasa, dan memastikan kuota kelas."
      },
      {
        nama: "Gelombang 2 (Reguler)",
        periode: "April – Juni",
        status: "Segera",
        aktif: false,
        deskripsi: "Dibuka selama kuota rombongan belajar kelas 1 masih tersedia."
      },
      {
        nama: "Observasi & Daftar Ulang",
        periode: "Terjadwal Setelah Daftar",
        status: "Bertahap",
        aktif: false,
        deskripsi: "Jadwal kunjungan perkenalan anak bersama orang tua diinformasikan langsung oleh admin."
      }
    ],
    alur: [
      {
        nomor: "01",
        judul: "Hubungi Admin via WhatsApp",
        deskripsi: "Klik tombol WhatsApp di halaman ini untuk berkonsultasi singkat dan meminta tautan formulir pendaftaran resmi."
      },
      {
        nomor: "02",
        judul: "Isi Formulir Resmi (Google Form)",
        deskripsi: "Admin mengirimkan link Google Form pendaftaran terbaru agar ayah bunda dapat mengisi data calon siswa dari rumah."
      },
      {
        nomor: "03",
        judul: "Kunjungan & Observasi Kesiapan Anak",
        deskripsi: "Orang tua dan ananda berkunjung ke sekolah untuk mengenal lingkungan kelas sekaligus observasi kesiapan belajar yang santai."
      },
      {
        nomor: "04",
        judul: "Pengumuman & Daftar Ulang",
        deskripsi: "Admin menginformasikan hasil observasi dan panduan daftar ulang beserta kelengkapan berkas."
      }
    ],
    persyaratan: [
      "Berusia minimal 6 tahun pada bulan Juli tahun ajaran berjalan (atau sesuai ketentuan kesiapan belajar yang berlaku).",
      "Menyiapkan fotokopi Akta Kelahiran calon siswa (2 lembar).",
      "Menyiapkan fotokopi Kartu Keluarga / KK (2 lembar).",
      "Menyiapkan fotokopi KTP Ayah dan Ibu / Wali (masing-masing 1 lembar).",
      "Pas foto terbaru calon siswa ukuran 3x4 (2 lembar).",
      "Menyiapkan fotokopi Ijazah TK (2 Lembar).",
      "Khusus siswa pindahan: melampirkan rapor terakhir dan surat keterangan pindah dari sekolah asal."
    ],
    faq: [
      {
        tanya: "Apakah ananda harus sudah bisa membaca atau mengaji sebelum mendaftar?",
        jawab:
          "Tidak wajib. Observasi kesiapan belajar dilakukan dengan cara yang santai dan ramah anak untuk memetakan kebutuhan bimbingan. Baik baca tulis maupun mengaji akan dibimbing bertahap mulai dari tingkat dasar."
      },
      {
        tanya: "Bagaimana cara mendapatkan formulir pendaftaran SDIT Ulul Albab?",
        jawab:
          "Ayah dan bunda cukup mengklik tombol WhatsApp di website ini. Admin akan langsung mengirimkan tautan Google Form pendaftaran terbaru agar data masuk ke sistem PPDB yang aktif."
      },
      {
        tanya: "Apakah orang tua boleh berkunjung atau survey sekolah terlebih dahulu?",
        jawab:
          "Sangat boleh dan kami anjurkan. Silakan klik tombol 'Jadwalkan Kunjungan Sekolah' agar tim kami dapat menyambut dan mengajak ayah bunda berkeliling melihat suasana belajar."
      },
      {
        tanya: "Pukul berapa jam belajar harian siswa di SDIT Ulul Albab?",
        jawab:
          "Kegiatan belajar dimulai pukul 07.00 WIB hingga sekitar pukul 14.00 WIB (untuk kelas awal disesuaikan bertahap pada masa adaptasi) termasuk sholat Dhuha, tahsin-tahfidz, KBM, dan sholat Dhuhur berjamaah."
      },
      {
        tanya: "Bagaimana program tahfidz untuk anak yang baru mulai belajar Iqro?",
        jawab:
          "Setiap anak ditempatkan pada kelompok halaqah sesuai kemampuan membacanya. Untuk pemula, guru membimbing dengan metode talaqqi (mendengar dan menirukan pelan-pelan) tanpa menekan anak."
      },
      {
        tanya: "Apakah SDIT Ulul Albab menerima siswa pindahan dari sekolah lain?",
        jawab:
          "Penerimaan siswa pindahan menyesuaikan ketersediaan kursi di kelas tujuan. Silakan konfirmasi langsung melalui WhatsApp admin dengan menyebutkan kelas yang dituju."
      }
    ]
  }
};
