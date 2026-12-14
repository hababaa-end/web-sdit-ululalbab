# PRD: Website Company Profile & Landing Page SDIT Ulul Albab

- **Nama Proyek:** Website Company Profile & Landing Page SDIT Ulul Albab (Jaringan JSIT)
- **Lokasi Folder Proyek:** `d:\Project\web-sdit-ululalbab`
- **Status Dokumen:** Siap Review & Approval (Belum Implementasi)
- **Skala Pekerjaan:** Proyek Web Statis 3 Halaman (Kecil–Menengah)
- **Mode Tahap Awal:** Seluruh teks, profil pengurus/guru, jadwal, dan gambar menggunakan **data template placeholder realistis** agar pemilik proyek dapat mencicil pengisian data asli secara bertahap.

---

## 1. Latar Belakang, Tujuan & Posisi Pemasaran

### Konteks
**SDIT Ulul Albab** adalah Sekolah Dasar Islam Terpadu yang tergabung dalam jaringan **JSIT (Jaringan Sekolah Islam Terpadu)**, berusia sekitar 10 tahun dan masih berskala kecil. Sekolah membutuhkan website statis tanpa backend yang berfungsi untuk memperkenalkan identitas sekolah sekaligus memasarkan sekolah kepada calon orang tua murid.

### Tujuan Utama (Goals)
1. **Marketing-First & Membangun Kepercayaan:** Membuat calon orang tua yang membuka link (mayoritas dari WhatsApp di HP) langsung merasakan kehangatan, kerapian, dan kualitas pembinaan sekolah, lalu terdorong untuk menghubungi admin atau menjadwalkan kunjungan.
2. **Mengubah Ukuran Kecil Menjadi Keunggulan:** Menonjolkan kelebihan sekolah kecil yang nyata bagi orang tua—seperti perhatian guru yang lebih dekat (rasio kelas kecil), lingkungan hangat & aman, pemantauan hafalan Al-Qur'an dan adab harian yang lebih personal, serta standar mutu jaringan JSIT.
3. **Sangat Mudah Dicicil Pengisian Datanya:** Seluruh konten yang bisa berubah (nama, alamat, nomor WhatsApp, visi-misi, struktur organisasi, daftar guru, program, galeri, testimoni, jadwal PPDB) dipusatkan pada **1 file data JavaScript (`js/data-sekolah.js`)**, dan gambar disimpan lokal dengan nama file yang jelas.
4. **Ringan & Tanpa Ketergantungan Build:** Dapat dibuka langsung di browser secara lokal (klik dua kali `index.html` melalui protokol `file://` tanpa error CORS) maupun langsung di-upload ke hosting statis mana pun (GitHub Pages, Netlify, Cloudflare Pages, cPanel).
5. **Hidup & Menarik:** Memiliki animasi/motion yang ekspresif untuk pemasaran, namun tetap ringan (CSS & Vanilla JS murni, 60fps).

### Non-Goals (Di Luar Ruang Lingkup)
- Tidak menggunakan backend, database, CMS, login admin, atau portal akademik siswa.
- Tidak menyediakan formulir pendaftaran online di website (pendaftaran resmi memakai Google Form yang sering berubah; link terbaru dikirim langsung oleh admin melalui WhatsApp).
- **Tidak menampilkan rincian atau nominal biaya sekolah** di halaman PPDB maupun halaman lainnya.
- Tidak menyediakan fitur berita/blog berkala yang menuntut pembaruan rutin.

### Anti-Goals (Kegagalan yang Harus Dihindari)
- Tampilan generik ala template SDIT serba hijau yang kaku, atau terlalu ramai/norak seperti brosur tempelan.
- Animasi berat yang membuat halaman patah-patah saat dibuka di HP kelas menengah.
- Konten teks dan nomor WhatsApp tersebar terpisah di banyak file HTML sehingga menyulitkan saat mencicil data asli.
- Bagan struktur organisasi pecah atau menyebabkan *horizontal scroll* di layar HP.
- Menggunakan AI image generator untuk foto placeholder (harus mengunduh foto stok gratis ke lokal untuk menghemat usage, karena web belum dipublikasikan sebelum data asli lengkap).

