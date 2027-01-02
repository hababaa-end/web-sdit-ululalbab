/**
 * ============================================================================
 * LAYOUT GLOBAL & HELPER — SDIT ULUL ALBAB
 * Merender Adaptive Transparent/Sticky Navbar, Mobile Drawer, Footer, Floating WA
 * ============================================================================
 */

(function () {
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Membangun URL WhatsApp resmi dengan pesan pembuka ter-encode otomatis
   * sesuai konteks tombol: "umum" | "ppdb" | "kunjungan"
   */
  function buildWhatsAppUrl(contextKey) {
    const data = window.SCHOOL_DATA || {};
    const wa = data.whatsapp || {};
    const rawNumber = String(wa.nomor || "6281339411282").replace(/\D/g, "");
    const pesanMap = wa.pesan || {};
    const text = pesanMap[contextKey] || pesanMap.umum || "Assalamu'alaikum, saya ingin bertanya tentang sekolah.";
    return "https://wa.me/" + rawNumber + "?text=" + encodeURIComponent(text);
  }

  /**
   * Kumpulan ikon SVG inline seragam (stroke 1.75, tanpa emoji)
   */
  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22V5.5z"/><path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22V5.5z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9 21v-6h6v6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.18-3.47-8.42ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>',
    fileText: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>'
  };

  function getIcon(name) {
    return ICONS[name] || ICONS.book;
  }

  /**
   * Logo monogram SVG bawaan (oktagram Islami + kitab terbuka)
   * Otomatis diganti <img> bila SCHOOL_DATA.identitas.logoGambar diisi.
   */
  function getBrandMark(identitas) {
    if (identitas && identitas.logoGambar) {
      return '<img src="' + escapeHtml(identitas.logoGambar) + '" alt="Logo ' + escapeHtml(identitas.nama) + '">';
    }
    return (
      '<svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">' +
      '<rect x="9" y="9" width="22" height="22" rx="3" stroke="#FEF08A" stroke-width="1.6"/>' +
      '<rect x="9" y="9" width="22" height="22" rx="3" transform="rotate(45 20 20)" stroke="#FFFFFF" stroke-width="1.6"/>' +
      '<path d="M13 22.5c2.2-1.2 4.6-1.2 7 0 2.4-1.2 4.8-1.2 7 0V16c-2.2-1.2-4.6-1.2-7 0-2.4-1.2-4.8-1.2-7 0v6.5Z" fill="#FFFFFF"/>' +
      '<line x1="20" y1="16" x2="20" y2="23" stroke="#EA580C" stroke-width="1.4"/>' +
      "</svg>"
    );
  }

  function getBrandMarkClass(identitas) {
    return identitas && identitas.logoGambar ? "brand-mark brand-mark--image" : "brand-mark";
  }

  function getJsitMark(identitas) {
    if (identitas && identitas.logoJsit) {
      return '<img src="' + escapeHtml(identitas.logoJsit) + '" alt="Logo JSIT Indonesia">';
    }
    return getIcon("shield");
  }

  const isProdHost =
    window.location.hostname === "sditululalbabkertosono.sch.id" ||
    window.location.hostname.endsWith(".pages.dev");

  /**
   * Memakai URL canonical bersih (/, /profil, /ppdb) di domain produksi
   * sambil tetap mendukung file *.html saat preview lokal.
   */
  function pageUrl(fileOrPath) {
    const raw = String(fileOrPath || "");
    if (!isProdHost) return raw;
    const map = {
      "index.html": "/",
      "profil.html": "/profil",
      "ppdb.html": "/ppdb"
    };
    const hashIdx = raw.indexOf("#");
    const base = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
    const hash = hashIdx >= 0 ? raw.slice(hashIdx) : "";
    if (Object.prototype.hasOwnProperty.call(map, base)) {
      return map[base] + hash;
    }
    return raw;
  }

  function renderLayout(activePage) {
    const data = window.SCHOOL_DATA;
    if (!data) return;

    const id = data.identitas;
    const wa = data.whatsapp;
    const isHome = activePage === "beranda";
    const homeHref = pageUrl("index.html");
    const profilHref = pageUrl("profil.html");
    const ppdbHref = pageUrl("ppdb.html");
    const programHref = isHome ? "#program" : pageUrl("index.html#program");
    const galeriHref = isHome ? "#galeri" : pageUrl("index.html#galeri");
    const kontakHref = isHome ? "#kontak" : pageUrl("index.html#kontak");

    const pageTitleMap = {
      beranda: id.nama + " — " + id.subNama,
      profil: "Profil & Struktur Organisasi — " + id.nama,
      ppdb: "Info PPDB " + data.ppdb.tahunAjaran + " — " + id.nama
    };
    if (pageTitleMap[activePage]) {
      document.title = pageTitleMap[activePage];
    }

    const navItems = [
      { key: "beranda", label: "Beranda", href: homeHref },
      { key: "profil", label: "Profil & Struktur", href: profilHref },
      { key: "program", label: "Program", href: programHref },
      { key: "galeri", label: "Galeri", href: galeriHref },
      { key: "kontak", label: "Kontak", href: kontakHref }
    ];

    const brandMarkClass = getBrandMarkClass(id);
    const headerEl = document.getElementById("site-header");
    if (headerEl) {
      headerEl.className = isHome ? "site-header site-header--hero" : "site-header";
      headerEl.innerHTML =
        '<div class="container nav-inner">' +
        '  <a href="' + homeHref + '" class="brand" aria-label="Beranda ' + escapeHtml(id.nama) + '">' +
        '    <span class="brand-logos">' +
        '      <span class="' + brandMarkClass + '">' + getBrandMark(id) + "</span>" +
        '      <span class="nav-jsit-mark brand-jsit-mark--mobile" aria-hidden="true">' + getJsitMark(id) + "</span>" +
        "    </span>" +
        '    <span class="brand-text">' +
        '      <span class="brand-name">' + escapeHtml(id.nama) + "</span>" +
        '      <span class="brand-sub brand-sub--mobile">' + escapeHtml(id.badgeSingkat) + "</span>" +
        "    </span>" +
        "  </a>" +
        '  <div class="nav-pill-group">' +
        '    <nav class="nav-desktop" aria-label="Navigasi utama">' +
        navItems
          .map(function (item) {
            const activeCls = item.key === activePage ? " is-active" : "";
            const currentAttr = item.key === activePage ? ' aria-current="page"' : "";
            return '<a class="nav-link' + activeCls + '" href="' + item.href + '"' + currentAttr + ">" + escapeHtml(item.label) + "</a>";
          })
          .join("") +
        "    </nav>" +
        '    <a href="' + ppdbHref + '" class="btn btn--primary btn--sm"' + (activePage === "ppdb" ? ' aria-current="page"' : "") + ">Info PPDB</a>" +
        "  </div>" +
        '  <div class="nav-jsit" aria-label="Jaringan Sekolah Islam Terpadu">' +
        '    <span class="nav-jsit-text">Jaringan Sekolah<br>Islam Terpadu</span>' +
        '    <span class="nav-jsit-mark">' + getJsitMark(id) + "</span>" +
        "  </div>" +
        '  <button type="button" class="nav-toggle nav-toggle--menu" id="nav-toggle" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="mobile-drawer">' +
        getIcon("menu") +
        '    <span class="nav-toggle-label">Menu</span>' +
        "  </button>" +
        "</div>";

      const drawerHtml =
        '<div class="mobile-backdrop" id="mobile-backdrop" aria-hidden="true"></div>' +
        '<aside class="mobile-drawer" id="mobile-drawer" aria-label="Menu navigasi mobile" aria-hidden="true">' +
        '  <div class="mobile-drawer-head">' +
        '    <a href="' + homeHref + '" class="brand">' +
        '      <span class="' + brandMarkClass + '">' + getBrandMark(id) + "</span>" +
        '      <span class="brand-text">' +
        '        <span class="brand-name">' + escapeHtml(id.nama) + "</span>" +
        '        <span class="brand-sub">' + escapeHtml(id.badgeSingkat) + "</span>" +
        "      </span>" +
        "    </a>" +
        '    <button type="button" class="nav-toggle" id="nav-close" aria-label="Tutup menu navigasi">' +
        getIcon("close") +
        "    </button>" +
        "  </div>" +
        '  <nav class="mobile-nav-list">' +
        navItems
          .map(function (item) {
            const activeCls = item.key === activePage ? " is-active" : "";
            return '<a class="mobile-nav-link' + activeCls + '" href="' + item.href + '">' + escapeHtml(item.label) + "</a>";
          })
          .join("") +
        '    <a class="mobile-nav-link' + (activePage === "ppdb" ? " is-active" : "") + '" href="' + ppdbHref + '">Info PPDB ' + escapeHtml(data.ppdb.tahunAjaran) + "</a>" +
        "  </nav>" +
        '  <div class="mobile-drawer-actions">' +
        '    <a href="' + ppdbHref + '" class="btn btn--primary">Info & Alur PPDB</a>' +
        '    <a href="' + buildWhatsAppUrl("ppdb") + '" target="_blank" rel="noopener noreferrer" class="btn btn--wa">' +
        getIcon("whatsapp") + " Tanya Admin via WA" +
        "    </a>" +
        "  </div>" +
        "</aside>";

      headerEl.insertAdjacentHTML("afterend", drawerHtml);
      bindHeaderEvents(headerEl);
    }

    const footerEl = document.getElementById("site-footer");
    if (footerEl) {
      const year = new Date().getFullYear();
      footerEl.className = "site-footer";
      footerEl.innerHTML =
        '<div class="container">' +
        '  <div class="footer-grid">' +
        '    <div class="footer-brand">' +
        '      <a href="' + homeHref + '" class="brand">' +
        '        <span class="' + brandMarkClass + '">' + getBrandMark(id) + "</span>" +
        '        <span class="brand-text">' +
        '          <span class="brand-name">' + escapeHtml(id.nama) + "</span>" +
        '          <span class="brand-sub">' + escapeHtml(id.subNama) + "</span>" +
        "        </span>" +
        "      </a>" +
        '      <p class="footer-desc">' + escapeHtml(id.tagline) + "</p>" +
        '      <span class="footer-badge-jsit">' + getIcon("shield") + " " + escapeHtml(id.badgeSingkat) + "</span>" +
        "    </div>" +
        '    <div>' +
        '      <h3 class="footer-title">Navigasi Cepat</h3>' +
        '      <ul class="footer-links">' +
        '        <li><a href="' + homeHref + '">Beranda</a></li>' +
        '        <li><a href="' + profilHref + '">Profil & Struktur Organisasi</a></li>' +
        '        <li><a href="' + programHref + '">Program & Ekstrakurikuler</a></li>' +
        '        <li><a href="' + galeriHref + '">Fasilitas & Galeri Kegiatan</a></li>' +
        '        <li><a href="' + ppdbHref + '">Info PPDB ' + escapeHtml(data.ppdb.tahunAjaran) + "</a></li>" +
        "      </ul>" +
        "    </div>" +
        '    <div>' +
        '      <h3 class="footer-title">Kontak & Layanan</h3>' +
        '      <ul class="footer-contact-list">' +
        '        <li class="footer-contact-item">' + getIcon("mapPin") + "<span>" + escapeHtml(id.alamat) + "</span></li>" +
        '        <li class="footer-contact-item">' + getIcon("clock") + "<span>" + escapeHtml(id.jamLayanan) + "</span></li>" +
        '        <li class="footer-contact-item">' + getIcon("whatsapp") + '<a href="' + buildWhatsAppUrl("umum") + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(wa.nomorTampil) + " (" + escapeHtml(wa.namaAdmin) + ")</a></li>" +
        '        <li class="footer-contact-item">' + getIcon("mail") + '<a href="mailto:' + escapeHtml(id.email) + '">' + escapeHtml(id.email) + "</a></li>" +
        "      </ul>" +
        '      <div class="footer-socials">' +
        '        <a class="social-btn" href="' + escapeHtml(id.sosialMedia.instagram) + '" target="_blank" rel="noopener noreferrer" aria-label="Instagram ' + escapeHtml(id.nama) + '">' + getIcon("instagram") + "</a>" +
        '        <a class="social-btn" href="' + escapeHtml(id.sosialMedia.youtube) + '" target="_blank" rel="noopener noreferrer" aria-label="YouTube ' + escapeHtml(id.nama) + '">' + getIcon("youtube") + "</a>" +
        '        <a class="social-btn" href="' + escapeHtml(id.sosialMedia.facebook) + '" target="_blank" rel="noopener noreferrer" aria-label="Facebook ' + escapeHtml(id.nama) + '">' + getIcon("facebook") + "</a>" +
        (id.sosialMedia.tiktok
          ? '        <a class="social-btn" href="' + escapeHtml(id.sosialMedia.tiktok) + '" target="_blank" rel="noopener noreferrer" aria-label="TikTok ' + escapeHtml(id.nama) + '">' + getIcon("tiktok") + "</a>"
          : "") +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        '  <div class="footer-bottom">' +
        "    <span>&copy; " + year + " " + escapeHtml(id.hakCipta) + ". Seluruh hak cipta dilindungi.</span>" +
        "    <span>Sekolah Dasar Islam Terpadu • " + escapeHtml(id.badgeSingkat) + "</span>" +
        "  </div>" +
        "</div>";
    }

    const waSlot = document.getElementById("wa-float-slot");
    if (waSlot) {
      const waContext = activePage === "ppdb" ? "ppdb" : "umum";
      waSlot.innerHTML =
        '<a class="wa-float' + (isHome ? " is-hidden" : "") + '" href="' + buildWhatsAppUrl(waContext) + '" target="_blank" rel="noopener noreferrer" aria-label="Chat ' + escapeHtml(wa.namaAdmin) + ' di WhatsApp">' +
        getIcon("whatsapp") +
        '<span class="wa-float-label">Tanya Admin</span>' +
        "</a>";

      const waFloat = waSlot.querySelector(".wa-float");
      if (waFloat) {
        let footerVisible = false;
        const updateWaVisibility = function () {
          const hideForHero = isHome && window.scrollY < 260;
          waFloat.classList.toggle("is-hidden", hideForHero || footerVisible);
        };
        window.addEventListener("scroll", updateWaVisibility, { passive: true });
        if (footerEl && typeof IntersectionObserver !== "undefined") {
          const footerObs = new IntersectionObserver(
            function (entries) {
              footerVisible = entries.some(function (entry) { return entry.isIntersecting; });
              updateWaVisibility();
            },
            { threshold: 0.05 }
          );
          footerObs.observe(footerEl);
        }
        updateWaVisibility();
      }
    }
  }

  function bindHeaderEvents(headerEl) {
    const toggleBtn = document.getElementById("nav-toggle");
    const closeBtn = document.getElementById("nav-close");
    const drawer = document.getElementById("mobile-drawer");
    const backdrop = document.getElementById("mobile-backdrop");

    function setOpen(open) {
      if (!drawer || !backdrop || !toggleBtn) return;
      drawer.classList.toggle("is-open", open);
      backdrop.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      backdrop.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) closeBtn.focus();
      if (!open) toggleBtn.focus();
    }

    if (toggleBtn) toggleBtn.addEventListener("click", function () { setOpen(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setOpen(false); });
    if (backdrop) backdrop.addEventListener("click", function () { setOpen(false); });

    if (drawer) {
      drawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () { setOpen(false); });
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });

    function onScroll() {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  window.SchoolSite = {
    escapeHtml: escapeHtml,
    buildWhatsAppUrl: buildWhatsAppUrl,
    pageUrl: pageUrl,
    getIcon: getIcon,
    getBrandMark: getBrandMark,
    renderLayout: renderLayout
  };
})();
