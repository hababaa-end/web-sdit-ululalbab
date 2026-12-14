/**
 * ============================================================================
 * DYNAMIC PAGE RENDERER — SDIT ULUL ALBAB
 * Membaca window.SCHOOL_DATA dan merender isi Beranda, Profil, atau PPDB.
 * ============================================================================
 */

(function () {
  function initPage() {
    const data = window.SCHOOL_DATA;
    const site = window.SchoolSite;
    if (!data || !site) return;

    const page = document.body.dataset.page || "beranda";
    site.renderLayout(page);

    const root = document.getElementById("page-root");
    if (!root) return;

    if (page === "beranda") {
      root.innerHTML = renderBeranda(data, site);
    } else if (page === "profil") {
      root.innerHTML = renderProfil(data, site);
    } else if (page === "ppdb") {
      root.innerHTML = renderPpdb(data, site);
    }

    if (window.SchoolAnimations && typeof window.SchoolAnimations.initAll === "function") {
      window.SchoolAnimations.initAll();
    }
  }

  /* ==========================================================================
   * HALAMAN 1: BERANDA (index.html)
   * ========================================================================== */
  function renderBeranda(data, site) {
    const esc = site.escapeHtml;
    const icon = site.getIcon;
    const waUrl = site.buildWhatsAppUrl;
    const hero = data.hero;
    const profil = data.profil;
    const kepsek = profil.kepalaSekolah;
    const pimpinan = data.strukturOrganisasi.tingkat3;
    const galeri = data.galeri;
    const kategoriGaleri = ["Semua"].concat(
      Array.from(new Set(galeri.map(function (g) { return g.kategori; })))
    );

    return (
      /* 1. HERO SECTION */
      '<section class="hero">' +
      '  <div class="container hero-grid">' +
      '    <div class="hero-content reveal">' +
      '      <span class="badge badge--yellow"><span class="badge-dot"></span>' + esc(hero.badge) + "</span>" +
      '      <h1 class="hero-title">' +
      esc(hero.judulSebelum) + " " +
      '        <span class="hero-rotator-wrap">' +
      '          <span class="hero-rotator-word" id="hero-rotator" aria-live="polite">' + esc(hero.kataHighlight[0]) + "</span>" +
      "        </span>" +
      "      </h1>" +
      '      <p class="hero-desc">' + esc(hero.deskripsi) + "</p>" +
      '      <div class="hero-actions">' +
      '        <a href="' + esc(hero.ctaUtamaLink) + '" class="btn btn--primary btn--lg">' + esc(hero.ctaUtamaLabel) + " " + icon("arrowRight") + "</a>" +
      '        <a href="' + waUrl("umum") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--lg">' + icon("whatsapp") + " " + esc(hero.ctaSekunderLabel) + "</a>" +
      "      </div>" +
      "    </div>" +
      '    <div class="hero-visual reveal" style="--reveal-delay:120ms">' +
      '      <div class="hero-photo-frame">' +
      '        <img src="' + esc(hero.gambar) + '" alt="' + esc(hero.gambarAlt) + '" width="800" height="600" fetchpriority="high">' +
      "      </div>" +
      '      <div class="hero-float-grid">' +
      hero.badgeMelayang
        .map(function (b, idx) {
          return (
            '<div class="hero-float-card hero-float-card--' + idx + '" data-parallax="' + (idx === 0 ? "14" : "-12") + '">' +
            '  <div class="hero-float-icon">' + icon(b.ikon) + "</div>" +
            '  <div>' +
            '    <div class="hero-float-title">' + esc(b.judul) + "</div>" +
            '    <div class="hero-float-sub">' + esc(b.sub) + "</div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 2. TRUST BAR / ANGKA KEUNGGULAN */
      '<section class="trust-section" aria-label="Ringkasan keunggulan sekolah">' +
      '  <div class="container trust-grid">' +
      data.statistik
        .map(function (s, idx) {
          return (
            '<div class="trust-item reveal" style="--reveal-delay:' + idx * 70 + 'ms">' +
            '  <div class="trust-value" data-counter data-target="' + esc(s.angka) + '" data-prefix="' + esc(s.prefix) + '" data-suffix="' + esc(s.suffix) + '">' +
            esc(s.prefix) + esc(s.angka) + esc(s.suffix) +
            "  </div>" +
            '  <div class="trust-label">' + esc(s.label) + "</div>" +
            '  <div class="trust-sub">' + esc(s.sub) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "  </div>" +
      "</section>" +

      /* 3. PREVIEW PROFIL & STRUKTUR ORGANISASI */
      '<section class="section" id="profil-preview">' +
      '  <div class="container profile-preview-grid">' +
      '    <div class="reveal">' +
      '      <div class="section-eyebrow">Mengenal ' + esc(data.identitas.nama) + "</div>" +
      '      <h2 class="section-title">Sekolah kecil yang akrab, terarah, dan tergabung dalam jaringan JSIT</h2>' +
      '      <p class="section-desc">' + esc(profil.ringkasanBeranda) + "</p>" +
      '      <div class="kepsek-mini-card">' +
      '        <img class="kepsek-mini-avatar" src="' + esc(kepsek.foto) + '" alt="' + esc(kepsek.nama) + '" loading="lazy" width="76" height="76">' +
      '        <div>' +
      '          <p class="kepsek-mini-quote">&ldquo;' + esc(kepsek.kutipanSingkat) + '&rdquo;</p>' +
      '          <div class="kepsek-mini-meta">' + esc(kepsek.nama) + "<span>" + esc(kepsek.jabatan) + "</span></div>" +
      "        </div>" +
      "      </div>" +
      '      <div class="profile-preview-actions">' +
      '        <a href="profil.html" class="btn btn--secondary">Lihat Profil & Struktur Lengkap ' + icon("arrowRight") + "</a>" +
      "      </div>" +
      "    </div>" +
      '    <div class="leaders-preview-box reveal" style="--reveal-delay:120ms">' +
      '      <div class="leaders-preview-head">' +
      '        <div>' +
      '          <div class="leaders-preview-title">Jajaran Pimpinan Inti Sekolah</div>' +
      '          <div class="trust-sub">Struktur lengkap & dewan guru tersedia di halaman Profil</div>' +
      "        </div>" +
      '        <span class="badge badge--orange">Berdiri ' + esc(data.identitas.tahunBerdiri) + "</span>" +
      "      </div>" +
      '      <div class="leaders-mini-grid">' +
      pimpinan
        .slice(0, 4)
        .map(function (p) {
          return (
            '<div class="leader-mini-item">' +
            '  <img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '" loading="lazy" width="52" height="52">' +
            '  <div>' +
            '    <div class="leader-mini-name">' + esc(p.nama) + "</div>" +
            '    <div class="leader-mini-role">' + esc(p.jabatan) + "</div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "      </div>" +
      '      <div style="margin-top:20px; padding-top:16px; border-top:1px solid var(--border-warm); display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">' +
      '        <span style="font-size:0.84375rem; color:var(--ink-500);">Lihat bagan struktur organisasi & daftar wali kelas</span>' +
      '        <a href="profil.html#struktur" class="btn btn--outline btn--sm">Selengkapnya ' + icon("arrowRight") + "</a>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 4. PROGRAM & KEUNGGULAN SDIT + EKSTRAKURIKULER + SEHARI BERSAMA KAMI */
      '<section class="section section--alt" id="program">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Program & Keunggulan SDIT</div>' +
      '      <h2 class="section-title">Memadukan pembinaan Al-Qur\'an, adab harian, dan belajar aktif</h2>' +
      '      <p class="section-desc">Setiap program dirancang agar ananda tumbuh mencintai Al-Qur\'an, beribadah dengan sadar, dan tetap menikmati masa belajar sekolah dasar dengan gembira.</p>' +
      "    </div>" +
      '    <div class="card-grid-3">' +
      data.program.unggulan
        .map(function (item, idx) {
          return (
            '<article class="feature-card reveal" style="--reveal-delay:' + (idx % 3) * 80 + 'ms">' +
            '  <div class="icon-box">' + icon(item.ikon) + "</div>" +
            '  <h3 class="feature-card-title">' + esc(item.judul) + "</h3>" +
            '  <p class="feature-card-desc">' + esc(item.deskripsi) + "</p>" +
            "</article>"
          );
        })
        .join("") +
      "    </div>" +

      '    <div class="subblock reveal">' +
      '      <div class="subblock-head">' +
      '        <h3 class="subblock-title">Ekstrakurikuler & Pengembangan Bakat</h3>' +
      '        <p class="subblock-desc">Wadah melatih keberanian, fisik yang bugar, serta kecintaan ananda pada keterampilan positif.</p>' +
      "      </div>" +
      '      <div class="ekskul-grid">' +
      data.program.ekstrakurikuler
        .map(function (ex) {
          return (
            '<div class="ekskul-item">' +
            '  <div class="ekskul-icon">' + icon(ex.ikon) + "</div>" +
            '  <div>' +
            '    <div class="ekskul-name">' + esc(ex.nama) + "</div>" +
            '    <div class="ekskul-note">' + esc(ex.jadwal) + "</div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "      </div>" +
      "    </div>" +

      '    <div class="daily-box reveal">' +
      '      <div class="section-eyebrow">Sehari Bersama Kami</div>' +
      '      <h3 class="subblock-title">Alur kegiatan siswa dari pagi hingga waktu pulang</h3>' +
      '      <p class="subblock-desc" style="margin-top:6px;">Gambaran rutinitas harian ananda di ' + esc(data.identitas.nama) + " yang seimbang antara ibadah, belajar, dan bermain.</p>" +
      '      <ol class="timeline-list">' +
      data.program.sehariBersamaKami
        .map(function (step) {
          return (
            '<li class="timeline-item">' +
            '  <span class="timeline-time">' + esc(step.waktu) + "</span>" +
            '  <div>' +
            '    <div class="timeline-title">' + esc(step.judul) + "</div>" +
            '    <p class="timeline-desc">' + esc(step.deskripsi) + "</p>" +
            "  </div>" +
            "</li>"
          );
        })
        .join("") +
      "      </ol>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 5. FASILITAS & GALERI KEGIATAN */
      '<section class="section" id="galeri">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Fasilitas & Galeri Kegiatan</div>' +
      '      <h2 class="section-title">Lingkungan belajar yang rapi, aman, dan hangat untuk anak</h2>' +
      '      <p class="section-desc">Cuplikan fasilitas pendukung serta potret kegiatan mengaji, belajar di kelas, dan ekstrakurikuler di sekolah kami.</p>' +
      "    </div>" +
      '    <div class="facility-grid">' +
      data.fasilitas
        .map(function (fas, idx) {
          return (
            '<div class="facility-card reveal" style="--reveal-delay:' + (idx % 3) * 60 + 'ms">' +
            '  <div class="icon-box">' + icon(fas.ikon) + "</div>" +
            '  <div>' +
            '    <div class="facility-name">' + esc(fas.nama) + "</div>" +
            '    <p class="facility-desc">' + esc(fas.keterangan) + "</p>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "    </div>" +

      '    <div class="filter-tabs" role="tablist" aria-label="Filter kategori galeri" id="gallery-filters">' +
      kategoriGaleri
        .map(function (kat, idx) {
          return (
            '<button type="button" class="filter-tab' + (idx === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '" data-gallery-filter="' + esc(kat) + '">' +
            esc(kat) +
            "</button>"
          );
        })
        .join("") +
      "    </div>" +

      '    <div class="gallery-grid" id="gallery-grid">' +
      galeri
        .map(function (item, idx) {
          return (
            '<button type="button" class="gallery-card reveal" style="--reveal-delay:' + (idx % 4) * 60 + 'ms" data-gallery-item data-category="' + esc(item.kategori) + '" data-index="' + idx + '" aria-label="Lihat foto ' + esc(item.judul) + '">' +
            '  <div class="gallery-thumb">' +
            '    <img src="' + esc(item.gambar) + '" alt="' + esc(item.judul) + '" loading="lazy" width="400" height="300">' +
            "  </div>" +
            '  <div class="gallery-meta">' +
            '    <div class="gallery-cat">' + esc(item.kategori) + "</div>" +
            '    <div class="gallery-title">' + esc(item.judul) + "</div>" +
            "  </div>" +
            "</button>"
          );
        })
        .join("") +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 6. TESTIMONI ORANG TUA & ALUMNI */
      '<section class="section section--alt" id="testimoni">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Kata Orang Tua & Alumni</div>' +
      '      <h2 class="section-title">Kepercayaan keluarga yang bertumbuh bersama kami</h2>' +
      '      <p class="section-desc">Cerita singkat para ayah dan bunda yang mempercayakan pendidikan dasar ananda di ' + esc(data.identitas.nama) + ".</p>" +
      "    </div>" +
      '    <div class="testimonial-wrap reveal" id="testimonial-slider">' +
      '      <div class="testimonial-viewport">' +
      '        <div class="testimonial-track" id="testimonial-track">' +
      data.testimoni
        .map(function (t) {
          const starsHtml = Array(t.bintang || 5).fill(icon("star")).join("");
          return (
            '<div class="testimonial-slide">' +
            '  <article class="testimonial-card">' +
            '    <div class="stars" aria-label="Rating ' + esc(t.bintang || 5) + ' dari 5 bintang">' + starsHtml + "</div>" +
            '    <p class="testimonial-quote">&ldquo;' + esc(t.kutipan) + '&rdquo;</p>' +
            '    <div class="testimonial-author">' +
            '      <div class="testimonial-name">' + esc(t.nama) + "</div>" +
            '      <div class="testimonial-role">' + esc(t.peran) + "</div>" +
            "    </div>" +
            "  </article>" +
            "</div>"
          );
        })
        .join("") +
      "        </div>" +
      "      </div>" +
      '      <div class="slider-controls">' +
      '        <div class="slider-dots" id="testimonial-dots" role="tablist" aria-label="Pilih slide testimoni"></div>' +
      '        <div class="slider-arrows">' +
      '          <button type="button" class="slider-btn" id="testimonial-prev" aria-label="Testimoni sebelumnya">' + icon("chevronLeft") + "</button>" +
      '          <button type="button" class="slider-btn" id="testimonial-next" aria-label="Testimoni berikutnya">' + icon("chevronRight") + "</button>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 7. PREVIEW PPDB BANNER */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="cta-banner reveal">' +
      '      <div class="cta-banner-grid">' +
      '        <div>' +
      '          <span class="badge badge--yellow"><span class="badge-dot"></span>PPDB ' + esc(data.ppdb.tahunAjaran) + " • " + esc(data.ppdb.statusBadge) + "</span>" +
      '          <h2 class="cta-banner-title">Siap mengenal ' + esc(data.identitas.nama) + " lebih dekat untuk buah hati Anda?</h2>" +
      '          <p class="cta-banner-desc">' + esc(data.ppdb.ringkasanBeranda) + "</p>" +
      "        </div>" +
      '        <div class="cta-banner-actions">' +
      '          <a href="ppdb.html" class="btn btn--primary btn--lg">Lihat Info PPDB Selengkapnya ' + icon("arrowRight") + "</a>" +
      '          <a href="' + waUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--lg">' + icon("whatsapp") + " Chat Admin PPDB via WA</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 8. KONTAK & LOKASI */
      '<section class="section section--alt" id="kontak">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Kontak & Lokasi</div>' +
      '      <h2 class="section-title">Silakan berkunjung atau hubungi admin sekolah kami</h2>' +
      '      <p class="section-desc">Kami terbuka untuk kunjungan orang tua agar ayah dan bunda dapat melihat langsung lingkungan kelas serta berdiskusi santai.</p>' +
      "    </div>" +
      '    <div class="contact-grid">' +
      '      <div class="contact-card reveal">' +
      '        <div class="contact-list">' +
      '          <div class="contact-row">' +
      '            <div class="icon-box">' + icon("mapPin") + "</div>" +
      '            <div><div class="contact-label">Alamat Sekolah</div><div class="contact-value">' + esc(data.identitas.alamat) + "</div></div>" +
      "          </div>" +
      '          <div class="contact-row">' +
      '            <div class="icon-box">' + icon("clock") + "</div>" +
      '            <div><div class="contact-label">Jam Layanan</div><div class="contact-value">' + esc(data.identitas.jamLayanan) + "</div></div>" +
      "          </div>" +
      '          <div class="contact-row">' +
      '            <div class="icon-box">' + icon("whatsapp") + "</div>" +
      '            <div><div class="contact-label">WhatsApp Admin</div><div class="contact-value"><a href="' + waUrl("umum") + '" target="_blank" rel="noopener noreferrer">' + esc(data.whatsapp.nomorTampil) + " (" + esc(data.whatsapp.namaAdmin) + ")</a></div></div>" +
      "          </div>" +
      '          <div class="contact-row">' +
      '            <div class="icon-box">' + icon("mail") + "</div>" +
      '            <div><div class="contact-label">Email & Media Sosial</div><div class="contact-value">' + esc(data.identitas.email) + " • " + esc(data.identitas.sosialMedia.instagramHandle) + "</div></div>" +
      "          </div>" +
      "        </div>" +
      '        <div class="hero-actions" style="margin-top:auto;">' +
      '          <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--wa">' + icon("whatsapp") + " Jadwalkan Kunjungan</a>" +
      '          <a href="ppdb.html" class="btn btn--outline">Alur Pendaftaran</a>' +
      "        </div>" +
      "      </div>" +
      '      <div class="map-card reveal" style="--reveal-delay:100ms">' +
      '        <iframe class="map-frame" title="Peta Lokasi ' + esc(data.identitas.nama) + '" src="' + esc(data.identitas.googleMapsEmbed) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '        <div class="map-footer">' +
      "          <span>" + esc(data.identitas.alamatSingkat) + "</span>" +
      '          <a href="' + esc(data.identitas.googleMapsLink) + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">Buka di Google Maps ' + icon("arrowRight") + "</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* LIGHTBOX MODAL GALERI */
      '<div class="lightbox" id="gallery-lightbox" role="dialog" aria-modal="true" aria-hidden="true" aria-labelledby="lightbox-title">' +
      '  <div class="lightbox-dialog">' +
      '    <button type="button" class="lightbox-close" id="lightbox-close" aria-label="Tutup tampilan foto">' + icon("close") + "</button>" +
      '    <div class="lightbox-media">' +
      '      <button type="button" class="lightbox-nav lightbox-nav--prev" id="lightbox-prev" aria-label="Foto sebelumnya">' + icon("chevronLeft") + "</button>" +
      '      <img id="lightbox-img" src="' + esc(galeri[0] ? galeri[0].gambar : "") + '" alt="">' +
      '      <button type="button" class="lightbox-nav lightbox-nav--next" id="lightbox-next" aria-label="Foto berikutnya">' + icon("chevronRight") + "</button>" +
      "    </div>" +
      '    <div class="lightbox-body">' +
      '      <div class="lightbox-top-row">' +
      '        <span class="gallery-cat" id="lightbox-cat"></span>' +
      '        <span class="lightbox-counter" id="lightbox-counter"></span>' +
      "      </div>" +
      '      <h3 class="lightbox-title" id="lightbox-title"></h3>' +
      '      <p class="lightbox-desc" id="lightbox-desc"></p>' +
      "    </div>" +
      "  </div>" +
      "</div>"
    );
  }

  /* ==========================================================================
   * HALAMAN 2: PROFIL SEKOLAH & STRUKTUR ORGANISASI (profil.html)
   * ========================================================================== */
  function renderProfil(data, site) {
    const esc = site.escapeHtml;
    const icon = site.getIcon;
    const waUrl = site.buildWhatsAppUrl;
    const id = data.identitas;
    const profil = data.profil;
    const kepsek = profil.kepalaSekolah;
    const org = data.strukturOrganisasi;
    const kategoriGuru = ["Semua"].concat(
      Array.from(new Set(org.dewanGuru.map(function (g) { return g.kategori; })))
    );

    return (
      /* 1. PAGE HEADER */
      '<section class="page-header">' +
      '  <div class="container">' +
      '    <nav class="breadcrumb" aria-label="Breadcrumb">' +
      '      <a href="index.html">Beranda</a>' +
      '      <span aria-hidden="true">/</span>' +
      "      <span>Profil & Struktur Organisasi</span>" +
      "    </nav>" +
      '    <span class="badge badge--yellow"><span class="badge-dot"></span>' + esc(id.subNama) + "</span>" +
      '    <h1 class="page-title">Profil Sekolah & Struktur Organisasi ' + esc(id.nama) + "</h1>" +
      '    <p class="page-lead">Mengenal lebih dekat perjalanan satu dekade kami, visi-misi pendidikan Islam terpadu, serta jajaran pimpinan dan guru yang mendampingi ananda setiap hari.</p>' +
      "  </div>" +
      "</section>" +

      /* 2. SEJARAH & IDENTITAS SEKOLAH */
      '<section class="section">' +
      '  <div class="container history-grid">' +
      '    <div class="reveal">' +
      '      <div class="section-eyebrow">Sejarah & Jati Diri</div>' +
      '      <h2 class="section-title">Tumbuh tenang dan hangat selama lebih dari 10 tahun</h2>' +
      '      <div class="prose-stack" style="margin-top:20px;">' +
      profil.sejarah.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "      </div>" +
      "    </div>" +
      '    <div class="school-photo-card reveal" style="--reveal-delay:100ms">' +
      '      <img src="' + esc(profil.gambarGedung) + '" alt="' + esc(profil.gambarGedungAlt) + '" width="720" height="450">' +
      '      <div class="identity-box">' +
      '        <h3 class="identity-title">Ringkasan Identitas Sekolah</h3>' +
      '        <dl class="identity-list">' +
      '          <div class="identity-row"><dt class="identity-key">Nama Sekolah</dt><dd class="identity-val">' + esc(id.nama) + "</dd></div>" +
      '          <div class="identity-row"><dt class="identity-key">Afiliasi Jaringan</dt><dd class="identity-val">' + esc(id.badgeSingkat) + "</dd></div>" +
      '          <div class="identity-row"><dt class="identity-key">Tahun Berdiri</dt><dd class="identity-val">' + esc(id.tahunBerdiri) + "</dd></div>" +
      '          <div class="identity-row"><dt class="identity-key">NPSN</dt><dd class="identity-val">' + esc(id.npsn) + "</dd></div>" +
      '          <div class="identity-row"><dt class="identity-key">Akreditasi</dt><dd class="identity-val">' + esc(id.akreditasi) + "</dd></div>" +
      '          <div class="identity-row"><dt class="identity-key">Alamat</dt><dd class="identity-val">' + esc(id.alamatSingkat) + "</dd></div>" +
      "        </dl>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 3. VISI, MISI & NILAI JSIT */
      '<section class="section section--alt">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Visi, Misi & Nilai Karakter JSIT</div>' +
      '      <h2 class="section-title">Arah pembinaan generasi Qur\'ani yang seimbang</h2>' +
      "    </div>" +
      '    <div class="visi-misi-grid">' +
      '      <div class="visi-card reveal">' +
      '        <div class="visi-card-label">Visi Sekolah</div>' +
      '        <p class="visi-card-text">&ldquo;' + esc(profil.visi) + '&rdquo;</p>' +
      "      </div>" +
      '      <div class="misi-card reveal" style="--reveal-delay:100ms">' +
      '        <h3 class="subblock-title">Misi Kami</h3>' +
      '        <ul class="misi-list">' +
      profil.misi
        .map(function (m) {
          return (
            '<li class="misi-item">' +
            '  <span class="misi-check">' + icon("check") + "</span>" +
            "  <span>" + esc(m) + "</span>" +
            "</li>"
          );
        })
        .join("") +
      "        </ul>" +
      "      </div>" +
      "    </div>" +

      '    <div class="jsit-grid">' +
      profil.nilaiJsit
        .map(function (n, idx) {
          return (
            '<article class="jsit-card reveal" style="--reveal-delay:' + idx * 70 + 'ms">' +
            '  <div class="icon-box">' + icon(n.ikon) + "</div>" +
            '  <h3 class="feature-card-title" style="margin-top:6px;">' + esc(n.judul) + "</h3>" +
            '  <div class="jsit-sub">' + esc(n.sub) + "</div>" +
            '  <p class="feature-card-desc">' + esc(n.deskripsi) + "</p>" +
            "</article>"
          );
        })
        .join("") +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 4. SAMBUTAN KEPALA SEKOLAH */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="kepsek-full reveal">' +
      '      <div class="kepsek-portrait-box">' +
      '        <img class="kepsek-portrait" src="' + esc(kepsek.foto) + '" alt="' + esc(kepsek.nama) + '" loading="lazy" width="280" height="308">' +
      '        <div>' +
      '          <div class="kepsek-name">' + esc(kepsek.nama) + "</div>" +
      '          <div class="kepsek-role">' + esc(kepsek.jabatan) + "</div>" +
      "        </div>" +
      "      </div>" +
      '      <div>' +
      '        <div class="section-eyebrow">Sambutan Kepala Sekolah</div>' +
      '        <h2 class="section-title">Bersama orang tua mengawal masa emas ananda</h2>' +
      '        <div class="prose-stack" style="margin-top:18px;">' +
      kepsek.sambutan.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 5. STRUKTUR ORGANISASI KOMBINASI (BAGAN + GRID DEWAN GURU) */
      '<section class="section section--alt" id="struktur">' +
      '  <div class="container">' +
      '    <div class="section-head section-head--center reveal">' +
      '      <div class="section-eyebrow">Struktur Organisasi Sekolah</div>' +
      '      <h2 class="section-title">Bagan Pimpinan Inti & Dewan Guru ' + esc(id.nama) + "</h2>" +
      '      <p class="section-desc">Tata kelola yang tertib dan pendidik yang hangat untuk mendampingi proses belajar serta hafalan Al-Qur\'an siswa setiap hari.</p>' +
      "    </div>" +

      /* Bagian A: Bagan Hierarki Ringkas Pimpinan Inti */
      '    <div class="org-chart reveal" aria-label="Bagan hierarki pimpinan inti sekolah">' +
      '      <div class="org-tier">' +
      '        <span class="org-tier-label">Pembina Yayasan & Komite Sekolah</span>' +
      '        <div class="org-row-top">' +
      org.tingkat1
        .map(function (p) {
          return (
            '<div class="org-card">' +
            '  <img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '" loading="lazy" width="58" height="58">' +
            '  <div>' +
            '    <div class="org-card-role">' + esc(p.jabatan) + "</div>" +
            '    <div class="org-card-name">' + esc(p.nama) + "</div>" +
            '    <div class="org-card-note">' + esc(p.keterangan) + "</div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "        </div>" +
      "      </div>" +

      '      <div class="org-connector" aria-hidden="true"></div>' +

      '      <div class="org-tier">' +
      '        <span class="org-tier-label">Pimpinan Sekolah</span>' +
      '        <div class="org-row-mid">' +
      '          <div class="org-card org-card--lead">' +
      '            <img src="' + esc(org.tingkat2.foto) + '" alt="' + esc(org.tingkat2.nama) + '" loading="lazy" width="58" height="58">' +
      '            <div>' +
      '              <div class="org-card-role">' + esc(org.tingkat2.jabatan) + "</div>" +
      '              <div class="org-card-name">' + esc(org.tingkat2.nama) + "</div>" +
      '              <div class="org-card-note">' + esc(org.tingkat2.keterangan) + "</div>" +
      "            </div>" +
      "          </div>" +
      "        </div>" +
      "      </div>" +

      '      <div class="org-connector" aria-hidden="true"></div>' +

      '      <div class="org-tier">' +
      '        <span class="org-tier-label">Wakil Kepala Sekolah & Administrasi</span>' +
      '        <div class="org-row-bottom">' +
      org.tingkat3
        .map(function (p) {
          return (
            '<div class="org-card org-card--vertical">' +
            '  <img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '" loading="lazy" width="68" height="68">' +
            '  <div>' +
            '    <div class="org-card-role">' + esc(p.jabatan) + "</div>" +
            '    <div class="org-card-name">' + esc(p.nama) + "</div>" +
            '    <div class="org-card-note">' + esc(p.keterangan) + "</div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "        </div>" +
      "      </div>" +
      "    </div>" +

      /* Bagian B: Grid Kartu Dewan Guru & Staf */
      '    <div class="subblock" style="margin-top:64px;">' +
      '      <div class="subblock-head reveal">' +
      '        <h3 class="subblock-title">Dewan Guru, Wali Kelas & Pembimbing Al-Qur\'an</h3>' +
      '        <p class="subblock-desc">Kenali para ustadz dan ustadzah yang mendampingi proses belajar harian di kelas maupun halaqah Al-Qur\'an.</p>' +
      "      </div>" +
      '      <div class="filter-tabs" role="tablist" aria-label="Filter kategori guru" id="teacher-filters">' +
      kategoriGuru
        .map(function (kat, idx) {
          return (
            '<button type="button" class="filter-tab' + (idx === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '" data-teacher-filter="' + esc(kat) + '">' +
            esc(kat) +
            "</button>"
          );
        })
        .join("") +
      "      </div>" +
      '      <div class="teachers-grid" id="teachers-grid">' +
      org.dewanGuru
        .map(function (g, idx) {
          return (
            '<article class="teacher-card reveal" style="--reveal-delay:' + (idx % 3) * 60 + 'ms" data-teacher-item data-category="' + esc(g.kategori) + '">' +
            '  <img src="' + esc(g.foto) + '" alt="' + esc(g.nama) + '" loading="lazy" width="72" height="72">' +
            '  <div>' +
            '    <span class="teacher-cat">' + esc(g.kategori) + "</span>" +
            '    <h4 class="teacher-name">' + esc(g.nama) + "</h4>" +
            '    <div class="teacher-role">' + esc(g.jabatan) + "</div>" +
            '    <p class="teacher-note">' + esc(g.keterangan) + "</p>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("") +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 6. BANNER PENUTUP */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="cta-banner reveal">' +
      '      <div class="cta-banner-grid">' +
      '        <div>' +
      '          <span class="badge badge--yellow"><span class="badge-dot"></span>PPDB ' + esc(data.ppdb.tahunAjaran) + "</span>" +
      '          <h2 class="cta-banner-title">Ingin berkunjung langsung dan berkenalan dengan tim guru kami?</h2>' +
      '          <p class="cta-banner-desc">Ayah dan bunda dapat membaca alur pendaftaran PPDB atau langsung menjadwalkan kunjungan santai ke sekolah bersama admin kami.</p>' +
      "        </div>" +
      '        <div class="cta-banner-actions">' +
      '          <a href="ppdb.html" class="btn btn--primary btn--lg">Lihat Info PPDB ' + icon("arrowRight") + "</a>" +
      '          <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--lg">' + icon("whatsapp") + " Jadwalkan Kunjungan</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>"
    );
  }

  /* ==========================================================================
   * HALAMAN 3: INFORMASI PPDB (ppdb.html)
   * CATATAN KERAS: Tanpa bahasan/tabel biaya dan tanpa form input pendaftaran.
   * ========================================================================== */
  function renderPpdb(data, site) {
    const esc = site.escapeHtml;
    const icon = site.getIcon;
    const waUrl = site.buildWhatsAppUrl;
    const ppdb = data.ppdb;

    return (
      /* 1. PAGE HEADER & STATUS PPDB */
      '<section class="page-header">' +
      '  <div class="container">' +
      '    <nav class="breadcrumb" aria-label="Breadcrumb">' +
      '      <a href="index.html">Beranda</a>' +
      '      <span aria-hidden="true">/</span>' +
      "      <span>PPDB</span>" +
      "    </nav>" +
      '    <span class="badge badge--yellow"><span class="badge-dot"></span>Tahun Ajaran ' + esc(ppdb.tahunAjaran) + " • " + esc(ppdb.statusBadge) + "</span>" +
      '    <h1 class="page-title">' + esc(ppdb.judulHalaman) + " " + esc(data.identitas.nama) + "</h1>" +
      '    <p class="page-lead">' + esc(ppdb.subjudulHalaman) + "</p>" +
      '    <div class="page-header-actions">' +
      '      <a href="' + waUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--lg">' + icon("whatsapp") + " Daftar / Minta Link Formulir via WA</a>" +
      '      <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--lg">' + icon("calendar") + " Jadwalkan Kunjungan Sekolah</a>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 2. JADWAL & GELOMBANG PENDAFTARAN */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Jadwal & Gelombang</div>' +
      '      <h2 class="section-title">Tahapan waktu pendaftaran Tahun Ajaran ' + esc(ppdb.tahunAjaran) + "</h2>" +
      '      <p class="section-desc">Karena kami menjaga jumlah siswa per kelas tetap proporsional, pendaftaran dibuka bertahap sesuai ketersediaan kuota.</p>' +
      "    </div>" +
      '    <div class="wave-grid">' +
      ppdb.gelombang
        .map(function (w, idx) {
          return (
            '<article class="wave-card' + (w.aktif ? " wave-card--active" : "") + ' reveal" style="--reveal-delay:' + idx * 80 + 'ms">' +
            '  <div><span class="badge ' + (w.aktif ? "badge--yellow" : "badge--neutral") + '">' + esc(w.status) + "</span></div>" +
            '  <h3 class="wave-name">' + esc(w.nama) + "</h3>" +
            '  <div class="wave-period">' + esc(w.periode) + "</div>" +
            '  <p class="feature-card-desc">' + esc(w.deskripsi) + "</p>" +
            "</article>"
          );
        })
        .join("") +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 3. ALUR PENDAFTARAN 4 LANGKAH */
      '<section class="section section--alt">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Alur Pendaftaran</div>' +
      '      <h2 class="section-title">Empat langkah praktis mendaftar di ' + esc(data.identitas.nama) + "</h2>" +
      '      <p class="section-desc">Tautan Google Form pendaftaran selalu dikirim langsung oleh admin via WhatsApp agar ayah bunda menerima formulir yang paling mutakhir.</p>' +
      "    </div>" +
      '    <ol class="steps-grid">' +
      ppdb.alur
        .map(function (st, idx) {
          return (
            '<li class="step-card reveal" style="--reveal-delay:' + idx * 80 + 'ms">' +
            '  <span class="step-num">' + esc(st.nomor) + "</span>" +
            '  <h3 class="step-title">' + esc(st.judul) + "</h3>" +
            '  <p class="step-desc">' + esc(st.deskripsi) + "</p>" +
            "</li>"
          );
        })
        .join("") +
      "    </ol>" +
      "  </div>" +
      "</section>" +

      /* 4. PERSYARATAN & BERKAS */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Persyaratan & Berkas</div>' +
      '      <h2 class="section-title">Kelengkapan yang perlu disiapkan orang tua</h2>' +
      '      <p class="section-desc">Berkas fisik dapat diserahkan saat kunjungan sekolah atau tahap daftar ulang setelah mengisi formulir dari admin.</p>' +
      "    </div>" +
      '    <div class="req-card reveal">' +
      '      <ul class="req-grid">' +
      ppdb.persyaratan
        .map(function (req) {
          return (
            '<li class="req-item">' +
            '  <span class="misi-check">' + icon("check") + "</span>" +
            "  <span>" + esc(req) + "</span>" +
            "</li>"
          );
        })
        .join("") +
      "      </ul>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 5. FAQ ACCORDION */
      '<section class="section section--alt" id="faq">' +
      '  <div class="container">' +
      '    <div class="section-head section-head--center reveal">' +
      '      <div class="section-eyebrow">Pertanyaan Umum (FAQ)</div>' +
      '      <h2 class="section-title">Hal yang sering ditanyakan calon orang tua</h2>' +
      '      <p class="section-desc">Masih ada hal khusus tentang ananda yang ingin didiskusikan? Jangan sungkan untuk menyapa admin kami via WhatsApp.</p>' +
      "    </div>" +
      '    <div class="faq-list" id="faq-accordion">' +
      ppdb.faq
        .map(function (item, idx) {
          const isOpen = idx === 0;
          return (
            '<div class="faq-item' + (isOpen ? " is-open" : "") + ' reveal" style="--reveal-delay:' + idx * 50 + 'ms">' +
            '  <button type="button" class="faq-trigger" aria-expanded="' + (isOpen ? "true" : "false") + '" aria-controls="faq-panel-' + idx + '">' +
            "    <span>" + esc(item.tanya) + "</span>" +
            '    <span class="faq-icon">' + icon("chevronDown") + "</span>" +
            "  </button>" +
            '  <div class="faq-panel" id="faq-panel-' + idx + '">' +
            '    <div class="faq-panel-inner">' +
            '      <p class="faq-answer">' + esc(item.jawab) + "</p>" +
            "    </div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 6. BLOK CTA WHATSAPP KONTEKSTUAL (2 KARTU BERDAMPINGAN) */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="wa-cta-grid">' +
      '      <div class="wa-cta-card wa-cta-card--dark reveal">' +
      '        <div><span class="badge badge--yellow"><span class="badge-dot"></span>Formulir Resmi Terbaru</span></div>' +
      '        <h2 class="wa-cta-title">Daftar & Minta Link Formulir PPDB</h2>' +
      '        <p class="wa-cta-desc">Klik tombol di bawah untuk langsung terhubung ke ' + esc(data.whatsapp.namaAdmin) + " (" + esc(data.whatsapp.nomorTampil) + ") dan menerima tautan Google Form pendaftaran terbaru.</p>" +
      '        <div>' +
      '          <a href="' + waUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--lg">' + icon("whatsapp") + " Minta Link Formulir via WA</a>" +
      "        </div>" +
      "      </div>" +
      '      <div class="wa-cta-card wa-cta-card--warm reveal" style="--reveal-delay:100ms">' +
      '        <div><span class="badge badge--orange">Survey & Silaturahmi</span></div>' +
      '        <h2 class="wa-cta-title">Jadwalkan Kunjungan Sekolah</h2>' +
      '        <p class="wa-cta-desc">Ingin melihat langsung ruang kelas, mushola, dan suasana belajar di ' + esc(data.identitas.nama) + "? Atur jadwal kunjungan bersama admin kami pada jam layanan sekolah.</p>" +
      '        <div>' +
      '          <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--wa btn--lg">' + icon("whatsapp") + " Atur Jadwal Kunjungan</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>"
    );
  }

  document.addEventListener("DOMContentLoaded", initPage);
})();
