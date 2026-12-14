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
    initStatCounters();
    initDailyStoryTimeline();
    initGalleryAndLightbox();
    initTeacherFilter();
    initWowTestimonials();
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
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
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
        void el.offsetWidth;
        el.classList.remove("is-entering");
      }, 260);
    }, 3200);
  }

  /* 3. ANIMATED STAT COUNTERS */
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
      { threshold: 0.25 }
    );

    counters.forEach(function (el) { obs.observe(el); });
  }

  /* 4. INTERACTIVE VISUAL STORY TIMELINE — "SEHARI BERSAMA KAMI" */
  function initDailyStoryTimeline() {
    const showcase = document.getElementById("daily-showcase");
    const stage = document.getElementById("story-stage");
    const stepsWrap = document.getElementById("story-steps");
    const imgEl = document.getElementById("story-img");
    const clockEl = document.getElementById("story-clock");
    const tagEl = document.getElementById("story-tag");
    const titleEl = document.getElementById("story-title");
    const descEl = document.getElementById("story-desc");

    const items =
      window.SCHOOL_DATA &&
      window.SCHOOL_DATA.program &&
      Array.isArray(window.SCHOOL_DATA.program.sehariBersamaKami)
        ? window.SCHOOL_DATA.program.sehariBersamaKami
        : [];

    if (!showcase || !stage || !stepsWrap || !items.length) return;

    const buttons = Array.from(stepsWrap.querySelectorAll("[data-story-index]"));
    const clockSvg = window.SchoolSite ? window.SchoolSite.getIcon("clock") : "";
    let activeIdx = 0;
    let isPaused = false;
    let timer = null;

    function selectStep(index, animate) {
      const nextIdx = ((index % items.length) + items.length) % items.length;
      const item = items[nextIdx];
      activeIdx = nextIdx;

      buttons.forEach(function (btn, i) {
        const isActive = i === nextIdx;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
        // Restart progress bar CSS animation cleanly
        const bar = btn.querySelector(".story-step-progress");
        if (bar && isActive) {
          bar.style.animation = "none";
          void bar.offsetWidth;
          bar.style.animation = "";
        }
      });

      const applyContent = function () {
        imgEl.src = item.gambar;
        imgEl.alt = item.judul;
        clockEl.innerHTML = clockSvg + " " + item.waktu + " WIB";
        tagEl.textContent = item.tag;
        titleEl.textContent = item.judul;
        descEl.textContent = item.deskripsi;
      };

      if (animate && !prefersReducedMotion) {
        stage.classList.add("is-switching");
        window.setTimeout(function () {
          applyContent();
          stage.classList.remove("is-switching");
        }, 180);
      } else {
        applyContent();
      }
    }

    function startTimer() {
      if (prefersReducedMotion) return;
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(function () {
        if (!isPaused) selectStep(activeIdx + 1, true);
      }, 5500);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = parseInt(btn.dataset.storyIndex || "0", 10);
        selectStep(idx, true);
        startTimer();
      });
    });

    showcase.addEventListener("mouseenter", function () {
      isPaused = true;
      showcase.classList.add("is-paused");
    });
    showcase.addEventListener("mouseleave", function () {
      isPaused = false;
      showcase.classList.remove("is-paused");
    });
    showcase.addEventListener("focusin", function () {
      isPaused = true;
      showcase.classList.add("is-paused");
    });
    showcase.addEventListener("focusout", function () {
      isPaused = false;
      showcase.classList.remove("is-paused");
    });

    startTimer();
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

    let activeIndices = allData.map(function (_, i) { return i; });
    let currentPos = 0;
    let lastTrigger = null;

    function updateFilter(cat) {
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

  /* 7. TESTIMONI "WOW" — INTERACTIVE EDITORIAL SPOTLIGHT + STORY DECK */
  function initWowTestimonials() {
    const section = document.getElementById("testimoni");
    const spotlight = document.getElementById("wow-spotlight");
    const deck = document.getElementById("wow-deck");
    const sorotanEl = document.getElementById("wow-sorotan");
    const quoteEl = document.getElementById("wow-quote");
    const avatarEl = document.getElementById("wow-avatar");
    const nameEl = document.getElementById("wow-name");
    const roleEl = document.getElementById("wow-role");
    const progressEl = document.getElementById("wow-progress");
    const prevBtn = document.getElementById("wow-prev");
    const nextBtn = document.getElementById("wow-next");

    const list = (window.SCHOOL_DATA && window.SCHOOL_DATA.testimoni) || [];
    if (!section || !spotlight || !deck || !list.length) return;

    const deckButtons = Array.from(deck.querySelectorAll("[data-testi-index]"));
    let activeIdx = 0;
    let isPaused = false;
    let timer = null;

    function restartProgress() {
      if (!progressEl || prefersReducedMotion) return;
      progressEl.style.animation = "none";
      void progressEl.offsetWidth;
      progressEl.style.animation = "";
    }

    function showTestimonial(index, animate) {
      const nextIdx = ((index % list.length) + list.length) % list.length;
      const t = list[nextIdx];
      activeIdx = nextIdx;

      deckButtons.forEach(function (btn, i) {
        const active = i === nextIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      const apply = function () {
        sorotanEl.textContent = t.sorotan || "";
        quoteEl.innerHTML = "&ldquo;" + (window.SchoolSite ? window.SchoolSite.escapeHtml(t.kutipan) : t.kutipan) + "&rdquo;";
        avatarEl.src = t.foto;
        avatarEl.alt = t.nama;
        nameEl.textContent = t.nama;
        roleEl.textContent = t.peran;
        restartProgress();
      };

      if (animate && !prefersReducedMotion) {
        spotlight.classList.add("is-switching");
        window.setTimeout(function () {
          apply();
          spotlight.classList.remove("is-switching");
        }, 180);
      } else {
        apply();
      }
    }

    function startTimer() {
      if (prefersReducedMotion) return;
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(function () {
        if (!isPaused) showTestimonial(activeIdx + 1, true);
      }, 6000);
    }

    deckButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = parseInt(btn.dataset.testiIndex || "0", 10);
        showTestimonial(idx, true);
        startTimer();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showTestimonial(activeIdx - 1, true);
        startTimer();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showTestimonial(activeIdx + 1, true);
        startTimer();
      });
    }

    section.addEventListener("mouseenter", function () {
      isPaused = true;
      section.classList.add("is-paused");
    });
    section.addEventListener("mouseleave", function () {
      isPaused = false;
      section.classList.remove("is-paused");
    });
    section.addEventListener("focusin", function () {
      isPaused = true;
      section.classList.add("is-paused");
    });
    section.addEventListener("focusout", function () {
      isPaused = false;
      section.classList.remove("is-paused");
    });

    startTimer();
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
