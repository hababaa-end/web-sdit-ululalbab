/**
 * ============================================================================
 * ANIMASI & INTERAKSI RINGAN — SDIT ULUL ALBAB
 * Pure Vanilla JS (GPU-friendly transform/opacity + prefers-reduced-motion)
 * ============================================================================
 */

(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initAll() {
    initScrollReveal();
    initWordRotator();
    initHeroParallax();
    initStatCounters();
    initGalleryAndLightbox();
    initTeacherFilter();
    initTestimonialSlider();
    initFaqAccordion();
  }

  /* 1. STAGGERED SCROLL REVEAL (IntersectionObserver, once) */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    items.forEach(function (el) { observer.observe(el); });
  }

  /* 2. HERO DYNAMIC WORD ROTATOR */
  function initWordRotator() {
    const el = document.getElementById("hero-rotator");
    const words =
      window.SCHOOL_DATA &&
      window.SCHOOL_DATA.hero &&
      Array.isArray(window.SCHOOL_DATA.hero.kataHighlight)
        ? window.SCHOOL_DATA.hero.kataHighlight
        : [];

    if (!el || words.length < 2 || prefersReducedMotion) return;

    let idx = 0;
    window.setInterval(function () {
      el.classList.add("is-exiting");
      window.setTimeout(function () {
        idx = (idx + 1) % words.length;
        el.textContent = words[idx];
        el.classList.remove("is-exiting");
        el.classList.add("is-entering");
        // Force reflow to restart smooth entrance
        void el.offsetWidth;
        el.classList.remove("is-entering");
      }, 250);
    }, 3200);
  }

  /* 3. SUBTLE DESKTOP PARALLAX ON HERO FLOATING BADGES */
  function initHeroParallax() {
    if (prefersReducedMotion) return;
    const cards = Array.from(document.querySelectorAll(".hero-float-card[data-parallax]"));
    if (!cards.length) return;

    let ticking = false;
    function update() {
      ticking = false;
      if (window.innerWidth < 1024) {
        cards.forEach(function (c) { c.style.marginTop = ""; });
        return;
      }
      const scrollRatio = Math.min(window.scrollY / 600, 1);
      cards.forEach(function (card) {
        const factor = parseFloat(card.dataset.parallax || "10");
        card.style.marginTop = (scrollRatio * factor).toFixed(1) + "px";
      });
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  }

  /* 4. ANIMATED STAT COUNTERS */
  function initStatCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    function animateCounter(el) {
      const target = parseInt(el.dataset.target || "0", 10);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";

      if (prefersReducedMotion || isNaN(target)) {
        el.textContent = prefix + target + suffix;
        return;
      }

      const duration = 1100;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = prefix + current + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          el.textContent = prefix + target + suffix;
        }
      }
      window.requestAnimationFrame(tick);
    }

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(function (el) { obs.observe(el); });
  }

  /* 5. GALERI FILTER KATEGORI & LIGHTBOX KEYBOARD-ACCESSIBLE */
  function initGalleryAndLightbox() {
    const filterWrap = document.getElementById("gallery-filters");
    const grid = document.getElementById("gallery-grid");
    const lightbox = document.getElementById("gallery-lightbox");
    if (!grid || !lightbox) return;

    const allData = (window.SCHOOL_DATA && window.SCHOOL_DATA.galeri) || [];
    const cards = Array.from(grid.querySelectorAll("[data-gallery-item]"));
    const imgEl = document.getElementById("lightbox-img");
    const catEl = document.getElementById("lightbox-cat");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-desc");
    const counterEl = document.getElementById("lightbox-counter");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");

    let activeCategory = "Semua";
    let activeIndices = allData.map(function (_, i) { return i; });
    let currentPos = 0;
    let lastTrigger = null;

    function updateFilter(cat) {
      activeCategory = cat;
      activeIndices = [];
      cards.forEach(function (card) {
        const idx = parseInt(card.dataset.index || "0", 10);
        const match = cat === "Semua" || card.dataset.category === cat;
        card.hidden = !match;
        if (match) activeIndices.push(idx);
      });
    }

    if (filterWrap) {
      const buttons = Array.from(filterWrap.querySelectorAll("[data-gallery-filter]"));
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          buttons.forEach(function (b) {
            const active = b === btn;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-selected", String(active));
          });
          updateFilter(btn.dataset.galleryFilter || "Semua");
        });
      });
    }

    function renderSlide() {
      if (!activeIndices.length) return;
      const dataIndex = activeIndices[currentPos];
      const item = allData[dataIndex];
      if (!item) return;

      imgEl.src = item.gambar;
      imgEl.alt = item.judul;
      catEl.textContent = item.kategori;
      titleEl.textContent = item.judul;
      descEl.textContent = item.deskripsi;
      counterEl.textContent = currentPos + 1 + " / " + activeIndices.length;
    }

    function openLightbox(dataIndex, triggerEl) {
      const pos = activeIndices.indexOf(dataIndex);
      currentPos = pos >= 0 ? pos : 0;
      lastTrigger = triggerEl || null;
      renderSlide();
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger) lastTrigger.focus();
    }

    function step(delta) {
      if (!activeIndices.length) return;
      currentPos = (currentPos + delta + activeIndices.length) % activeIndices.length;
      renderSlide();
    }

    cards.forEach(function (card) {
      card.addEventListener("click", function () {
        openLightbox(parseInt(card.dataset.index || "0", 10), card);
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { step(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { step(1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* 6. FILTER DEWAN GURU (profil.html) */
  function initTeacherFilter() {
    const filterWrap = document.getElementById("teacher-filters");
    const grid = document.getElementById("teachers-grid");
    if (!filterWrap || !grid) return;

    const buttons = Array.from(filterWrap.querySelectorAll("[data-teacher-filter]"));
    const cards = Array.from(grid.querySelectorAll("[data-teacher-item]"));

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const cat = btn.dataset.teacherFilter || "Semua";
        buttons.forEach(function (b) {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        cards.forEach(function (card) {
          card.hidden = !(cat === "Semua" || card.dataset.category === cat);
        });
      });
    });
  }

  /* 7. AUTO-PLAYING TESTIMONIAL SLIDER (PAUSE ON HOVER/INTERACTION) */
  function initTestimonialSlider() {
    const wrap = document.getElementById("testimonial-slider");
    const track = document.getElementById("testimonial-track");
    const dotsWrap = document.getElementById("testimonial-dots");
    const prevBtn = document.getElementById("testimonial-prev");
    const nextBtn = document.getElementById("testimonial-next");
    if (!wrap || !track || !dotsWrap) return;

    const slides = Array.from(track.children);
    if (!slides.length) return;

    let currentIndex = 0;
    let timer = null;
    let isPaused = false;

    function getPerView() {
      return window.innerWidth >= 820 ? 2 : 1;
    }

    function getMaxIndex() {
      return Math.max(0, slides.length - getPerView());
    }

    function buildDots() {
      const count = getMaxIndex() + 1;
      dotsWrap.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot" + (i === currentIndex ? " is-active" : "");
        dot.setAttribute("aria-label", "Ke testimoni " + (i + 1));
        dot.setAttribute("aria-selected", String(i === currentIndex));
        dot.addEventListener("click", function () {
          goTo(i);
          restartAutoPlay();
        });
        dotsWrap.appendChild(dot);
      }
    }

    function goTo(index) {
      const maxIndex = getMaxIndex();
      if (index > maxIndex) currentIndex = 0;
      else if (index < 0) currentIndex = maxIndex;
      else currentIndex = index;

      const percent = (100 / getPerView()) * currentIndex;
      track.style.transform = "translateX(-" + percent + "%)";

      Array.from(dotsWrap.children).forEach(function (dot, i) {
        const active = i === currentIndex;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
      });
    }

    function startAutoPlay() {
      if (prefersReducedMotion) return;
      stopAutoPlay();
      timer = window.setInterval(function () {
        if (!isPaused) goTo(currentIndex + 1);
      }, 5000);
    }

    function stopAutoPlay() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function restartAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(currentIndex - 1);
        restartAutoPlay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(currentIndex + 1);
        restartAutoPlay();
      });
    }

    wrap.addEventListener("mouseenter", function () { isPaused = true; });
    wrap.addEventListener("mouseleave", function () { isPaused = false; });
    wrap.addEventListener("focusin", function () { isPaused = true; });
    wrap.addEventListener("focusout", function () { isPaused = false; });
    wrap.addEventListener("touchstart", function () { isPaused = true; }, { passive: true });

    let lastPerView = getPerView();
    window.addEventListener("resize", function () {
      const pv = getPerView();
      if (pv !== lastPerView) {
        lastPerView = pv;
        if (currentIndex > getMaxIndex()) currentIndex = getMaxIndex();
        buildDots();
        goTo(currentIndex);
      }
    });

    buildDots();
    goTo(0);
    startAutoPlay();
  }

  /* 8. SMOOTH FAQ ACCORDION (ppdb.html) */
  function initFaqAccordion() {
    const list = document.getElementById("faq-accordion");
    if (!list) return;

    const items = Array.from(list.querySelectorAll(".faq-item"));
    items.forEach(function (item) {
      const btn = item.querySelector(".faq-trigger");
      if (!btn) return;
      btn.addEventListener("click", function () {
        const isOpen = item.classList.contains("is-open");
        // Tutup item lain agar rapi dan fokus
        items.forEach(function (other) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  window.SchoolAnimations = {
    initAll: initAll
  };
})();
