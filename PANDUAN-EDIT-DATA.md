# Panduan Mengedit Data & Foto Website SDIT Ulul Albab

Website ini dirancang **tanpa backend dan tanpa proses build** supaya Anda bisa mencicil penggantian teks dan foto asli sekolah secara bertahap dengan sangat mudah.

---

## 1. Cara Membuka Website Secara Lokal
Cukup klik dua kali file `index.html` (atau `profil.html` / `ppdb.html`) di File Explorer. Website langsung terbuka di browser tanpa perlu install Node.js atau server tambahan.

---

## 2. Mengubah Teks, Nomor WhatsApp, Guru & Jadwal PPDB
Seluruh teks dan data website dipusatkan pada **1 file saja**:

`js/data-sekolah.js`

Buka file tersebut menggunakan Notepad, VS Code, atau editor teks lainnya, lalu edit bagian yang sudah masuk datanya:

| Bagian di `js/data-sekolah.js` | Isi yang Bisa Diubah |
|---|---|
| `identitas` | Nama sekolah, tahun berdiri, NPSN, akreditasi, alamat, jam layanan, email, link Google Maps, media sosial, dan file logo. |
| `whatsapp` | Nomor WhatsApp admin (format `628...` tanpa `+` atau spasi) serta teks pesan pembuka otomatis (`umum`, `ppdb`, `kunjungan`). **Satu kali ubah otomatis memperbarui semua tombol WA di 3 halaman.** |
| `hero` | Badge atas, judul utama, daftar kata highlight yang berganti otomatis, deskripsi, dan 2 kartu info melayang. |
| `statistik` | 4 angka keunggulan di Trust Bar (tahun mengabdi, rasio guru–siswa, target hafalan, JSIT). |
| `profil` | Ringkasan Beranda, sejarah sekolah, visi, misi, 4 nilai karakter JSIT, dan sambutan Kepala Sekolah. |
| `strukturOrganisasi` | Bagan Pimpinan Inti (`tingkat1`, `tingkat2`, `tingkat3`) dan daftar `dewanGuru` (bisa ditambah atau dikurangi bebas). |
| `program` | Kartu program unggulan, daftar ekstrakurikuler, dan timeline *"Sehari Bersama Kami"*. |
| `fasilitas` & `galeri` | Daftar fasilitas dan foto galeri kegiatan (pastikan `kategori` tetap konsisten agar tab filter berjalan rapi). |
| `testimoni` | Kutipan, nama orang tua/alumni, dan keterangan kelas/angkatan. |
| `ppdb` | Tahun ajaran, status gelombang, jadwal gelombang, 4 langkah alur pendaftaran, checklist persyaratan, dan daftar FAQ. |

> **Tips Aman Saat Mengedit:** Jangan hapus tanda kutip (`"..."`) atau tanda koma (`,`) di akhir setiap baris. Jika teks di dalam kutip mengandung tanda petik tunggal (`'`), tidak masalah selama pembungkus luarnya memakai kutip ganda (`"`).

---

## 3. Mengganti Foto Placeholder dengan Foto Asli Sekolah
Seluruh foto tersimpan rapi di folder:

`assets/images/`

Cara tercepat mengganti foto **tanpa perlu mengubah kode**:
1. Siapkan foto asli sekolah (format `.jpg` atau `.png`, disarankan ukuran file di bawah 400 KB agar cepat dibuka di HP).
2. Ganti file yang ada di `assets/images/` dengan **nama file yang sama persis**:
   - `hero-utama.jpg` — Foto utama cerah full-bleed di bagian atas Beranda (disarankan rasio lanskap lebar 16:10, lebar ±1400px).
   - `hero-mini.jpg` — Foto preview mini di pojok kanan bawah Hero (lanskap 16:10).
   - `profil-collage-1.jpg` & `profil-collage-2.jpg` — 2 foto kolase miring di bagian Preview Profil Beranda.
   - `profil-sekolah.jpg` — Foto gedung / ruang kelas di halaman Profil (lanskap 16:10, lebar ±900px).
   - `kepala-sekolah.jpg` — Potret Kepala Sekolah (lebar ±450px).
   - `pengurus-01.jpg` s.d. `pengurus-06.jpg` — Potret pengurus yayasan, komite, waka, dan tata usaha (persegi/potret ±400px).
   - `guru-01.jpg` s.d. `guru-06.jpg` — Potret wali kelas & guru Al-Qur'an (persegi/potret ±400px).
   - `program-01.jpg` s.d. `program-06.jpg` — Foto untuk 6 kartu Program Unggulan (lanskap 16:10).
   - `alur-01.jpg` s.d. `alur-05.jpg` — Foto untuk 5 sesi waktu di Alur Kegiatan *"Sehari Bersama Kami"*.
   - `fasilitas-01.jpg` s.d. `fasilitas-06.jpg` — Foto untuk 6 kartu Fasilitas Sekolah (lanskap 4:3).
   - `galeri-01.jpg` s.d. `galeri-08.jpg` — Foto kegiatan & fasilitas di Galeri (lanskap 4:3, lebar ±800px).
   - `testimoni-01.jpg` s.d. `testimoni-04.jpg` — Foto avatar wali murid/alumni pada bagian Testimoni.
3. Muat ulang (*refresh*) browser — foto baru langsung tampil.

### Mengganti Logo Monogram Bawaan dengan Logo Asli
1. Simpan file logo sekolah di `assets/images/logo-ululalbab.png` (atau `.svg`).
2. Buka `js/data-sekolah.js`, cari baris `logoGambar: ""` di bagian `identitas`, lalu ubah menjadi:
   ```js
   logoGambar: "assets/images/logo-ululalbab.png",
   ```
3. Logo di Navbar dan Footer seluruh 3 halaman akan otomatis berganti.

---

## 4. Mengganti Peta Google Maps
1. Buka [Google Maps](https://maps.google.com) dan cari lokasi sekolah Anda.
2. Klik **Bagikan (Share)** → pilih tab **Sematkan Peta (Embed a map)** → klik **Salin HTML**.
3. Ambil hanya URL di dalam `src="..."` (yang diawali `https://www.google.com/maps/embed?pb=...`), lalu tempel ke properti `googleMapsEmbed` di `js/data-sekolah.js`.
4. Tempel juga tautan share biasa ke `googleMapsLink` untuk tombol *"Buka di Google Maps"*.

---

## 5. Saat Siap Dipublikasikan (Hosting Gratis/Statis)
Setelah seluruh data dan foto asli lengkap, Anda cukup mengunggah seluruh isi folder `web-sdit-ululalbab` ini ke **GitHub Pages, Netlify, Cloudflare Pages, Vercel, atau cPanel hosting biasa**. Tidak perlu langkah build apa pun.
