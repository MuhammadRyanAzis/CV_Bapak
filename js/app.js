/* ==========================================================================
   CV. VISINDO CITRA WARDHANI — Shared Interactive Engine & Layout Shell
   Works seamlessly via HTTP server OR direct file:// open across all devices.
   ========================================================================== */
(function () {
  const LANG_KEY = "vcw_lang";
  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "id";
  const langListeners = [];

  function getLang() {
    return currentLang;
  }

  function t(path) {
    const parts = path.split(".");
    let obj = window.VCW_I18N[currentLang];
    for (const p of parts) {
      if (obj && Object.prototype.hasOwnProperty.call(obj, p)) obj = obj[p];
      else return path;
    }
    return obj;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function brandSvg() {
    return `
      <svg class="brand-mark" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect x="1.5" y="1.5" width="41" height="41" rx="8" fill="#172C42" stroke="#D97706" stroke-width="2"/>
        <path d="M9 14L15 30L21 14" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M25 14H34M25 22H32M25 30H34" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="34" cy="22" r="2" fill="#FFFFFF"/>
      </svg>`;
  }

  function blueprintSvg() {
    return `
      <svg class="hero-blueprint-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g stroke="#94A3B8" stroke-width="0.9" fill="none">
          <path class="bp-line" d="M-20 120 H420 L480 180 H1220" />
          <path class="bp-line" d="M-20 480 H680 L740 420 H1220" />
          <circle cx="960" cy="240" r="145" stroke-dasharray="6 6" />
          <circle cx="960" cy="240" r="102" stroke="#F59E0B" stroke-opacity="0.45" />
          <line x1="960" y1="70" x2="960" y2="410" stroke-dasharray="4 6" />
          <line x1="790" y1="240" x2="1130" y2="240" stroke-dasharray="4 6" />
        </g>
        <g fill="#F59E0B">
          <circle class="bp-pulse" cx="480" cy="180" r="4.5" />
          <circle class="bp-pulse" cx="740" cy="420" r="4.5" />
          <circle class="bp-pulse" cx="960" cy="240" r="5" />
        </g>
      </svg>`;
  }

  function navItems() {
    return [
      { id: "home", href: "/", key: "nav.home" },
      { id: "about", href: "/tentang", key: "nav.about" },
      { id: "services", href: "/layanan", key: "nav.services" },
      { id: "portfolio", href: "/portofolio", key: "nav.portfolio" },
      { id: "clients", href: "/klien", key: "nav.clients" },
      { id: "facilities", href: "/fasilitas", key: "nav.facilities" },
      { id: "contact", href: "/kontak", key: "nav.contact" }
    ];
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;
    const active = document.body.dataset.page || "home";
    const items = navItems();

    host.className = "site-header";
    host.innerHTML = `
      <div class="container nav-bar">
        <a href="/" class="brand-link" aria-label="CV. Visindo Citra Wardhani">
          ${brandSvg()}
          <span class="brand-text">
            <span class="brand-name">CV. VISINDO CITRA WARDHANI</span>
            <span class="brand-sub">Engineering · Boiler · Steel Works</span>
          </span>
        </a>
        <nav aria-label="Primary Navigation">
          <ul class="nav-links">
            ${items.map(it => `<li><a href="${it.href}" class="${it.id === active ? "is-active" : ""}" data-i18n="${it.key}">${t(it.key)}</a></li>`).join("")}
          </ul>
        </nav>
        <div class="nav-actions">
          <div class="lang-switch" role="group" aria-label="Language Switcher">
            <button type="button" class="lang-btn ${currentLang === "id" ? "is-active" : ""}" data-lang="id">ID</button>
            <button type="button" class="lang-btn ${currentLang === "en" ? "is-active" : ""}" data-lang="en">EN</button>
          </div>
          <a href="/kontak#rfq" class="btn btn--primary nav-cta" data-i18n="nav.cta">${t("nav.cta")}</a>
          <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Toggle Menu" aria-expanded="false">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    // Render mobile drawer
    let drawer = document.getElementById("mobile-drawer");
    if (!drawer) {
      drawer = document.createElement("div");
      drawer.id = "mobile-drawer";
      drawer.className = "mobile-drawer";
      document.body.appendChild(drawer);
    }
    drawer.innerHTML = `
      ${items.map(it => `<a href="${it.href}" class="${it.id === active ? "is-active" : ""}" data-i18n="${it.key}"><span>${t(it.key)}</span><span>→</span></a>`).join("")}
      <a href="/kontak#rfq" class="drawer-cta" data-i18n="nav.cta">${t("nav.cta")}</a>
    `;

    // Toggle logic
    const toggleBtn = document.getElementById("nav-toggle");
    toggleBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    drawer.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    // Language switchers
    host.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });

    window.addEventListener("scroll", () => {
      host.classList.toggle("is-scrolled", window.scrollY > 18);
    }, { passive: true });
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;
    const c = window.VCW_DATA.company;
    host.className = "site-footer";
    host.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="/" class="brand-link" style="margin-bottom:14px;">
              ${brandSvg()}
              <span class="brand-text">
                <span class="brand-name">CV. VISINDO CITRA WARDHANI</span>
                <span class="brand-sub">Est. 2003 · Track Record Since 1995</span>
              </span>
            </a>
            <p style="font-size:0.88rem;line-height:1.6;margin:0;color:#94a3b8;" data-i18n="footer.desc">${t("footer.desc")}</p>
          </div>
          <div>
            <div class="footer-title" data-i18n="footer.navTitle">${t("footer.navTitle")}</div>
            <ul class="footer-links">
              ${navItems().map(it => `<li><a href="${it.href}" data-i18n="${it.key}">${t(it.key)}</a></li>`).join("")}
            </ul>
          </div>
          <div>
            <div class="footer-title" data-i18n="footer.capTitle">${t("footer.capTitle")}</div>
            <ul class="footer-links">
              <li><a href="/portofolio?category=boiler" data-i18n="categoriesShort.boiler">${t("categoriesShort.boiler")}</a></li>
              <li><a href="/portofolio?category=pressure-vessel" data-i18n="categoriesShort.pressure-vessel">${t("categoriesShort.pressure-vessel")}</a></li>
              <li><a href="/portofolio?category=construction" data-i18n="categoriesShort.construction">${t("categoriesShort.construction")}</a></li>
              <li><a href="/portofolio?category=machinery" data-i18n="categoriesShort.machinery">${t("categoriesShort.machinery")}</a></li>
              <li><a href="/portofolio?category=piping" data-i18n="categoriesShort.piping">${t("categoriesShort.piping")}</a></li>
              <li><a href="/portofolio?category=maintenance" data-i18n="categoriesShort.maintenance">${t("categoriesShort.maintenance")}</a></li>
            </ul>
          </div>
          <div>
            <div class="footer-title" data-i18n="footer.contactTitle">${t("footer.contactTitle")}</div>
            <ul class="footer-links">
              <li><span class="mono" style="color:var(--amber-400);">Workshop (${esc(c.workshopArea)}):</span><br/>${esc(c.workshopAddress)}</li>
              <li><span class="mono" style="color:var(--amber-400);">Office:</span> ${esc(c.address)}</li>
              <li><span class="mono" style="color:var(--amber-400);">Email:</span> <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
              <li><span class="mono" style="color:var(--amber-400);">Fax:</span> ${esc(c.fax)}</li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2003–2026 <span data-i18n="footer.copyright">${t("footer.copyright")}</span></span>
          <span data-i18n="footer.sourceNote">${t("footer.sourceNote")}</span>
        </div>
      </div>
    `;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const val = t(el.dataset.i18n);
      if (typeof val === "string") {
        // Keep arrow span inside mobile drawer links
        if (el.closest(".mobile-drawer") && el.querySelector("span")) {
          el.querySelector("span").textContent = val;
        } else {
          el.textContent = val;
        }
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const val = t(el.dataset.i18nPlaceholder);
      if (typeof val === "string") el.placeholder = val;
    });
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
    });
    langListeners.forEach(fn => fn(currentLang));
  }

  function setLang(lang) {
    if (lang !== "id" && lang !== "en") return;
    currentLang = lang;
    localStorage.setItem(LANG_KEY, lang);
    applyTranslations();
  }

  function onLangChange(fn) {
    langListeners.push(fn);
  }

  /* Universal Gallery Lightbox (Next/Prev + Keyboard + Touch Swipe) */
  function initLightbox() {
    let box = document.getElementById("vcw-lightbox");
    if (!box) {
      box = document.createElement("div");
      box.id = "vcw-lightbox";
      box.className = "lightbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.innerHTML = `
        <div class="lightbox-inner">
          <div class="lightbox-stage" id="vcw-lb-stage">
            <button type="button" class="lightbox-nav lightbox-nav--prev" id="vcw-lb-prev" aria-label="Previous">‹</button>
            <img id="vcw-lb-img" src="" alt="" />
            <button type="button" class="lightbox-nav lightbox-nav--next" id="vcw-lb-next" aria-label="Next">›</button>
          </div>
          <div class="lightbox-bar">
            <div class="lightbox-meta">
              <span class="lightbox-counter" id="vcw-lb-counter"></span>
              <span id="vcw-lb-cap"></span>
            </div>
            <button type="button" class="lightbox-close" id="vcw-lb-close" aria-label="Close">×</button>
          </div>
        </div>`;
      document.body.appendChild(box);
    }

    let galleryItems = [];
    let currentIdx = 0;

    function showSlide(idx) {
      if (!galleryItems.length) return;
      currentIdx = (idx + galleryItems.length) % galleryItems.length;
      const item = galleryItems[currentIdx];
      const img = document.getElementById("vcw-lb-img");
      img.src = item.src;
      img.alt = item.cap || "";
      document.getElementById("vcw-lb-cap").textContent = item.cap || "";
      const counter = document.getElementById("vcw-lb-counter");
      counter.textContent = galleryItems.length > 1
        ? `${currentIdx + 1} / ${galleryItems.length}${item.tag ? " · " + item.tag : ""}`
        : (item.tag || "");
      const showNav = galleryItems.length > 1 ? "inline-flex" : "none";
      document.getElementById("vcw-lb-prev").style.display = showNav;
      document.getElementById("vcw-lb-next").style.display = showNav;
    }

    const close = () => {
      box.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    box.addEventListener("click", e => { if (e.target === box) close(); });
    document.getElementById("vcw-lb-close").addEventListener("click", close);
    document.getElementById("vcw-lb-prev").addEventListener("click", () => showSlide(currentIdx - 1));
    document.getElementById("vcw-lb-next").addEventListener("click", () => showSlide(currentIdx + 1));

    // Touch swipe support for mobile/tablet
    let touchStartX = 0;
    const stage = document.getElementById("vcw-lb-stage");
    stage.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40 && galleryItems.length > 1) {
        showSlide(dx < 0 ? currentIdx + 1 : currentIdx - 1);
      }
    }, { passive: true });

    document.addEventListener("keydown", e => {
      if (!box.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft" && galleryItems.length > 1) showSlide(currentIdx - 1);
      else if (e.key === "ArrowRight" && galleryItems.length > 1) showSlide(currentIdx + 1);
    });

    document.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      const trigger = e.target.closest("[data-lightbox-src]");
      if (!trigger) return;
      const group = trigger.dataset.lightboxGroup;
      const selector = group ? `[data-lightbox-src][data-lightbox-group="${group}"]` : "[data-lightbox-src]";
      const nodes = Array.from(document.querySelectorAll(selector));
      galleryItems = nodes.map(n => ({
        src: n.dataset.lightboxSrc,
        cap: n.dataset.lightboxCaptionKey ? t(n.dataset.lightboxCaptionKey) : (n.dataset.lightboxCaption || ""),
        tag: n.dataset.lightboxTagKey ? t(n.dataset.lightboxTagKey) : (n.dataset.lightboxTag || "")
      }));
      const clickedIdx = Math.max(0, nodes.indexOf(trigger));
      showSlide(clickedIdx);
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
    });
  }

  /* Scroll Reveal & Counters */
  function initReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
    els.forEach(el => io.observe(el));
    // Safety fallback so nothing remains hidden on short/fast scroll
    setTimeout(() => {
      document.querySelectorAll(".reveal").forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight + 120) el.classList.add("is-visible");
      });
    }, 350);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const animate = el => {
      if (el.dataset.counted) return;
      el.dataset.counted = "1";
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const dur = 950;
      const step = now => {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(target * eased);
        el.innerHTML = val.toLocaleString("id-ID") + (suffix ? `<span>${esc(suffix)}</span>` : "");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animate);
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animate(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    counters.forEach(c => io.observe(c));
  }

  function toast(msg) {
    let el = document.getElementById("vcw-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "vcw-toast";
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("is-show"), 3200);
  }

  function injectBlueprint() {
    document.querySelectorAll("[data-blueprint]").forEach(host => {
      host.insertAdjacentHTML("afterbegin", blueprintSvg());
    });
  }

  window.VCW = {
    getLang,
    setLang,
    t,
    esc,
    onLangChange,
    toast,
    initReveal
  };

  function initFileProtocolFallback() {
    if (window.location.protocol !== "file:") return;
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/")) return;
      e.preventDefault();
      const match = href.match(/^\/([^?#]*)(.*)$/);
      const page = match && match[1] ? `${match[1]}.html` : "index.html";
      window.location.href = page + (match ? match[2] : "");
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    injectBlueprint();
    initLightbox();
    initFileProtocolFallback();
    applyTranslations();
    initReveal();
    initCounters();
  });
})();
