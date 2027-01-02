/**
 * ============================================================================
 * DYNAMIC PAGE RENDERER — SDIT ULUL ALBAB (MODERN EDITORIAL REDESIGN)
 * Membaca window.SCHOOL_DATA dan merender isi Beranda, Profil, atau PPDB.
 * ============================================================================
 */

(function () {
  function loadJsonData(url) {
    return fetch(url, { cache: "no-store" }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status + " on " + url);
      return res.json();
    });
  }

  function hydrateDataFromCms() {
    const fallback = window.SCHOOL_DATA || {};
    const canFetch =
      typeof window.fetch === "function" &&
      (window.location.protocol === "http:" || window.location.protocol === "https:");

    if (!canFetch) {
      return Promise.resolve(fallback);
    }

    return Promise.allSettled([
      loadJsonData("data/sekolah.json"),
      loadJsonData("data/ppdb.json"),
      loadJsonData("data/galeri.json")
    ]).then(function (results) {
      const merged = Object.assign({}, fallback);
      if (results[0].status === "fulfilled" && results[0].value && typeof results[0].value === "object") {
        Object.assign(merged, results[0].value);
      }
      if (results[1].status === "fulfilled" && results[1].value && typeof results[1].value === "object") {
        merged.ppdb = results[1].value;
      }
      if (results[2].status === "fulfilled" && Array.isArray(results[2].value)) {
        merged.galeri = results[2].value;
      }
      window.SCHOOL_DATA = merged;
      return merged;
    });
  }

  function renderWithData(data) {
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

  function initPage() {
    hydrateDataFromCms()
      .then(renderWithData)
      .catch(function () {
        renderWithData(window.SCHOOL_DATA);
      });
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
    const org = data.strukturOrganisasi;
    const pimpinan = [
      org.ketuaYayasan,
      org.komiteSekolah,
      org.kepalaSekolah,
      org.waliKelas[0]
    ].filter(Boolean);
    const galeri = data.galeri;
    const testimoni = data.testimoni;
    const firstTesti = testimoni[0];
    const kategoriGaleri = ["Semua"].concat(
      Array.from(new Set(galeri.map(function (g) { return g.kategori; })))
    );

    return (
      /* 1. HERO FULL-BLEED SCENE (TANPA BADGE PPDB, LANGSUNG FOTO SEKOLAH CERAH) */
      '<section class="hero-scene">' +
      '  <div class="hero-scene-bg">' +
      '    <img src="' + esc(hero.gambar) + '" alt="' + esc(hero.gambarAlt) + '" fetchpriority="high">' +
      "  </div>" +
      '  <div class="hero-scene-scrim" aria-hidden="true"></div>' +
      '  <div class="container hero-scene-inner">' +
      '    <div class="hero-scene-copy reveal">' +
      '      <div class="hero-scene-title-wrap">' +
      '        <svg class="hero-spark-svg" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true">' +
      '          <path d="M12 34c3-9 9-17 18-22"/><path d="M22 38c6-5 12-9 20-11"/><path d="M8 21c1-5 3-10 6-14"/>' +
      "        </svg>" +
      '        <h1 class="hero-scene-title">' +
      esc(hero.judulSebelum) + " " +
      '          <span class="hero-rotator-wrap">' +
      '            <span class="hero-rotator-word" id="hero-rotator" aria-live="polite">' + esc(hero.kataHighlight[0]) + "</span>" +
      "          </span>" +
      "        </h1>" +
      "      </div>" +
      '      <p class="hero-scene-desc">' + esc(hero.deskripsi) + "</p>" +
      '      <div class="hero-scene-actions">' +
      '        <a href="' + esc(site.pageUrl(hero.ctaUtamaLink)) + '" class="btn btn--primary btn--lg">' + esc(hero.ctaUtamaLabel) + " " + icon("arrowRight") + "</a>" +
      '        <a href="' + waUrl("umum") + '" target="_blank" rel="noopener noreferrer" class="btn btn--glass btn--lg">' + icon("whatsapp") + " " + esc(hero.ctaSekunderLabel) + "</a>" +
      "      </div>" +
      "    </div>" +

      '    <div class="hero-floating-bar reveal" style="--reveal-delay:140ms">' +
      '      <div class="hero-float-pill hero-float-pill--tilt">' +
      '        <div class="hero-float-pill-icon">' + icon("shield") + "</div>" +
      '        <div>' +
      '          <div class="hero-float-pill-sub">' + esc(hero.badgeKiriLabel) + "</div>" +
      '          <div class="hero-float-pill-val">' + esc(hero.badgeKiriNilai) + "</div>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +

      /* Cloud / Scalloped Organic Wave Divider menyatu ke section statistik */
      '  <div class="hero-cloud-wave" aria-hidden="true">' +
      '    <svg viewBox="0 0 1440 110" preserveAspectRatio="none">' +
      '      <path fill="#FFFBF5" d="M0,78 C55,22 145,18 205,64 C265,24 350,24 415,62 C475,18 575,16 645,60 C710,14 815,12 885,58 C955,20 1055,22 1125,64 C1190,18 1285,18 1350,60 C1385,40 1418,38 1440,56 L1440,110 L0,110 Z"></path>' +
      "    </svg>" +
      "  </div>" +
      "</section>" +

      /* 2. ANGKA KEUNGGULAN (TEPAT DI BAWAH AWAN HERO — BERSIH & LAPANG) */
      '<section class="stats-band" aria-label="Angka keunggulan sekolah">' +
      '  <div class="container stats-grid">' +
      data.statistik
        .map(function (s, idx) {
          const accentClass = "stat-number--" + (s.aksen || "ink");
          return (
            '<div class="stat-item reveal" style="--reveal-delay:' + idx * 80 + 'ms">' +
            '  <div class="stat-number ' + accentClass + '" data-counter data-target="' + esc(s.angka) + '" data-prefix="' + esc(s.prefix) + '" data-suffix="' + esc(s.suffix) + '">' +
            esc(s.prefix) + esc(s.angka) + esc(s.suffix) +
            "  </div>" +
            '  <div class="stat-label">' + esc(s.label) + "</div>" +
            '  <div class="stat-sub">' + esc(s.sub) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "  </div>" +
      "</section>" +

      /* 3. PREVIEW PROFIL, KOLASE EDITORIAL & SUARA KEPALA SEKOLAH (MODERN, NON-AI-SLOP) */
      '<section class="section" id="profil-preview">' +
      '  <div class="container editorial-about-grid">' +
      '    <div class="collage-stage reveal">' +
      '      <span class="collage-year-chip">Berdiri ' + esc(data.identitas.tahunBerdiri) + " • " + esc(data.identitas.badgeSingkat) + "</span>" +
      '      <div class="collage-photo-back">' +
      '        <img src="' + esc(profil.collageFoto2) + '" alt="' + esc(profil.collageFoto2Alt) + '" loading="lazy" width="320" height="400">' +
      "      </div>" +
      '      <div class="collage-photo-main">' +
      '        <img src="' + esc(profil.collageFoto1) + '" alt="' + esc(profil.collageFoto1Alt) + '" loading="lazy" width="520" height="572">' +
      "      </div>" +
      "    </div>" +

      '    <div class="reveal" style="--reveal-delay:120ms">' +
      '      <div class="section-eyebrow">Mengenal ' + esc(data.identitas.nama) + "</div>" +
      '      <h2 class="section-title">' + esc(profil.judulBeranda) + "</h2>" +
      '      <p class="section-desc">' + esc(profil.ringkasanBeranda) + "</p>" +

      '      <div class="principal-voice">' +
      '        <span class="principal-voice-mark" aria-hidden="true">&ldquo;</span>' +
      '        <p class="principal-voice-quote">&ldquo;' + esc(kepsek.kutipanSingkat) + '&rdquo;</p>' +
      '        <div class="principal-voice-author">' +
      '          <img src="' + esc(kepsek.foto) + '" alt="' + esc(kepsek.nama) + '" loading="lazy" width="52" height="52">' +
      '          <div>' +
      '            <div class="principal-voice-name">' + esc(kepsek.nama) + "</div>" +
      '            <div class="principal-voice-role">' + esc(kepsek.jabatan) + "</div>" +
      "          </div>" +
      "        </div>" +
      "      </div>" +

      '      <div class="leaders-dock">' +
      '        <div class="leaders-dock-left">' +
      '          <div class="leaders-dock-avatars">' +
      pimpinan
        .slice(0, 4)
        .map(function (p) {
          return '<img src="' + esc(p.foto) + '" alt="' + esc(p.nama) + '" loading="lazy" width="40" height="40">';
        })
        .join("") +
      "          </div>" +
      '          <div>' +
      '            <div class="leaders-dock-title">Jajaran Pimpinan & Dewan Guru</div>' +
      '            <div class="leaders-dock-sub">Bagan struktur organisasi & wali kelas</div>' +
      "          </div>" +
      "        </div>" +
      '        <a href="' + site.pageUrl("profil.html") + '" class="btn btn--secondary btn--sm">Lihat Profil Lengkap ' + icon("arrowRight") + "</a>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 4. PROGRAM UNGGULAN (BERGAMBAR + ANIMASI) & EKSTRAKURIKULER */
      '<section class="section section--alt" id="program">' +
      '  <div class="container">' +
      '    <div class="section-head--split reveal">' +
      '      <div>' +
      '        <div class="section-eyebrow">Program & Keunggulan SDIT</div>' +
      '        <h2 class="section-title">Memadukan pembinaan Al-Qur\'an, adab harian, dan belajar aktif</h2>' +
      "      </div>" +
      '      <p class="section-desc" style="max-width:420px;">Setiap program dirancang agar ananda mencintai Al-Qur\'an, beribadah dengan sadar, dan menikmati masa belajar sekolah dasar dengan gembira.</p>' +
      "    </div>" +

      '    <div class="program-grid">' +
      data.program.unggulan
        .map(function (item, idx) {
          return (
            '<article class="program-card reveal" style="--reveal-delay:' + (idx % 3) * 90 + 'ms">' +
            '  <div class="program-media">' +
            '    <img src="' + esc(item.gambar) + '" alt="' + esc(item.judul) + '" loading="lazy" width="480" height="300">' +
            '    <span class="program-tag">' + icon(item.ikon) + " " + esc(item.tag) + "</span>" +
            "  </div>" +
            '  <div class="program-body">' +
            '    <h3 class="program-title">' + esc(item.judul) + "</h3>" +
            '    <p class="program-desc">' + esc(item.deskripsi) + "</p>" +
            "  </div>" +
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
        .map(function (ex, idx) {
          return (
            '<div class="ekskul-item reveal" style="--reveal-delay:' + (idx % 4) * 60 + 'ms">' +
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
      "  </div>" +
      "</section>" +

      /* 5. FASILITAS (PHOTO CARDS) & GALERI KEGIATAN + LIGHTBOX */
      '<section class="section" id="galeri">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Fasilitas & Galeri Kegiatan</div>' +
      '      <h2 class="section-title">Lingkungan belajar yang rapi, aman, dan hangat untuk anak</h2>' +
      '      <p class="section-desc">Setiap ruang di sekolah dirancang nyaman untuk mendukung fokus belajar, pembiasaan ibadah, serta gerak aktif siswa.</p>' +
      "    </div>" +

      '    <div class="facility-photo-grid">' +
      data.fasilitas
        .map(function (fas, idx) {
          return (
            '<article class="facility-photo-card reveal" style="--reveal-delay:' + (idx % 2) * 80 + 'ms">' +
            '  <img src="' + esc(fas.gambar) + '" alt="' + esc(fas.nama) + '" loading="lazy" width="480" height="360">' +
            '  <div class="facility-photo-scrim" aria-hidden="true"></div>' +
            '  <span class="facility-photo-tag">' + icon(fas.ikon) + " " + esc(fas.tag) + "</span>" +
            '  <div class="facility-photo-body">' +
            '    <h3 class="facility-photo-name">' + esc(fas.nama) + "</h3>" +
            '    <p class="facility-photo-desc">' + esc(fas.keterangan) + "</p>" +
            "  </div>" +
            "</article>"
          );
        })
        .join("") +
      "    </div>" +

      '    <div class="subblock-head reveal" style="margin-bottom:20px;">' +
      '      <h3 class="subblock-title">Galeri Momen Belajar & Mengaji</h3>' +
      '      <p class="subblock-desc">Pilih kategori, geser ke samping untuk menjelajahi foto, atau klik foto untuk tampilan penuh.</p>' +
      "    </div>" +

      '    <div class="gallery-toolbar reveal">' +
      '      <div class="filter-tabs filter-tabs--rail" role="tablist" aria-label="Filter kategori galeri" id="gallery-filters">' +
      kategoriGaleri
        .map(function (kat, idx) {
          return (
            '<button type="button" class="filter-tab' + (idx === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '" data-gallery-filter="' + esc(kat) + '">' +
            esc(kat) +
            "</button>"
          );
        })
        .join("") +
      "      </div>" +
      '      <div class="gallery-nav-controls">' +
      '        <span class="gallery-count-pill" id="gallery-count">' + galeri.length + " Foto</span>" +
      '        <button type="button" class="gallery-arrow-btn" id="gallery-prev" aria-label="Geser galeri ke kiri" disabled>' + icon("chevronLeft") + "</button>" +
      '        <button type="button" class="gallery-arrow-btn" id="gallery-next" aria-label="Geser galeri ke kanan">' + icon("chevronRight") + "</button>" +
      "      </div>" +
      "    </div>" +

      '    <div class="gallery-rail-wrap reveal" id="gallery-rail-wrap">' +
      '      <div class="gallery-rail" id="gallery-grid" tabindex="0" aria-label="Daftar foto galeri kegiatan">' +
      galeri
        .map(function (item, idx) {
          return (
            '<button type="button" class="gallery-card" data-gallery-item data-category="' + esc(item.kategori) + '" data-index="' + idx + '" aria-label="Lihat foto ' + esc(item.judul) + '">' +
            '  <div class="gallery-thumb">' +
            '    <img src="' + esc(item.gambar) + '" alt="' + esc(item.judul) + '" loading="lazy" draggable="false" width="400" height="300">' +
            "  </div>" +
            '  <div class="gallery-meta">' +
            '    <div class="gallery-cat">' + esc(item.kategori) + "</div>" +
            '    <div class="gallery-title">' + esc(item.judul) + "</div>" +
            "  </div>" +
            "</button>"
          );
        })
        .join("") +
      "      </div>" +
      "    </div>" +

      '    <div class="gallery-rail-footer reveal" id="gallery-rail-footer">' +
      '      <div class="gallery-progress-track" id="gallery-progress-track" aria-hidden="true">' +
      '        <div class="gallery-progress-thumb" id="gallery-progress"></div>' +
      "      </div>" +
      '      <span class="gallery-hint">Geser ke samping atau klik foto untuk perbesar</span>' +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 6. TESTIMONI "WOW" — EDITORIAL DARK SPOTLIGHT + INTERACTIVE DECK */
      '<section class="wow-testimonial-section" id="testimoni">' +
      '  <div class="container">' +
      '    <div class="wow-header-row reveal">' +
      '      <div>' +
      '        <div class="section-eyebrow section-eyebrow--light">Kata Orang Tua & Alumni</div>' +
      '        <h2 class="section-title section-title--light">Kepercayaan keluarga yang bertumbuh bersama kami</h2>' +
      '        <p class="section-desc section-desc--light">Cerita nyata para ayah dan bunda yang mempercayakan pendidikan dasar ananda di ' + esc(data.identitas.nama) + ".</p>" +
      "      </div>" +
      '      <div class="wow-controls-top">' +
      '        <button type="button" class="wow-arrow-btn" id="wow-prev" aria-label="Testimoni sebelumnya">' + icon("chevronLeft") + "</button>" +
      '        <button type="button" class="wow-arrow-btn" id="wow-next" aria-label="Testimoni berikutnya">' + icon("chevronRight") + "</button>" +
      "      </div>" +
      "    </div>" +

      '    <div class="wow-grid reveal">' +
      '      <article class="wow-spotlight" id="wow-spotlight">' +
      '        <span class="wow-quote-watermark" aria-hidden="true">&ldquo;</span>' +
      '        <div class="wow-spotlight-body">' +
      '          <h3 class="wow-highlight-heading" id="wow-sorotan">' + esc(firstTesti.sorotan) + "</h3>" +
      '          <p class="wow-quote-text" id="wow-quote">&ldquo;' + esc(firstTesti.kutipan) + '&rdquo;</p>' +
      "        </div>" +
      '        <div class="wow-spotlight-footer">' +
      '          <div class="wow-author">' +
      '            <img id="wow-avatar" src="' + esc(firstTesti.foto) + '" alt="' + esc(firstTesti.nama) + '" width="58" height="58">' +
      '            <div>' +
      '              <div class="wow-author-name" id="wow-name">' + esc(firstTesti.nama) + "</div>" +
      '              <div class="wow-author-role" id="wow-role">' + esc(firstTesti.peran) + "</div>" +
      "            </div>" +
      "          </div>" +
      '          <span class="wow-verified-tag">' + icon("check") + " Keluarga " + esc(data.identitas.nama) + "</span>" +
      "        </div>" +
      '        <div class="wow-progress-bar" aria-hidden="true"><div class="wow-progress-fill" id="wow-progress"></div></div>' +
      "      </article>" +

      '      <div class="wow-deck" id="wow-deck" role="tablist" aria-label="Pilih cerita orang tua">' +
      testimoni
        .map(function (t, idx) {
          return (
            '<button type="button" class="wow-deck-item' + (idx === 0 ? " is-active" : "") + '" role="tab" aria-selected="' + (idx === 0 ? "true" : "false") + '" data-testi-index="' + idx + '">' +
            '  <img src="' + esc(t.foto) + '" alt="' + esc(t.nama) + '" loading="lazy" width="48" height="48">' +
            '  <div style="min-width:0;">' +
            '    <div class="wow-deck-name">' + esc(t.nama) + "</div>" +
            '    <div class="wow-deck-role">' + esc(t.peran) + "</div>" +
            '    <div class="wow-deck-snippet">' + esc(t.sorotan) + "</div>" +
            "  </div>" +
            "</button>"
          );
        })
        .join("") +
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
      '          <a href="' + site.pageUrl("ppdb.html") + '" class="btn btn--primary btn--lg">Lihat Info PPDB Selengkapnya ' + icon("arrowRight") + "</a>" +
      '          <a href="' + waUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--lg">' + icon("whatsapp") + " Chat Admin PPDB via WA</a>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 8. KONTAK & LOKASI (ARCHITECTURAL CONCIERGE HUB) */
      '<section class="section section--alt" id="kontak">' +
      '  <div class="container">' +
      '    <div class="section-head reveal">' +
      '      <div class="section-eyebrow">Kontak & Lokasi</div>' +
      '      <h2 class="section-title">Silakan berkunjung atau hubungi admin sekolah kami</h2>' +
      '      <p class="section-desc">Kami terbuka untuk kunjungan orang tua agar ayah dan bunda dapat melihat langsung lingkungan kelas serta berdiskusi santai.</p>' +
      "    </div>" +
      '    <div class="contact-hub">' +
      '      <div class="contact-concierge reveal">' +
      '        <div class="concierge-wa-box">' +
      '          <span class="concierge-live-row"><span class="concierge-live-dot"></span>Layanan Informasi & Kunjungan Sekolah</span>' +
      '          <div>' +
      '            <div class="concierge-phone">' + esc(data.whatsapp.nomorTampil) + "</div>" +
      '            <div class="concierge-admin">' + esc(data.whatsapp.namaAdmin) + " • Fast Response di Jam Layanan</div>" +
      "          </div>" +
      '          <div style="display:flex; flex-wrap:wrap; gap:10px;">' +
      '            <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--wa">' + icon("whatsapp") + " Jadwalkan Kunjungan</a>" +
      '            <a href="' + site.pageUrl("ppdb.html") + '" class="btn btn--outline-light">Alur Pendaftaran</a>' +
      "          </div>" +
      "        </div>" +

      '        <div class="concierge-meta-grid">' +
      '          <div class="concierge-meta-cell">' +
      '            <div class="concierge-meta-label">' + icon("clock") + " Jam Layanan</div>" +
      '            <div class="concierge-meta-value">' + esc(data.identitas.jamLayanan) + "</div>" +
      "          </div>" +
      '          <div class="concierge-meta-cell">' +
      '            <div class="concierge-meta-label">' + icon("mail") + " Email & Instagram</div>" +
      '            <div class="concierge-meta-value">' + esc(data.identitas.email) + "<br>" + esc(data.identitas.sosialMedia.instagramHandle) + "</div>" +
      "          </div>" +
      "        </div>" +

      '        <div class="concierge-address-row">' +
      '          <div>' +
      '            <div class="concierge-meta-label">' + icon("mapPin") + " Alamat Sekolah</div>" +
      '            <div class="concierge-meta-value">' + esc(data.identitas.alamat) + "</div>" +
      "          </div>" +
      "        </div>" +
      "      </div>" +

      '      <div class="map-canvas reveal" style="--reveal-delay:120ms">' +
      '        <iframe class="map-frame" title="Peta Lokasi ' + esc(data.identitas.nama) + '" src="' + esc(data.identitas.googleMapsEmbed) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
      '        <div class="map-floating-dock">' +
      '          <div>' +
      '            <div class="map-dock-title">' + esc(data.identitas.nama) + "</div>" +
      '            <div class="map-dock-sub">' + esc(data.identitas.alamatSingkat) + "</div>" +
      "          </div>" +
      '          <a href="' + esc(data.identitas.googleMapsLink) + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">Buka Google Maps ' + icon("arrowRight") + "</a>" +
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

    return (
      /* 1. PAGE HEADER */
      '<section class="page-header">' +
      '  <div class="container">' +
      '    <nav class="breadcrumb" aria-label="Breadcrumb">' +
      '      <a href="' + site.pageUrl("index.html") + '">Beranda</a>' +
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
      '        <h3 class="identity-title">Identitas Sekolah</h3>' +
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
      '        <ol class="misi-list">' +
      profil.misi
        .map(function (m, idx) {
          return (
            '<li class="misi-item">' +
            '  <span class="misi-num">0' + (idx + 1) + "</span>" +
            "  <span>" + esc(m) + "</span>" +
            "</li>"
          );
        })
        .join("") +
      "        </ol>" +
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

      /* 4. SAMBUTAN KEPALA SEKOLAH (OPEN EDITORIAL LAYOUT) */
      '<section class="section">' +
      '  <div class="container">' +
      '    <div class="kepsek-editorial reveal">' +
      '      <div class="kepsek-portrait-box">' +
      '        <img class="kepsek-portrait" src="' + esc(kepsek.foto) + '" alt="' + esc(kepsek.nama) + '" loading="lazy" width="320" height="368">' +
      '        <div class="kepsek-caption-pill">' +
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

      '    <div class="org-chart reveal" aria-label="Bagan susunan organisasi sekolah">' +
      '      <div class="org-tier">' +
      '        <div class="org-row-yayasan">' +
      '          <div class="org-card org-card--yayasan">' +
      '            <img src="' + esc(org.ketuaYayasan.foto) + '" alt="' + esc(org.ketuaYayasan.nama) + '" loading="lazy" width="64" height="64">' +
      '            <div>' +
      '              <div class="org-card-role">' + esc(org.ketuaYayasan.jabatan) + "</div>" +
      '              <div class="org-card-name">' + esc(org.ketuaYayasan.nama) + "</div>" +
      "            </div>" +
      "          </div>" +
      "        </div>" +
      "      </div>" +

      '      <div class="org-connector" aria-hidden="true"></div>' +

      '      <div class="org-tier">' +
      '        <div class="org-row-pimpinan">' +
      '          <div class="org-pimpinan-side">' +
      '            <div class="org-card org-card--komite">' +
      '              <img src="' + esc(org.komiteSekolah.foto) + '" alt="' + esc(org.komiteSekolah.nama) + '" loading="lazy" width="60" height="60">' +
      '              <div>' +
      '                <div class="org-card-role">' + esc(org.komiteSekolah.jabatan) + "</div>" +
      '                <div class="org-card-name">' + esc(org.komiteSekolah.nama) + "</div>" +
      "              </div>" +
      "            </div>" +
      '            <span class="org-coord-line" aria-hidden="true"></span>' +
      "          </div>" +
      '          <div class="org-card org-card--lead">' +
      '            <img src="' + esc(org.kepalaSekolah.foto) + '" alt="' + esc(org.kepalaSekolah.nama) + '" loading="lazy" width="64" height="64">' +
      '            <div>' +
      '              <div class="org-card-role">' + esc(org.kepalaSekolah.jabatan) + "</div>" +
      '              <div class="org-card-name">' + esc(org.kepalaSekolah.nama) + "</div>" +
      "            </div>" +
      "          </div>" +
      '          <div class="org-pimpinan-spacer" aria-hidden="true"></div>' +
      "        </div>" +
      "      </div>" +

      '      <div class="org-connector" aria-hidden="true"></div>' +

      '      <div class="org-tier org-tier--wali">' +
      '        <span class="org-tier-label">Wali Kelas</span>' +
      '        <div class="org-branch-grid org-row-wali">' +
      org.waliKelas
        .map(function (w) {
          return (
            '<div class="org-branch-item">' +
            '  <div class="org-card org-card--vertical org-card--wali">' +
            '    <img src="' + esc(w.foto) + '" alt="' + esc(w.nama) + '" loading="lazy" width="72" height="72">' +
            '    <div class="org-card-body">' +
            '      <div class="org-card-role">' + esc(w.jabatan) + "</div>" +
            '      <div class="org-card-name">' + esc(w.nama) + "</div>" +
            "    </div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "        </div>" +
      "      </div>" +

      '      <div class="org-group-divider" aria-hidden="true"></div>' +

      '      <div class="org-tier org-tier--mapel">' +
      '        <span class="org-tier-label">Guru Mata Pelajaran</span>' +
      '        <div class="org-branch-grid org-row-mapel">' +
      org.guruMapel
        .map(function (m) {
          const fotos = Array.isArray(m.foto) ? m.foto : [m.foto];
          const names = Array.isArray(m.nama) ? m.nama : [m.nama];
          const isPair = fotos.length > 1;
          const altText = names.join(" & ");
          return (
            '<div class="org-branch-item">' +
            '  <div class="org-card org-card--vertical org-card--mapel">' +
            '    <div class="' + (isPair ? "org-avatar-pair" : "org-avatar-single") + '">' +
            fotos
              .map(function (src, i) {
                const nameAlt = names[i] || altText;
                return '<img src="' + esc(src) + '" alt="' + esc(nameAlt) + '" loading="lazy" width="72" height="72">';
              })
              .join("") +
            "    </div>" +
            '    <div class="org-card-body">' +
            '      <div class="org-card-role">' + esc(m.jabatan) + "</div>" +
            (isPair
              ? '<div class="org-card-names">' +
                names
                  .map(function (nm) {
                    return '<div class="org-card-name">' + esc(nm) + "</div>";
                  })
                  .join("") +
                "</div>"
              : '<div class="org-card-name">' + esc(names[0]) + "</div>") +
            "    </div>" +
            "  </div>" +
            "</div>"
          );
        })
        .join("") +
      "        </div>" +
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
      '          <a href="' + site.pageUrl("ppdb.html") + '" class="btn btn--primary btn--lg">Lihat Info PPDB ' + icon("arrowRight") + "</a>" +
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
    const brosur = ppdb.brosur;

    return (
      /* 1. PAGE HEADER & STATUS PPDB */
      '<section class="page-header">' +
      '  <div class="container">' +
      '    <nav class="breadcrumb" aria-label="Breadcrumb">' +
      '      <a href="' + site.pageUrl("index.html") + '">Beranda</a>' +
      '      <span aria-hidden="true">/</span>' +
      "      <span>PPDB</span>" +
      "    </nav>" +
      '    <span class="badge badge--yellow"><span class="badge-dot"></span>Tahun Ajaran ' + esc(ppdb.tahunAjaran) + " • " + esc(ppdb.statusBadge) + "</span>" +
      '    <h1 class="page-title">' + esc(ppdb.judulHalaman) + " " + esc(data.identitas.nama) + "</h1>" +
      '    <p class="page-lead">' + esc(ppdb.subjudulHalaman) + "</p>" +
      '    <div class="page-header-actions">' +
      '      <a href="' + waUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--lg">' + icon("whatsapp") + " Daftar / Minta Link Formulir via WA</a>" +
      (brosur
        ? '      <a href="' + esc(brosur.file) + '" download="' + esc(brosur.namaFile) + '" class="btn btn--secondary btn--lg">' + icon("download") + " Download Brosur PDF</a>"
        : "") +
      '      <a href="' + waUrl("kunjungan") + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--lg">' + icon("calendar") + " Jadwalkan Kunjungan Sekolah</a>" +
      "    </div>" +
      "  </div>" +
      "</section>" +

      /* 1B. BANNER MENCOLOK DOWNLOAD BROSUR PPDB (PDF) */
      (brosur
        ? '<section class="section brochure-section" id="brosur-ppdb">' +
          '  <div class="container">' +
          '    <div class="brochure-banner reveal">' +
          '      <div class="brochure-copy">' +
          '        <span class="badge badge--yellow"><span class="badge-dot"></span>' + esc(brosur.labelBadge) + "</span>" +
          '        <h2 class="brochure-title">' + esc(brosur.judul) + "</h2>" +
          '        <p class="brochure-desc">' + esc(brosur.deskripsi) + "</p>" +
          '        <ul class="brochure-points">' +
          brosur.poin
            .map(function (pt) {
              return "<li>" + icon("check") + "<span>" + esc(pt) + "</span></li>";
            })
            .join("") +
          "        </ul>" +
          '        <div class="brochure-actions">' +
          '          <a href="' + esc(brosur.file) + '" download="' + esc(brosur.namaFile) + '" class="btn btn--primary btn--lg brochure-dl-btn">' + icon("download") + " Download Brosur PPDB (PDF)</a>" +
          '          <a href="' + esc(brosur.file) + '" target="_blank" rel="noopener noreferrer" class="btn btn--outline-light btn--lg">' + icon("fileText") + " Buka Preview PDF</a>" +
          "        </div>" +
          "      </div>" +
          '      <div class="brochure-visual" aria-hidden="true">' +
          '        <div class="brochure-sheet">' +
          '          <div class="brochure-sheet-top">' +
          '            <img src="' + esc(data.identitas.logoGambar) + '" alt="">' +
          '            <div>' +
          '              <div class="brochure-sheet-school">' + esc(data.identitas.nama) + "</div>" +
          '              <div class="brochure-sheet-sub">Jaringan Sekolah Islam Terpadu</div>' +
          "            </div>" +
          "          </div>" +
          '          <div class="brochure-sheet-hero">' +
          '            <img src="' + esc(data.hero.gambar) + '" alt="" loading="lazy">' +
          '            <span class="brochure-sheet-pill">PPDB ' + esc(ppdb.tahunAjaran) + "</span>" +
          "          </div>" +
          '          <div class="brochure-sheet-lines">' +
          '            <div class="brochure-sheet-heading">Panduan Lengkap &amp; Rincian Biaya Administrasi</div>' +
          '            <div class="brochure-sheet-tags"><span>Visi &amp; Program</span><span>Persyaratan</span><span>Biaya</span></div>' +
          "          </div>" +
          '          <span class="brochure-pdf-chip">PDF &bull; Nyaman di HP &amp; Cetak</span>' +
          "        </div>" +
          "      </div>" +
          "    </div>" +
          "  </div>" +
          "</section>"
        : "") +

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
            '  <span class="step-num-bg" aria-hidden="true">' + esc(st.nomor) + "</span>" +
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
      '    <ul class="req-grid reveal">' +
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
      "    </ul>" +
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