---

## 2. Keputusan Arsitektur & Pendekatan yang Dipertimbangkan (Approaches)

Ringkasan opsi yang telah didiskusikan, *trade-off*-nya, dan keputusan final:

| Area Keputusan | Opsi yang Dipertimbangkan | Keputusan Final | Alasan |
|---|---|---|---|
| **Teknologi** | 1. HTML + CSS + JS murni (+ 1 file data terpusat)<br>2. Vite + Tailwind (Vanilla JS)<br>3. React + Vite + Tailwind | **Opsi 1: HTML, CSS, dan JS murni + 1 file data terpusat** | Paling ringan, tidak butuh Node/npm atau proses build, bisa langsung dibuka lokal (`file://`), dan paling praktis untuk dicicil lalu di-upload ke hosting mana pun. |
| **Struktur Halaman** | 1. Full One-Page<br>2. Full Multi-Page (5+ halaman)<br>3. Hybrid 3 Halaman (Beranda + Profil & Struktur + PPDB) | **Opsi 3: Hybrid 3 Halaman** | Beranda tetap ringkas dan nyaman di-scroll di HP, sementara konten panjang (Profil + Struktur Organisasi dan PPDB) punya ruang lega di halaman sendiri, tetap dengan *preview* + tombol "Lihat Selengkapnya" di Beranda. |
| **Alur Konversi PPDB** | 1. Form mini otomatis ke WA<br>2. Tombol langsung ke WhatsApp (pesan pembuka otomatis)<br>3. Link langsung ke Google Form | **Opsi 2: Tombol langsung WhatsApp (pesan otomatis)** | Google Form pendaftaran sering mengalami pembaruan; mengarahkan orang tua ke WhatsApp admin memastikan admin selalu mengirim link terbaru dan website statis tidak pernah basi. |
| **Informasi Biaya PPDB** | 1. Komponen + tombol minta brosur via WA<br>2. Tabel estimasi biaya placeholder<br>3. Tidak menampilkan bahasan biaya | **Opsi 3: Tidak menampilkan bahasan biaya** | Paling ringkas dan menghilangkan risiko salah informasi biaya yang berubah antar gelombang/tahun. |
| **Format Struktur Organisasi** | 1. Kombinasi (Bagan hierarki ringkas Pimpinan Inti + Grid kartu Guru & Staf)<br>2. Kartu bertingkat tanpa garis bagan<br>3. Bagan pohon org-chart penuh | **Opsi 1: Kombinasi Bagan Ringkas + Grid Kartu** | Memberikan kesan resmi dan hierarkis untuk pimpinan inti sekaligus tetap rapi di layar HP serta fleksibel ditambah/kurangi saat data guru dicicil. |
| **Gaya Visual** | 1. Hangat & Modern Rapi (*Clean & Trustworthy*)<br>2. Ceria & Ramah Anak (*Playful Modern*) | **Opsi 1: Hangat & Modern Rapi** | Pengambil keputusan adalah orang tua sehingga kesan tertata dan terpercaya paling utama, sementara palet oranye–cream–kuning tetap membawa kehangatan khas SD. |
| **Level Animasi** | 1. Halus standar<br>2. Ekspresif untuk marketing (tetap ringan CSS/JS murni)<br>3. Minimalis | **Opsi 2: Ekspresif untuk marketing (ringan)** | Mendukung tujuan pemasaran agar pengunjung lebih tertarik mengeksplorasi halaman, dengan tetap menjaga performa tinggi. |

---

## 3. Arsitektur Informasi & Peta 3 Halaman

### Komponen Global (Konsisten di Seluruh 3 Halaman)
Dirender secara terpusat oleh `js/layout.js` dari `window.SCHOOL_DATA` agar perubahan nama, menu, kontak, atau nomor WhatsApp cukup dilakukan di satu tempat:

