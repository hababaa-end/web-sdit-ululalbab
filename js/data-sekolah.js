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
    logoGambar: "assets/images/logo-sdit.png",
    /** Logo jaringan JSIT untuk sisi kanan navbar */
    logoJsit: "assets/images/logo-jsit-06.png",
    tahunBerdiri: "2014",
    npsn: "69980053",
    akreditasi: "Terakreditasi B",
    alamat: "Jl. KH. Abdul Fattah, Dsn. Mentaos, Desa Nglawak, Kec. Kertosono, Kab. Nganjuk",
    alamatSingkat: "Jl. Kh. Abdul Fattah, Dsn. Mentaos, Desa Nglawak, Kec. Kertosono, Kab. Nganjuk",
    jamLayanan: "Senin – Sabtu: 07.00 – 13.30 WIB",
    email: "info@sditululalbab.sch.id",
    /**
     * Cara ganti Peta Lokasi:
     * Buka Google Maps -> cari lokasi sekolah -> Bagikan -> Sematkan Peta ->
     * salin isi src="..." lalu tempel di googleMapsEmbed di bawah ini.
     */
    googleMapsEmbed: "https://maps.google.com/maps?q=SDIT+Ulul+Albab+Kertosono,+Jl.+KH.+Abdul+Fattah,+Dsn.+Mentaos,+Desa+Nglawak,+Kec.+Kertosono,+Kab.+Nganjuk&t=&z=16&ie=UTF8&iwloc=&output=embed",
    googleMapsLink: "https://maps.google.com/?q=SDIT+Ulul+Albab+Kertosono,+Jl.+KH.+Abdul+Fattah,+Dsn.+Mentaos,+Desa+Nglawak,+Kec.+Kertosono,+Kab.+Nganjuk",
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
    judulSebelum: "Membentuk Generasi Muslim Rabbani yang",
    kataHighlight: [
      "Qur'ani",
      "Berprestasi",
      "Berjiwa Wirausaha"
    ],
    deskripsi:
      "Sekolah Dasar Islam Terpadu jaringan JSIT dengan kelas kecil, bimbingan tahsin-tahfidz harian, dan lingkungan belajar hangat yang ramah anak.",
    ctaUtamaLabel: "Info & Daftar PPDB",
    ctaUtamaLink: "ppdb.html",
    ctaSekunderLabel: "Tanya via WhatsApp",
    gambar: "assets/images/Cover.jpg",
    gambarAlt: "Keceriaan siswa SDIT Ulul Albab di lingkungan sekolah yang cerah dan hangat",
    gambarMini: "assets/images/hero-mini.jpg",
    gambarMiniLabel: "Belajar Aktif & Tahfidz",
    badgeKiriLabel: "Lingkungan Aman",
    badgeKiriNilai: "100% Terpadu JSIT"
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
    collageFoto1: "assets/images/TAHFIDZ DAN TAHSIN.jpg",
    collageFoto1Alt: "Suasana hangat siswa SDIT Ulul Albab Kertosono mengikuti munaqosah dan tahfidz Al-Qur'an bersama ustadzah",
    collageFoto2: "assets/images/EKSKUL PRAMUKA.jpg",
    collageFoto2Alt: "Semangat siswa SDIT Ulul Albab Kertosono mengibarkan bendera Pramuka Sekolah Islam Terpadu",
    gambarGedung: "assets/images/profil-sekolah.jpg",
    gambarGedungAlt: "Lingkungan ruang belajar SDIT Ulul Albab yang rapi dan terang",
    sejarah: [
      "SDIT Ulul Albab Kertosono didirikan oleh Yayasan An-Nurhadi Kertosono–Nganjuk (SK Menkumham Nomor AHU-0030999.AH.01.04.Tahun 2015) berdasarkan hasil musyawarah pengurus pada tanggal 2 Januari 2014, dan mulai beroperasi pada tahun 2014 sebagai wujud tanggung jawab peningkatan kualitas pendidikan Islam yang integral dan terpadu.",
      "Nama Ulul Albab diambil dari Al-Qur'an surat Ali Imran ayat 190–192, yang menggambarkan pribadi yang mempergunakan akalnya untuk berpikir dan hatinya untuk berdzikir kepada Allah SWT. Sebagai bagian dari Jaringan Sekolah Islam Terpadu (JSIT), sekolah memadukan pendidikan nasional dengan nilai-nilai keislaman untuk mencetak generasi muslim yang berilmu, beriman, dan beramal.",
      "Berlokasi di Jl. KH. Abdul Fattah, Dsn. Mentaos, Desa Nglawak, Kec. Kertosono, Kab. Nganjuk di atas tanah wakaf milik sendiri seluas 2.100 m², SDIT Ulul Albab Kertosono menghadirkan lingkungan belajar yang nyaman dan asri bagi peserta didik dari wilayah Kertosono, Baron, Patianrowo, dan sekitarnya."
    ],
    visi:
      "Membentuk Generasi Muslim Rabbani yang Qur'ani, Berprestasi, dan Berjiwa Wirausaha.",
    misi: [
      "Menyelenggarakan sistem pendidikan berkarakter Qur'ani.",
      "Mengedepankan semangat untuk belajar (tarbiyah) dan berubah secara dinamis terhadap perkembangan pendidikan yang lebih baik demi tercapainya visi lembaga.",
      "Menyelenggarakan sistem pendidikan yang berorientasi pada prestasi akademis.",
      "Keberadaan lembaga harus bisa dirasakan manfaatnya, baik untuk seluruh anak didik secara khusus maupun untuk masyarakat sekitar dan lembaga pendidikan yang lain dalam rangka pencerahan pendidikan dan kecerdasan umat.",
      "Menanamkan jiwa entrepreneur / wirausaha di lingkungan sekolah."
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
        nama: "Andi Prihatos Setyawan, S.Pd.",
        jabatan: "Ketua Yayasan An-Nurhadi",
        keterangan: "Pembina & Arah Kebijakan Yayasan An-Nurhadi Kertosono",
        foto: "assets/images/pengurus-01.jpg"
      }
    ],
    tingkat2: {
      nama: "Ustadzah Yani Purwanti, S.Pd, M.Pd.",
      jabatan: "Kepala Sekolah",
      keterangan: "Penanggung Jawab Pendidikan & Mutu SDIT Ulul Albab Kertosono",
      foto: "assets/images/IMG-20260710-WA0169.jpg"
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
        nama: "Sulisno, S.Pd.I.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "PAI & Al-Qur'an",
        keterangan: "Pendidikan Agama Islam (PAI Tarbiyah)",
        foto: "assets/images/guru-05.jpg"
      },
      {
        nama: "Shofiya Ulfah, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "PAI & Al-Qur'an",
        keterangan: "Pendidikan Agama Islam (PAI Tarbiyah)",
        foto: "assets/images/guru-01.jpg"
      },
      {
        nama: "Isti Mubarokah, S.Pd.I.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "PAI & Al-Qur'an",
        keterangan: "Pendidikan Agama Islam (PAI Tarbiyah)",
        foto: "assets/images/guru-02.jpg"
      },
      {
        nama: "Agustin Reniferatania, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "PAI & Al-Qur'an",
        keterangan: "Pendidikan Agama Islam (PAI Tarbiyah)",
        foto: "assets/images/guru-04.jpg"
      },
      {
        nama: "Mokh. Arif Hadi Sucahyo, S.Pd.I.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "PAI & Al-Qur'an",
        keterangan: "Pendidikan Agama Islam (PAI Tarbiyah)",
        foto: "assets/images/guru-03.jpg"
      },
      {
        nama: "Ayu Hartini, M.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Guru Kelas & Mapel",
        keterangan: "Pendidikan Guru Sekolah Dasar (PGSD)",
        foto: "assets/images/guru-06.jpg"
      },
      {
        nama: "Rio Marhasan, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Guru Kelas & Mapel",
        keterangan: "Pendidikan Guru Sekolah Dasar (PGSD)",
        foto: "assets/images/guru-03.jpg"
      },
      {
        nama: "Ari Wardana, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Guru Kelas & Mapel",
        keterangan: "Pendidikan Jasmani, Kesehatan & Rekreasi",
        foto: "assets/images/guru-05.jpg"
      },
      {
        nama: "Mahfirotin Amalia, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Bahasa & Keislaman",
        keterangan: "Bahasa Arab",
        foto: "assets/images/guru-01.jpg"
      },
      {
        nama: "Diah Isnawiyah, S.Pd.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Bahasa & Keislaman",
        keterangan: "Bahasa Inggris",
        foto: "assets/images/guru-02.jpg"
      },
      {
        nama: "Muhammad Ridhwan, S.HI.",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Bahasa & Keislaman",
        keterangan: "Muamalah & Pembinaan Keislaman",
        foto: "assets/images/guru-05.jpg"
      },
      {
        nama: "Nur Eka Wahyuni",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Guru Kelas & Mapel",
        keterangan: "Pendampingan Pembelajaran Kelas",
        foto: "assets/images/guru-04.jpg"
      },
      {
        nama: "Sephtania Herliana Juju",
        jabatan: "Guru Tetap Yayasan (GTY)",
        kategori: "Guru Kelas & Mapel",
        keterangan: "Pendampingan Pembelajaran Kelas",
        foto: "assets/images/guru-06.jpg"
      },
      {
        nama: "Redi Purwanto",
        jabatan: "Tenaga Kependidikan (OB)",
        kategori: "Tenaga Kependidikan",
        keterangan: "Kebersihan & Operasional Lingkungan Sekolah",
        foto: "assets/images/guru-03.jpg"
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
        gambar: "assets/images/TAHFIDZ DAN TAHSIN.jpg",
        judul: "Tahsin & Tahfidz Al-Qur'an",
        deskripsi:
          "Pembelajaran membaca Al-Qur'an berjenjang dalam kelompok kecil (halaqah) setiap pagi dengan target hafalan Juz 30, 29, dan 28 yang mutqin."
      },
      {
        tag: "Karakter & Adab",
        ikon: "moon",
        gambar: "assets/images/sholat-dhuha.jpg",
        judul: "Pembiasaan Ibadah & Adab",
        deskripsi:
          "Praktik wudhu, sholat Dhuha, sholat Dhuhur berjamaah, dzikir pagi, adab makan bersama, dan buku penghubung ibadah di rumah."
      },
      {
        tag: "Standar JSIT",
        ikon: "layers",
        gambar: "assets/images/kurikulum-jsit.jpg",
        judul: "Kurikulum Nasional Terpadu JSIT",
        deskripsi:
          "Memadukan Kurikulum Merdeka dengan pendekatan Islam Terpadu sehingga sains, matematika, dan bahasa selaras dengan nilai keimanan."
      },
      {
        tag: "Bina Iman & Taqwa",
        ikon: "sparkles",
        gambar: "assets/images/MABIT.jpg",
        judul: "MABIT (Malam Bina Iman & Taqwa)",
        deskripsi:
          "Kegiatan bermalam di sekolah yang diisi tilawah, tausiyah, qiyamullail, dan kebersamaan untuk menguatkan iman, kemandirian, serta ukhuwah siswa."
      },
      {
        tag: "Tangguh & Berani",
        ikon: "compass",
        gambar: "assets/images/OUTBOND.jpg",
        judul: "Outbond Edukatif",
        deskripsi:
          "Aktivitas luar ruang yang melatih keberanian, ketangkasan, kerja sama tim, dan kedisiplinan siswa secara menyenangkan bersama pembina berpengalaman."
      },
      {
        tag: "Peduli & Mandiri",
        ikon: "heart",
        gambar: "assets/images/SEHARI BERSAMA MASYARAKAT.jpg",
        judul: "Sehari Bersama Masyarakat",
        deskripsi:
          "Pembelajaran langsung di tengah warga untuk menumbuhkan empati sosial, semangat gotong royong, dan pengalaman nyata berkontribusi bagi lingkungan."
      }
    ],
    ekstrakurikuler: [
      { ikon: "compass", nama: "Pramuka SIT", jadwal: "Melatih kemandirian, kerja tim & kepemimpinan" },
      { ikon: "sun", nama: "Futsal", jadwal: "Melatih kebugaran, sportivitas & kekompakan tim" },
      { ikon: "target", nama: "Panahan", jadwal: "Melatih fokus, konsentrasi & ketangkasan" },
      { ikon: "sparkles", nama: "Hadrah", jadwal: "Mengasah seni Islami, irama & kecintaan bersholawat" }
    ]
  },

  /* ==========================================================================
   * 8. FASILITAS (BERGAMBAR) & GALERI KEGIATAN
   * ========================================================================== */
  fasilitas: [
    {
      tag: "Ruang Kelas",
      ikon: "home",
      gambar: "assets/images/fasilitas-kelas.jpg",
      nama: "Ruang Kelas Terang & Nyaman",
      keterangan: "Ruang belajar bersih, ventilasi baik, dan tertata rapi dengan kapasitas kelas yang kondusif."
    },
    {
      tag: "Pusat Ibadah",
      ikon: "moon",
      gambar: "assets/images/fasilitas-masjid.jpg",
      nama: "Masjid / Musholla Sekolah",
      keterangan: "Pusat pembiasaan sholat Dhuha, sholat Dhuhur berjamaah, dzikir pagi, dan halaqah Al-Qur'an siswa."
    },
    {
      tag: "Lahan 2.100 m²",
      ikon: "sun",
      gambar: "assets/images/HALAMAN.jpeg",
      nama: "Halaman Luas & Lingkungan Asri",
      keterangan: "Berdiri di atas tanah wakaf milik sendiri seluas 2.100 m², asri, teduh, dan jauh dari bising kendaraan."
    },
    {
      tag: "Sanitasi Bersih",
      ikon: "shield",
      gambar: "assets/images/fasilitas-wc.jpg",
      nama: "Kamar Mandi & WC Terpisah",
      keterangan: "Fasilitas toilet putra dan putri terpisah yang bersih, rapi, serta membiasakan adab menjaga kebersihan."
    }
  ],

  /**
   * Galeri Foto:
   * Kategori yang tersedia: "Ibadah & Al-Qur'an", "Pramuka & Outbond", "Belajar & Edukasi", "Sosial & Lingkungan"
   */
  galeri: [
    {
      gambar: "assets/images/TAHFIDZ DAN TAHSIN.jpg",
      judul: "Munaqosah & Tahfidz Al-Qur'an",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Ujian munaqosah dan penyimakan tahsin-tahfidz Al-Qur'an bersama ustadzah agar makhraj dan hafalan siswa terjaga."
    },
    {
      gambar: "assets/images/BMQ.jpg",
      judul: "Bimbingan Membaca Al-Qur'an (BMQ)",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Suasana hangat halaqah BMQ di saung terbuka bersama ustadz dalam kelompok kecil yang akrab."
    },
    {
      gambar: "assets/images/DZIKIR PAGI.jpg",
      judul: "Dzikir Pagi Bersama di Musholla",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Pembiasaan dzikir pagi dan doa bersama sebelum memulai pembelajaran agar hati tenang dan siap menuntut ilmu."
    },
    {
      gambar: "assets/images/sholat-dhuha.jpg",
      judul: "Sholat Dhuha Berjamaah",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Pembiasaan ibadah sholat Dhuha berjamaah secara tertib di musholla sekolah setiap pagi."
    },
    {
      gambar: "assets/images/MABIT.jpg",
      judul: "MABIT (Malam Bina Iman & Taqwa)",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Kegiatan bermalam di sekolah diisi tilawah, tausiyah, qiyamullail, dan kebersamaan untuk menguatkan iman siswa."
    },
    {
      gambar: "assets/images/MANASIK HAJI.jpg",
      judul: "Praktik Manasik Haji (Thawaf)",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Siswa mempraktikkan rangkaian ibadah thawaf mengelilingi miniatur Ka'bah dengan mengenakan pakaian ihram."
    },
    {
      gambar: "assets/images/MANASIK HAJI2.jpg",
      judul: "Bimbingan Rukun Manasik Haji",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Pengarahan dan praktik sa'i di bukit Shofa saat kegiatan Manasik Haji di lingkungan SDIT Ulul Albab Kertosono."
    },
    {
      gambar: "assets/images/PARENTING QURAN.jpg",
      judul: "Parenting Qur'ani Bersama Wali Murid",
      kategori: "Ibadah & Al-Qur'an",
      deskripsi: "Forum parenting bersama orang tua dan siswa untuk menyinergikan pendidikan Al-Qur'an di sekolah dan rumah."
    },
    {
      gambar: "assets/images/EKSKUL PRAMUKA.jpg",
      judul: "Ekstrakurikuler Pramuka SIT",
      kategori: "Pramuka & Outbond",
      deskripsi: "Latihan kepanduan Pramuka SIT untuk menumbuhkan disiplin, kebersamaan, dan jiwa kepemimpinan siswa."
    },
    {
      gambar: "assets/images/KEMAH UKHUWAH.jpg",
      judul: "Kemah Ukhuwah di Alam Terbuka",
      kategori: "Pramuka & Outbond",
      deskripsi: "Kebersamaan regu Pramuka SIT di area perkemahan untuk melatih kemandirian, kekompakan, dan tanggung jawab."
    },
    {
      gambar: "assets/images/KEMAH UKHUWAH 2.jpg",
      judul: "Kontingen Lomba Tingkat Pramuka SIT",
      kategori: "Pramuka & Outbond",
      deskripsi: "Kontingen Pramuka SDIT Ulul Albab Kertosono tampil kompak dan tangguh dalam ajang Kemah Ukhuwah."
    },
    {
      gambar: "assets/images/KEMAH UKHUWAH 3.jpg",
      judul: "Upacara Pembukaan Kemah Ukhuwah",
      kategori: "Pramuka & Outbond",
      deskripsi: "Apel dan upacara pembukaan perkemahan Pramuka SIT dengan barisan tertib dan penuh semangat."
    },
    {
      gambar: "assets/images/OUTBOND.jpg",
      judul: "Outbond Ketangkasan Bersama Koramil",
      kategori: "Pramuka & Outbond",
      deskripsi: "Latihan keseimbangan jembatan tali bersama pembina Koramil Kertosono untuk melatih keberanian dan fokus."
    },
    {
      gambar: "assets/images/PENANAMAN POHON.jpg",
      judul: "Aksi Penanaman Pohon & Cinta Alam",
      kategori: "Pramuka & Outbond",
      deskripsi: "Kegiatan peduli lingkungan Pramuka SIT menanam pohon di alam terbuka untuk menumbuhkan kepedulian ekologis."
    },
    {
      gambar: "assets/images/kurikulum-jsit.jpg",
      judul: "Pembelajaran Interaktif di Kelas",
      kategori: "Belajar & Edukasi",
      deskripsi: "Belajar aktif memakai layar interaktif di kelas agar ananda lebih bersemangat dalam literasi dan numerasi."
    },
    {
      gambar: "assets/images/MARKET DAY.jpg",
      judul: "Market Day & Jiwa Wirausaha",
      kategori: "Belajar & Edukasi",
      deskripsi: "Siswa belajar bertransaksi, berkomunikasi, dan menumbuhkan jiwa wirausaha sejak dini melalui Market Day."
    },
    {
      gambar: "assets/images/OUTINGCLASS.jpg",
      judul: "Outing Class Edukatif ke Surabaya Zoo",
      kategori: "Belajar & Edukasi",
      deskripsi: "Kunjungan edukatif bersama guru dan wali murid ke Kebun Binatang Surabaya untuk mengenal satwa secara langsung."
    },
    {
      gambar: "assets/images/DAMKAR1.jpg",
      judul: "Kunjungan Edukasi Damkar Nganjuk",
      kategori: "Belajar & Edukasi",
      deskripsi: "Pengenalan keselamatan dan profesi pemadam kebakaran bersama tim Damkar Kabupaten Nganjuk di sekolah."
    },
    {
      gambar: "assets/images/DAMKAR2.jpg",
      judul: "Simulasi Semprot Air Bersama Damkar",
      kategori: "Belajar & Edukasi",
      deskripsi: "Keceriaan siswa saat mengikuti simulasi penyemprotan air yang aman dan edukatif di halaman sekolah."
    },
    {
      gambar: "assets/images/PAWAI MUHARAM.jpg",
      judul: "Pawai Semarak Tahun Baru Islam",
      kategori: "Belajar & Edukasi",
      deskripsi: "Siswa berbaris rapi mengenakan busana muslim dan membawa poster kreatif menyambut Tahun Baru Hijriah."
    },
    {
      gambar: "assets/images/SEHARI BERSAMA MASYARAKAT.jpg",
      judul: "Sehari Bersama Masyarakat di Ladang",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Siswa terjun langsung membantu warga memanen di ladang jagung untuk belajar menghargai kerja keras dan gotong royong."
    },
    {
      gambar: "assets/images/SEHARI BERSAMA AMSYARAKAT1.jpg",
      judul: "Belajar Bercocok Tanam Bersama Warga",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Siswi membantu merawat dan memetik sayuran bersama masyarakat sekitar sebagai pembelajaran kehidupan nyata."
    },
    {
      gambar: "assets/images/BERBAGI.jpg",
      judul: "Aksi Berbagi Makanan untuk Warga",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Pembiasaan empati dan kepedulian sosial dengan membagikan paket makanan kepada warga sekitar sekolah."
    },
    {
      gambar: "assets/images/JUMAT BERSIH.jpg",
      judul: "Jumat Bersih & Kerja Bakti Sekolah",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Kegiatan rutin membersihkan halaman sekolah bersama-sama agar lingkungan belajar selalu bersih dan asri."
    },
    {
      gambar: "assets/images/Cover.jpg",
      judul: "Upacara Bendera di Halaman Sekolah",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Pembiasaan disiplin dan cinta tanah air melalui upacara bendera pagi bersama seluruh siswa dan dewan guru."
    },
    {
      gambar: "assets/images/HALAMAN.jpeg",
      judul: "Halaman Luas & Lingkungan Asri Sekolah",
      kategori: "Sosial & Lingkungan",
      deskripsi: "Suasana gedung dan halaman luas SDIT Ulul Albab Kertosono yang teduh, tertata, dan aman untuk aktivitas siswa."
    }
  ],

  /* ==========================================================================
   * 9. TESTIMONI ORANG TUA & ALUMNI
   * ========================================================================== */
  testimoni: [
    {
      sorotan: "Lulus 2 juz & tetap istiqomah hingga SMA",
      kutipan:
        "Alhamdulillah.. Bersyukur anak kami bs menjadi bagian dr SDIT ULUL ALBAB KERTOSONO angkatan ke-2 selama 6 tahun... lulus membawa 2 juz hafalan Al qur'an nya.. dan sampe skrng kelas 12 Alhamdulillah masih istiqomah bersama Al qur'an... terlebih lagi mandiri dalam ibadahnya.. Jazakumullah khairan katsiran ustadz ustadzah. Terus maju dan berkembang SDIT ULUL ALBAB KERTOSONO.",
      nama: "Yanny Rachmawati",
      peran: "Wali Murid Angkatan 2",
      foto: "assets/images/testimoni-yanny.jpg"
    },
    {
      sorotan: "Lingkungan aman, islami & membentuk akhlak",
      kutipan:
        "Alhamdulillah, ketiga anak kami berkesempatan menempuh pendidikan di SDIT ULA. Lingkungan sekolah yang aman, nyaman, dan islami menjadi salah satu alasan kami percaya. Tidak hanya mengutamakan prestasi akademik, SDIT ULA juga menanamkan adab, hafalan Al-Qur'an, serta pembiasaan ibadah dan akhlak mulia dalam kehidupan sehari-hari. Terus bertumbuh dan menginspirasi. Maju terus SDIT ULA!",
      nama: "Yonnie Chandra",
      peran: "Wali Murid Angkatan 1",
      foto: "assets/images/testimoni-yonnie.jpg"
    },
    {
      sorotan: "Salat tepat waktu, adab & sopan santun",
      kutipan:
        "Alhamdulillah, ketiga anak kami pernah dan sedang bersekolah di SDIT ULA, bahkan salah satunya sudah menjadi alumni. Banyak perubahan positif yang kami rasakan, terutama dalam kebiasaan salat tepat waktu, adab, dan sopan santun. Bukan sekadar mendidik, tetapi juga membentuk karakter dan akhlak mulia. Terima kasih SDIT ULA. Maju terus, cetak generasi Qur'ani!",
      nama: "Anisah Putri",
      peran: "Wali Murid Angkatan 9",
      foto: "assets/images/testimoni-annisah.jpg"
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
    brosur: {
      file: "assets/docs/Brosur-PPDB-SDIT-Ulul-Albab-2027-2028.pdf",
      namaFile: "Brosur-PPDB-SDIT-Ulul-Albab-Kertosono-2027-2028.pdf",
      labelBadge: "Brosur Resmi PDF • 2 Halaman",
      judul: "Download Brosur Resmi PPDB 2027/2028",
      deskripsi:
        "Brosur ringkas berdesain siap cetak & nyaman dibaca di HP—berisi waktu pendaftaran, rincian biaya administrasi, persyaratan, alur pendaftaran, serta QR WhatsApp admin.",
      poin: [
        "Waktu Pendaftaran Gelombang 1 & 2 + Ringkasan Program",
        "Rincian Biaya Administrasi Lengkap TA 2027/2028",
        "Persyaratan, Alur 4 Langkah & QR Code WhatsApp Admin"
      ]
    },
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
          "Hari efektif belajar berlangsung Senin sampai Sabtu. Kelas I–II masuk pukul 07.00 – 12.30 WIB dan Kelas III–VI masuk pukul 07.00 – 13.30 WIB, sedangkan kegiatan ekstrakurikuler dilaksanakan pada hari Sabtu dan Minggu."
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
