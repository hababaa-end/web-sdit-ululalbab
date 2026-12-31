# Panduan Pages CMS & Deploy (SDIT Ulul Albab Kertosono)

Website ini sudah terintegrasi dengan **Pages CMS** (`https://pagescms.org`) — **tanpa database** dan **gratis**.

## Struktur File Data yang Diedit CMS
| Menu di Pages CMS | File di Repo | Isi yang Bisa Diubah |
| :--- | :--- | :--- |
| **Status & Jadwal PPDB** | `data/ppdb.json` | Tahun ajaran, badge status PPDB, jadwal & tanggal gelombang, alur, syarat, FAQ, & **upload brosur PDF** |
| **Galeri Foto Kegiatan** | `data/galeri.json` | Tambah, ganti, atau hapus foto galeri kegiatan & kategori |
| **Foto Utama, Program & Profil** | `data/sekolah.json` | Foto cover hero, kolase, identitas, 6 program unggulan, 4 fasilitas, 3 testimoni, struktur guru, kontak & nomor WA |

> `js/data-sekolah.js` tetap dipertahankan sebagai cadangan (*fallback*) apabila `index.html` dibuka langsung offline (`file://`). Saat diakses lewat web (GitHub Pages / Cloudflare Pages / Live Server), website otomatis membaca data terbaru dari folder `data/*.json`.

---

## Cara Menghubungkan ke Pages CMS (Cukup Sekali)
1. Buka **https://pagescms.org** dan login menggunakan akun **GitHub pemilik repo** (`hababaa-end`).
2. Izinkan akses ke repo `web-sdit-ululalbab`.
3. Pilih branch **`main`** (setelah branch `feat/pages-cms` di-merge ke `main`).
4. Pages CMS otomatis membaca file **`.pages.yml`** dan menampilkan 3 menu utama plus 3 folder media (**Foto Umum**, **Foto Pengurus & Guru**, **Dokumen Brosur PDF**).

## Cara Mengundang Admin Sekolah (Tanpa Akun GitHub!)
1. Di dashboard repo pada Pages CMS, buka menu **Settings / Collaborators**.
2. Masukkan **alamat email admin sekolah** (misal `ululalbabkertosono@gmail.com`).
3. Admin sekolah cukup membuka link undangan di email → login via **kode/magic link email**, tanpa perlu membuat akun GitHub.
4. Setiap kali admin mengubah status PPDB, tanggal gelombang, atau mengganti foto lalu klik **Save**, Pages CMS otomatis menyimpan ke GitHub dan website ter-update dalam ±1 menit.

---

## Rekomendasi Hosting & Domain `.sch.id`
1. **Deploy ke Cloudflare Pages** (gratis, cepat di Indonesia, bandwidth unlimited):
   - Buka Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Pilih repo `web-sdit-ululalbab`, branch `main`, biarkan *Build command* kosong & *Build output directory* `/`.
2. **Sambungkan Domain `.sch.id`** (±Rp45.000–Rp60.000/tahun di Rumahweb / Jagoan Hosting / Hostinger):
   - Siapkan KTP Kepala Sekolah, Surat Permohonan berkop & stempel sekolah, serta Surat Kuasa (bila didaftarkan oleh pengelola IT).
   - Setelah domain aktif, masuk ke **Custom Domains** di Cloudflare Pages → ikuti petunjuk pengaturan DNS / *Nameserver* di registrar domain → HTTPS/SSL aktif otomatis.