1. **Sticky Navbar:**
   - Kiri: Logo monogram SVG sederhana sementara + teks **SDIT Ulul Albab** + sub-label kecil *Jaringan JSIT*.
   - Tengah/Kanan: `Beranda` (`index.html`), `Profil & Struktur` (`profil.html`), `Program` (`index.html#program`), `Galeri` (`index.html#galeri`), `Kontak` (`index.html#kontak`), dan tombol CTA utama oranye `Info PPDB` (`ppdb.html`).
   - Status menu aktif otomatis menyorot halaman yang sedang dibuka.
   - Mobile (< 900px): Hamburger menu dengan drawer slide-in halus + tombol cepat WhatsApp di dalam menu.
2. **Footer:**
   - Identitas singkat SDIT Ulul Albab + lencana JSIT, tautan cepat ke 3 halaman & section utama, alamat + jam operasional, tombol WhatsApp & media sosial (placeholder), dan baris hak cipta.
3. **Floating WhatsApp Button:**
   - Posisi tetap di pojok kanan bawah seluruh halaman dengan ikon WhatsApp, label mini (*"Tanya Admin"* di desktop, ikon bulat bersih di mobile), dan animasi pulse halus.

---

### Halaman 1: `index.html` — Beranda (Landing Page Utama)

Alur vertikal dirancang mengikuti psikologi calon orang tua: *Tertarik → Percaya → Membayangkan Anaknya di Sana → Melihat Bukti → Bertindak*.

```
[ Navbar Sticky ]
  ├── 1. Hero Section (Badge JSIT/PPDB, Headline + Kata Highlight Berganti, Subheadline, 2 CTA, Foto + Floating Badges)
  ├── 2. Trust Bar / Angka Keunggulan (4 Counter Animasi: 10+ Tahun, Rasio 1:15, Target Hafalan, JSIT)
  ├── 3. Preview Profil & Struktur Organisasi (Ringkasan + Foto/Kutipan Kepsek + 3–4 Pimpinan Inti + "Lihat Selengkapnya → profil.html")
  ├── 4. Program & Keunggulan SDIT + "Sehari Bersama Kami" (Kartu Program + Ekskul + Timeline Harian Pagi–Pulang)
  ├── 5. Fasilitas & Galeri Kegiatan (Grid Fasilitas Ringkas + Galeri Filter Kategori + Lightbox)
  ├── 6. Testimoni Orang Tua & Alumni (Auto-Slider Ringan + Kontrol Manual)
  ├── 7. Preview PPDB Banner (Status Gelombang + Poin Ringkas + "Info PPDB Selengkapnya → ppdb.html" + Tombol WA)
  └── 8. Kontak & Lokasi (Alamat, Jam Operasional, Kontak/Sosmed + Google Maps Embed)
[ Footer ] + [ Floating WhatsApp Button ]
```

#### Rincian Tiap Bagian di Beranda:
1. **Hero Section:**
   - Badge kecil (aksen kuning lembut): *"PPDB Tahun Ajaran Baru Dibuka • Jaringan JSIT"*.
   - Headline besar dengan **rotasi kata highlight oranye** berganti halus (contoh: *"Membentuk Generasi Qur'ani yang [Berakhlak Mulia / Cerdas & Mandiri / Bahagia Belajar]"*).
   - Subheadline hangat menekankan suasana akrab SDIT kecil dengan bimbingan ngaji, hafalan Al-Qur'an, dan kurikulum terpadu.
   - 2 Tombol CTA: Primary Oranye **"Info & Daftar PPDB"** (`ppdb.html`) + Secondary Charcoal/Outline **"Tanya via WhatsApp"** (langsung WA dengan pesan pembuka otomatis).
   - Visual samping: Foto suasana belajar/mengaji dalam bingkai membulat rapi, dilengkapi 2 *floating badge card* ringan (misal: *"Tahfidz & Tahsin Harian"* dan *"Kelas Kecil, Perhatian Dekat"*).
2. **Trust Bar (Angka Keunggulan):**
   - 4 metrik animasi counter: `10+` Tahun Mengabdi, `1:15` Rasio Guru–Siswa, `2 Juz` Target Hafalan Al-Qur'an, `100%` Terintegrasi JSIT (semua nilai bisa diedit di `data-sekolah.js`).
3. **Preview Profil & Struktur Organisasi:**
   - Ringkasan 1 paragraf tentang SDIT Ulul Albab + kartu singkat Kepala Sekolah (foto, nama, kutipan 1–2 kalimat) + pratinjau jajaran pimpinan inti (3–4 kartu kecil).
   - Tombol jelas **"Lihat Profil & Struktur Lengkap →"** mengarah ke `profil.html`.
4. **Program & Keunggulan SDIT + Alur Harian ("Sehari Bersama Kami"):**
   - **Kartu Program Unggulan** (misal: Tahsin & Tahfidz Al-Qur'an, Pembiasaan Ibadah & Adab Islami, Kurikulum Nasional Terpadu JSIT, Pendampingan Belajar Kelas Kecil, Pembinaan Karakter & Kemandirian).
   - **Daftar Ekstrakurikuler** dalam tampilan pill/kartu ringkas (Pramuka SIT, Panahan/Olahraga, Tahfidz Club, Seni Islami/Hadroh, Sains & Literasi).
   - **Blok "Sehari Bersama Kami" (Alur Pagi–Pulang):** Timeline vertikal/horizontal rapi yang menunjukkan rutinitas harian siswa (misal: `07.15` Penyambutan & Muraja'ah → `07.45` Sholat Dhuha & Tahsin/Tahfidz → `09.15` Pembelajaran Terpadu → `12.00` Sholat Dhuhur Berjamaah & Makan Bersama → `13.30` Ekstrakurikuler/Pengembangan Diri & Doa Pulang).
5. **Fasilitas & Galeri Kegiatan:**
   - **Fasilitas:** Baris/grid kartu ringkas dengan ikon (Ruang Kelas Nyaman, Mushola Sekolah, Perpustakaan, Area Bermain & Lapangan, UKS, Kantin Sehat).
   - **Galeri Foto:** Tab filter kategori (*Semua, Kegiatan Al-Qur'an, Belajar di Kelas, Ekstrakurikuler, Fasilitas*) + grid foto responsif. Mengklik foto membuka **Lightbox modal** (gambar besar, judul & deskripsi, tombol Sebelumnya/Berikutnya, tombol tutup, serta navigasi keyboard `ArrowLeft`/`ArrowRight`/`Escape`).
6. **Testimoni Orang Tua & Alumni:**
   - Slider otomatis ringan (3–4 kartu testimoni template realistis) berisi rating bintang kuning, kutipan, nama wali murid, dan keterangan kelas/angkatan. Berhenti sementara saat kursor di atasnya (*pause on hover*) atau saat disentuh, dengan tombol panah & titik indikator.
7. **Preview PPDB (Banner Pemasaran):**
   - Blok berkontras tinggi (latar Charcoal gelap atau Oranye hangat dengan pola geometris Islami tipis) memuat status pendaftaran aktif, ringkasan singkat kemudahan mendaftar (cukup chat WA admin untuk mendapatkan formulir resmi), tombol **"Lihat Info PPDB Selengkapnya →"** (`ppdb.html`), dan tombol **"Chat Admin PPDB via WA"**.
8. **Kontak & Lokasi:**
   - Kolom kiri: Alamat lengkap (placeholder), jam layanan sekolah/admin, nomor WhatsApp, email, dan tautan media sosial (Instagram/YouTube).
   - Kolom kanan: Embed `<iframe>` Google Maps responsif (URL embed mudah diganti di `data-sekolah.js`) + tombol **"Buka di Google Maps"**.

---

### Halaman 2: `profil.html` — Profil Sekolah & Struktur Organisasi

1. **Page Header:** Breadcrumb (`Beranda / Profil & Struktur`), judul halaman, dan pengantar singkat.
2. **Sejarah & Identitas Sekolah:** Cerita singkat perjalanan ~10 tahun SDIT Ulul Albab, foto gedung/lingkungan sekolah, dan kotak ringkasan identitas resmi (Nama Sekolah, Status Jaringan JSIT, NPSN placeholder, Tahun Berdiri, Akreditasi placeholder, Alamat).
3. **Visi, Misi & Nilai Karakter JSIT:**
   - Kartu Visi yang menonjol (aksen krem/oranye hangat + garis aksen kuning).
   - Daftar Misi berpoin rapi.
   - Nilai-nilai pembinaan siswa SDIT (misal: *Salimul Aqidah, Shahihul Ibadah, Matinul Khuluq, Cerdas & Mandiri* — disajikan dalam bahasa ramah orang tua).
4. **Sambutan Kepala Sekolah:** Foto potret Kepala Sekolah, nama & gelar (placeholder), serta pesan sambutan hangat 2–3 paragraf yang menekankan kemitraan sekolah dan orang tua.
5. **Struktur Organisasi Sekolah (Format Kombinasi):**
   - **Bagian A — Bagan Hierarki Ringkas Pimpinan Inti:**
     - **Tingkat 1:** Yayasan / Pembina & Komite Sekolah
     - **Tingkat 2:** Kepala Sekolah (ditonjolkan dengan aksen oranye)
     - **Tingkat 3:** Wakil Kepala Sekolah (Waka Kurikulum, Waka Kesiswaan, Waka Keislaman/Al-Qur'an) & Tata Usaha/Admin
     - Di desktop: tersambung garis hierarki CSS murni yang presisi. Di mobile: tersusun vertikal bertingkat dengan konektor rapi tanpa scroll samping.
   - **Bagian B — Grid Kartu Dewan Guru & Staf:**
     - Dikelompokkan rapi (atau dilengkapi tab ringan: *Semua / Wali Kelas / Guru Al-Qur'an & Mapel*) berisi kartu foto, nama, jabatan/kelas, dan keterangan singkat (misal: *"Wali Kelas 1A"*, *"Koordinator Tahfidz"*). Jumlah kartu otomatis mengikuti isi array di `data-sekolah.js`.
6. **Banner Penutup:** Ajakan mengenal pendaftaran (`ppdb.html`) atau menjadwalkan kunjungan sekolah via WhatsApp.

---

### Halaman 3: `ppdb.html` — Penerimaan Peserta Didik Baru (PPDB)

*Catatan keras: Halaman ini **tidak** memuat informasi/tabel biaya dan **tidak** memuat form pendaftaran input.*

1. **Page Header & Status PPDB:** Breadcrumb (`Beranda / PPDB`), judul tahun ajaran (placeholder), badge status gelombang aktif, penjelasan singkat bahwa formulir pendaftaran resmi dikirim langsung oleh admin melalui WhatsApp, serta 2 tombol aksi cepat (*Daftar / Minta Link Formulir via WA* & *Jadwalkan Kunjungan Sekolah*).
2. **Jadwal & Gelombang Pendaftaran:** 3 kartu timeline gelombang (misal: Gelombang 1 / Inden, Gelombang 2 / Reguler, Observasi & Daftar Ulang) dengan tanggal placeholder dan badge status (*Sedang Dibuka / Segera*).
3. **Alur Pendaftaran (4 Langkah):**
   - Langkah 1: **Hubungi Admin via WhatsApp** — Orang tua mengklik tombol WA untuk berkonsultasi dan meminta link formulir resmi terbaru.
   - Langkah 2: **Isi Formulir Pendaftaran (Google Form)** — Admin mengirimkan link Google Form resmi untuk diisi orang tua.
   - Langkah 3: **Kunjungan Sekolah & Observasi Kesiapan Anak** — Orang tua dan ananda hadir berkunjung untuk mengenal lingkungan sekolah serta observasi kesiapan belajar yang santai dan menyenangkan.
   - Langkah 4: **Pengumuman & Daftar Ulang** — Admin menginformasikan hasil dan panduan daftar ulang.
4. **Persyaratan & Berkas Pendaftaran:** Checklist rapi yang mudah dibaca (Usia calon siswa sesuai ketentuan, Fotokopi Akta Kelahiran, Fotokopi Kartu Keluarga, Fotokopi KTP Orang Tua/Wali, Pas Foto terbaru, dll).
5. **FAQ (Pertanyaan yang Sering Diajukan — Accordion):** 5–6 pertanyaan penting bagi calon orang tua SDIT (misal: apakah anak harus sudah bisa membaca/mengaji sebelum masuk?, jam belajar harian, program tahfidz untuk pemula, apakah bisa survey lokasi dulu?, syarat siswa pindahan, dll).
6. **Blok CTA WhatsApp Kontekstual:** 2 kartu aksi berdampingan:
   - **Daftar & Minta Formulir PPDB** → membuka `https://wa.me/...` dengan teks pembuka otomatis (contoh: *"Assalamu'alaikum Admin SDIT Ulul Albab, saya ingin bertanya tentang PPDB dan meminta link formulir pendaftaran terbaru."*).
   - **Jadwalkan Kunjungan Sekolah** → membuka `https://wa.me/...` dengan teks pembuka otomatis (contoh: *"Assalamu'alaikum Admin SDIT Ulul Albab, saya ingin menjadwalkan kunjungan / survey sekolah."*).

---

## 4. Sistem Desain & Visual (Design System)

### Karakter Visual
- **Gaya:** Hangat & Modern Rapi (*Clean & Trustworthy*).
- **Nuansa Khas SDIT:** Sentuhan pola geometris Islami (SVG oktagram / bintang delapan super halus dengan opacity 3–5%) sebagai tekstur latar di Hero dan Banner CTA—memberi karakter Islami yang elegan tanpa kesan berat atau kuno.

### Palet Warna & Proporsi
| Peran | Proporsi | Kode Warna (Token) | Penggunaan |
|---|---|---|---|
| **Putih Cream (Latar Dominan)** | ~60% | `--bg-cream: #FFFBF5`<br>`--bg-cream-alt: #FDF3E7`<br>`--surface-white: #FFFFFF` | Latar halaman, selang-seling section hangat, dan kartu putih bersih. |
| **Hitam Charcoal (Teks & Struktur)** | ~20% | `--ink-900: #1C1917`<br>`--ink-700: #44403C`<br>`--ink-500: #78716C` | Judul tegas, teks isi kontras tinggi, tombol sekunder, dan banner kontras. |
| **Oranye Hangat (Primer/Brand)** | ~15% | `--orange-600: #EA580C`<br>`--orange-500: #F97316`<br>`--orange-100: #FFEDD5` | Tombol CTA utama, highlight kata kunci, ikon aktif, dan garis hierarki utama. |
| **Kuning Cerah (Aksen Kecil)** | ~5% | `--yellow-400: #FACC15`<br>`--yellow-100: #FEF9C3` | Badge *"PPDB Dibuka"*, bintang testimoni, garis aksen kecil, dan sorotan minor. |
| **Garis & Border Halus** | — | `--border-warm: #EFE3D4` | Garis tepi kartu, pemisah halus, dan garis bagan struktur. |
| **Aksen Khusus WhatsApp** | — | `--wa-green: #16A34A` | Khusus ikon/tombol floating WhatsApp agar langsung dikenali pengunjung. |

### Tipografi & Responsivitas
- **Font:** `Plus Jakarta Sans` (dari Google Fonts dengan `display=swap`, bobot `400, 500, 600, 700, 800`) + fallback sistem (`system-ui, -apple-system, 'Segoe UI', sans-serif`) agar tetap bagus saat dibuka offline.
- **Skala Responsif:** Menggunakan `clamp()` untuk judul hero & heading section agar mulus dari layar mobile (`360px`) hingga desktop lebar (`1440px`).
- **Mobile-First Breakpoints:** Mobile (`< 640px`), Tablet (`640px–1023px`), Desktop (`>= 1024px`).

---

## 5. Spesifikasi Animasi & Motion Ringan

Semua animasi dibangun dengan **CSS Transitions/Keyframes** + **Vanilla JS (`IntersectionObserver` & `requestAnimationFrame`)**, menggunakan properti ramah GPU (`transform`, `opacity`), serta wajib menghormati `@media (prefers-reduced-motion: reduce)`.

1. **Hero Dynamic Word Rotator:** Kata highlight pada headline berganti halus setiap ~3 detik dengan efek fade + geser vertikal ringan.
2. **Hero Floating Badges & Subtle Parallax:** 2 kartu info kecil di area visual hero melayang lembut (`@keyframes float`), ditambah gerakan parallax super tipis saat scroll di desktop (otomatis nonaktif di perangkat sentuh/mobile).
3. **Staggered Scroll Reveal:** Section dan kartu-kartu di dalamnya muncul bertahap (stagger 60–100ms) ketika memasuki viewport (hanya sekali tampil agar tidak mengganggu saat scroll naik-turun).
4. **Animated Stat Counters:** Angka pada Trust Bar menghitung naik halus saat blok terlihat pertama kali.
5. **Interactive Gallery Filter & Lightbox:** Filter kategori langsung menyaring item galeri dengan transisi muncul lembut; lightbox membuka/menutup dengan animasi zoom halus.
6. **Auto-Playing Testimonial Slider:** Bergeser otomatis setiap ~5 detik, otomatis *pause* saat kursor diarahkan (*hover*) atau saat pengguna mengklik navigasi manual.
7. **Smooth FAQ Accordion & Sticky Header:** Header menambah bayangan lembut dan latar cream transparan blur saat halaman di-scroll; item FAQ membuka-menutup dengan animasi tinggi halus.
8. **Micro-Interactions & Floating WA Pulse:** Kartu dan tombol memberi respon angkat halus saat hover; tombol floating WhatsApp memiliki cincin pulse tipis.

---

## 6. Arsitektur Teknis & Strategi Pengisian Data Dicicil

### Struktur Folder Proyek (`d:\Project\web-sdit-ululalbab\`)
```text
d:\Project\web-sdit-ululalbab\
├── docs/
│   └── PRD.md                  # Dokumen PRD ini
├── index.html                  # Halaman 1: Beranda (Landing Page)
├── profil.html                 # Halaman 2: Profil Sekolah & Struktur Organisasi
├── ppdb.html                   # Halaman 3: Informasi PPDB
├── css/
│   ├── tokens.css              # Design tokens (warna, font, radius, shadow, spacing)
│   ├── base.css                # Reset, tipografi, grid, tombol, navbar, footer, floating WA
│   └── pages.css               # Section Beranda, Bagan Org, Galeri+Lightbox, PPDB, animasi
├── js/
│   ├── data-sekolah.js         # PUSAT DATA (window.SCHOOL_DATA) — cukup edit file ini
│   ├── layout.js               # Render Navbar, Footer, Floating WA, helper URL WhatsApp
│   ├── pages.js                # Render konten dinamis ke index.html, profil.html, ppdb.html
│   └── animations.js           # Word rotator, scroll reveal, counter, slider, lightbox, accordion
├── assets/
│   └── images/
│       ├── hero-utama.jpg
│       ├── profil-sekolah.jpg
│       ├── kepala-sekolah.jpg
│       ├── pengurus-01.jpg ... # Pimpinan inti & struktural
│       ├── guru-01.jpg ...     # Wali kelas & guru Al-Qur'an
│       └── galeri-01.jpg ...   # Foto kegiatan & fasilitas
└── PANDUAN-EDIT-DATA.md        # Panduan singkat bahasa Indonesia cara ganti teks & foto
```

### Prinsip Pengelolaan Data (`js/data-sekolah.js`)
- Dimuat melalui tag `<script src="js/data-sekolah.js"></script>` yang mengisi `window.SCHOOL_DATA` (menghindari `fetch()` JSON agar 100% lancar saat dibuka via `file://` maupun hosting).
- Dilengkapi komentar bahasa Indonesia yang sangat jelas di setiap blok bagian (`IDENTITAS`, `WHATSAPP`, `STATISTIK`, `PROFIL`, `STRUKTUR ORGANISASI`, `PROGRAM & HARIAN`, `FASILITAS & GALERI`, `TESTIMONI`, `PPDB`).
- **Helper WhatsApp Terpusat:** Semua tombol WhatsApp di 3 halaman otomatis membaca nomor dari `SCHOOL_DATA.whatsapp.nomor` dan melakukan `encodeURIComponent()` pada pesan pembuka sesuai konteks tombolnya (`umum`, `ppdb`, `kunjungan`).

### Strategi Gambar Placeholder
- Mengunduh foto stok gratis yang relevan (anak belajar, mengaji/Al-Qur'an, kelas/sekolah, potret guru ramah) langsung ke `assets/images/` menggunakan skrip/unduhan HTTP standar (bukan AI image generation).
- Ukuran foto dijaga ringan agar cepat dimuat (hero lebar ~1200px, galeri ~800px, potret pengurus/guru ~400px), disertai `loading="lazy"` untuk gambar di bawah lipatan (*below the fold*).
- Setiap `<img>` memiliki fallback warna latar cream dan `alt` teks deskriptif yang rapi.

---

## 7. Hal yang Diserahkan ke Tahap Implementasi (Builder Calls)
Detail berikut boleh diputuskan langsung oleh builder tanpa perlu bertanya ulang, selama sesuai dengan prinsip di atas:
- Redaksi copywriting placeholder bahasa Indonesia yang hangat, natural, dan persuasif khas SDIT jaringan JSIT (tidak terasa kaku atau robotik).
- Pemilihan foto stok konkret yang relevan & sopan untuk diunduh ke `assets/images/` (serta verifikasi bahwa setiap file gambar valid dan dapat tampil).
- Desain logo monogram SVG sederhana sementara untuk "SDIT Ulul Albab" (dapat diganti dengan file `logo.png` / `logo.svg` asli lewat 1 baris di `data-sekolah.js`).
- Penyesuaian detail ukuran padding, breakpoint, dan timing animasi agar terasa nyaman di mobile maupun desktop.
- Contoh nama-nama placeholder realistis untuk pengurus, wali kelas, guru tahfidz, dan wali murid testimoni.

---

## 8. Kriteria Verifikasi (Acceptance Criteria)
Sebelum pekerjaan implementasi dinyatakan selesai, hal-hal berikut harus diverifikasi secara nyata:
1. **Buka Tanpa Error:** Ketiga halaman (`index.html`, `profil.html`, `ppdb.html`) berjalan tanpa error console, baik melalui server lokal maupun dibuka langsung lewat `file://`.
2. **Navigasi & Konversi Lengkap:** Semua link antar halaman, anchor link (`#program`, `#galeri`, `#kontak`), tombol *"Lihat Selengkapnya"*, dan seluruh tombol WhatsApp (dengan pesan otomatis yang sesuai konteks) mengarah ke tujuan yang tepat.
3. **Interaksi & Animasi Berfungsi:** Word rotator hero, scroll reveal, counter angka, filter kategori galeri + lightbox (klik, prev/next, Esc), slider testimoni (otomatis + manual + pause hover), accordion FAQ, dan drawer navigasi mobile semuanya berjalan mulus.
4. **Responsif Tanpa Overflow:** Diuji pada viewport desktop (`1280px`+) dan mobile (`375px`–`390px`), termasuk bagan Struktur Organisasi Kombinasi dan Google Maps embed—tidak ada elemen terpotong atau *horizontal scroll*.
5. **Data Benar-Benar Terpusat:** Mengubah nama sekolah atau nomor WhatsApp di `js/data-sekolah.js` langsung memperbarui tampilan di seluruh 3 halaman.
6. **Kepatuhan Batasan:** Tidak ada bagian/nominal biaya di halaman PPDB, tidak ada form input pendaftaran, dan semua gambar placeholder tersimpan lokal di `assets/images/` serta tampil utuh.
