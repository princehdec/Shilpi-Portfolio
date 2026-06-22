/* ============================================================
   initInteractions — Vanilla JS interactions for Shilpi Portfolio
   Called from App.jsx useEffect after React mounts the DOM.
   Returns a cleanup function.
   ============================================================ */

export default function initInteractions() {
  const cleanups = [];

  function on(elm, event, handler, opts) {
    elm.addEventListener(event, handler, opts);
    cleanups.push(() => elm.removeEventListener(event, handler, opts));
  }

  // ── NAV SCROLL CLASS ────────────────────────────────────────────────
  const nav = document.getElementById("nav");
  if (nav) {
    const onNavScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
    on(window, "scroll", onNavScroll, { passive: true });
  }

  // ── REVEAL ON SCROLL ────────────────────────────────────────────────
  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          revealIO.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal, .g-item, .tile").forEach((el) => revealIO.observe(el));
  cleanups.push(() => revealIO.disconnect());

  // ── GALLERY FILTERS ─────────────────────────────────────────────────
  const galleryItems = document.querySelectorAll("#galleryGrid .g-item");
  let activeCategory = "all";
  let activeRender = "all";

  function matchesRender(el, render) {
    if (render === "all") return true;
    const tag = (el.querySelector(".tag")?.textContent || "").toLowerCase();
    if (render === "vray") return tag.includes("v-ray");
    if (render === "model") return tag.includes("sketchup") || tag.includes("3ds max");
    if (render === "drawing") return tag.includes("drawing") || tag.includes("autocad") || tag.includes("plan");
    return true;
  }

  function applyFilters() {
    galleryItems.forEach((it) => {
      const catMatch = activeCategory === "all" || it.dataset.cat === activeCategory;
      const renderMatch = matchesRender(it, activeRender);
      it.dataset.hidden = (catMatch && renderMatch) ? "false" : "true";
    });
  }

  // Category filters
  document.querySelectorAll(".filter[data-filter]").forEach((f) => {
    on(f, "click", function() {
      document.querySelectorAll(".filter[data-filter]").forEach((x) => x.classList.remove("active"));
      this.classList.add("active");
      activeCategory = this.dataset.filter;
      applyFilters();
    });
  });

  // Render quality filters
  document.querySelectorAll(".filter[data-filter-render]").forEach((f) => {
    on(f, "click", function() {
      document.querySelectorAll(".filter[data-filter-render]").forEach((x) => x.classList.remove("active"));
      this.classList.add("active");
      activeRender = this.dataset.filterRender;
      applyFilters();
    });
  });

  // ── LIGHTBOX ────────────────────────────────────────────────────────
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  const lbClose = document.getElementById("lbClose");
  const lbPrev = document.getElementById("lbPrev");
  const lbNext = document.getElementById("lbNext");
  let lbList = [];
  let lbIdx = 0;

  function openLB(i) {
    lbIdx = i;
    const item = lbList[i];
    lbImg.src = item.src;
    lbCap.textContent = item.title || "";
    lb.classList.add("open");
    requestAnimationFrame(() => lb.classList.add("show"));
    document.body.style.overflow = "hidden";
  }
  function closeLB() {
    lb.classList.remove("show");
    setTimeout(() => {
      lb.classList.remove("open");
      document.body.style.overflow = "";
    }, 500);
  }
  function navLB(dir) {
    lbIdx = (lbIdx + dir + lbList.length) % lbList.length;
    openLB(lbIdx);
  }

  if (lb && lbImg && lbCap && lbClose && lbPrev && lbNext) {
    document.querySelectorAll("[data-lightbox]").forEach((el) => {
      on(el, "click", () => {
        const parent = el.closest(".gallery-grid, .featured-grid");
        const peers = parent
          ? parent.querySelectorAll("[data-lightbox]")
          : [el];
        lbList = Array.from(peers)
          .filter((p) => p.dataset.hidden !== "true")
          .map((p) => ({
            src: p.dataset.lightbox,
            title: p.dataset.title || "",
          }));
        const idx = lbList.findIndex((p) => p.src === el.dataset.lightbox);
        openLB(Math.max(0, idx));
      });
    });

    on(lbClose, "click", closeLB);
    on(lb, "click", (e) => { if (e.target === lb) closeLB(); });
    on(lbPrev, "click", (e) => { e.stopPropagation(); navLB(-1); });
    on(lbNext, "click", (e) => { e.stopPropagation(); navLB(1); });

    const onKey = (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") navLB(-1);
      if (e.key === "ArrowRight") navLB(1);
    };
    on(document, "keydown", onKey);

    // Touch swipe
    let lbTouchX = 0;
    on(lb, "touchstart", (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
    on(lb, "touchend", (e) => {
      const dx = e.changedTouches[0].clientX - lbTouchX;
      if (Math.abs(dx) > 50) navLB(dx < 0 ? 1 : -1);
    });
  }

  // ── THEME TOGGLE ────────────────────────────────────────────────────
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
    on(themeToggle, "click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // ── SCROLL PROGRESS BAR ─────────────────────────────────────────────
  const scrollProgress = document.getElementById("scrollProgress");
  if (scrollProgress) {
    on(window, "scroll", () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + "%";
    }, { passive: true });
  }

  // ── BEFORE / AFTER SLIDER ───────────────────────────────────────────
  document.querySelectorAll("[data-ba]").forEach((ba) => {
    let dragging = false;

    function setPos(clientX) {
      const rect = ba.getBoundingClientRect();
      const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
      ba.style.setProperty("--pos", pct + "%");
      ba.classList.add("dragged");
    }

    on(ba, "mousedown", (e) => { dragging = true; setPos(e.clientX); e.preventDefault(); });
    on(window, "mousemove", (e) => { if (dragging) setPos(e.clientX); });
    on(window, "mouseup", () => { dragging = false; });

    on(ba, "touchstart", (e) => { dragging = true; setPos(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
    on(window, "touchmove", (e) => { if (dragging) setPos(e.touches[0].clientX); }, { passive: true });
    on(window, "touchend", () => { dragging = false; });
  });

  // ── MOBILE HAMBURGER MENU ──────────────────────────────────────────
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileClose = document.getElementById("mobileClose");

  if (hamburger && mobileMenu && mobileClose) {
    function openMenu() {
      hamburger.classList.add("active");
      hamburger.setAttribute("aria-expanded", "true");
      mobileMenu.classList.add("open");
      mobileMenu.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function closeMenu() {
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    on(hamburger, "click", () => {
      mobileMenu.classList.contains("open") ? closeMenu() : openMenu();
    });
    on(mobileClose, "click", closeMenu);
    mobileMenu.querySelectorAll("a").forEach((a) => on(a, "click", closeMenu));

    const onEscMenu = (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) closeMenu();
    };
    on(document, "keydown", onEscMenu);
  }

  // ── ANIMATED STAT COUNTERS ──────────────────────────────────────────
  function animateCount(el, target, suffix, duration) {
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const raw = el.dataset.count;
        const suffix = el.dataset.suffix || "";
        animateCount(el, parseInt(raw), suffix, 1400);
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll(".stat .num").forEach((el) => {
    const text = el.textContent.trim();
    if (text.startsWith("50")) {
      el.dataset.count = "50";
      el.dataset.suffix = "+";
      el.textContent = "0+";
    } else if (text === "5") {
      el.dataset.count = "5";
      el.dataset.suffix = "";
      el.textContent = "0";
    } else if (text === "2 mo") {
      el.dataset.count = "2";
      el.dataset.suffix = " mo";
      el.textContent = "0 mo";
    }
    statObserver.observe(el);
  });
  cleanups.push(() => statObserver.disconnect());

  // ── BACK TO TOP ─────────────────────────────────────────────────────
  const backTop = document.getElementById("backTop");
  if (backTop) {
    on(window, "scroll", () => {
      backTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
    on(backTop, "click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  // ── CONTACT FORM (Web3Forms) ────────────────────────────────────────
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  const formResult = document.getElementById("formResult");
  const frIcon = document.getElementById("frIcon");
  const frTitle = document.getElementById("frTitle");
  const frMessage = document.getElementById("frMessage");
  const frAction = document.getElementById("frAction");

  if (contactForm && formResult && frIcon && frTitle && frMessage && frAction) {
    const ICON_CHECK = '<polyline points="5 12 10 17 19 7"/>';
    const ICON_ERROR = '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>';

    function showResult(type, title, message, actionLabel) {
      formResult.classList.remove("success", "error", "in");
      formResult.classList.add("show", type);
      frIcon.innerHTML = type === "success" ? ICON_CHECK : ICON_ERROR;
      frTitle.textContent = title;
      frMessage.textContent = message;
      frAction.textContent = actionLabel;
      void formResult.offsetWidth;
      formResult.classList.add("in");
      setTimeout(() => formResult.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
    }

    function hideResult() {
      formResult.classList.remove("in");
      setTimeout(() => formResult.classList.remove("show", "success", "error"), 350);
    }

    on(frAction, "click", () => {
      const wasError = formResult.classList.contains("error");
      hideResult();
      if (wasError) {
        document.getElementById("cf-message")?.focus();
      } else {
        document.getElementById("cf-name")?.focus();
      }
    });

    on(contactForm, "submit", async (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const name = document.getElementById("cf-name")?.value.trim() || "";
      const email = document.getElementById("cf-email")?.value.trim() || "";
      const subject = document.getElementById("cf-subject")?.value.trim() || "Portfolio Enquiry";
      const message = document.getElementById("cf-message")?.value.trim() || "";
      const projectType = document.getElementById("cf-project-type")?.value || "";
      const budget = document.getElementById("cf-budget")?.value || "";
      const timeline = document.getElementById("cf-timeline")?.value || "";

      if (formStatus) formStatus.textContent = "";

      if (!name || !email || !message) {
        if (formStatus) formStatus.textContent = "Please fill in your name, email and message.";
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending\u2026";
      }

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: "0e981b2d-d96e-4355-94c1-57d5ce22a50f",
            name,
            email,
            subject,
            message,
            project_type: projectType,
            budget,
            timeline,
            from_name: "Shilpi Sharma Portfolio",
          }),
        });
        const data = await res.json();
        if (data.success) {
          contactForm.reset();
          showResult(
            "success",
            "Message sent \u2713",
            `Thanks ${name.split(" ")[0]} \u2014 your note is on its way. I'll reply to ${email} within 1\u20132 business days.`,
            "Send another \u2192"
          );
        } else {
          throw new Error(data.message || "Submission failed");
        }
      } catch {
        showResult(
          "error",
          "Couldn't send",
          "Something went wrong. Please email me directly at shilpi@thedesignfairy.in or try again.",
          "Try again"
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send Message \u2192";
        }
      }
    });
  }

  // ── COST ESTIMATOR ──────────────────────────────────────────────────
  initEstimator(on);

  // ── FAQ ACCORDION ───────────────────────────────────────────────────
  document.querySelectorAll(".faq-q").forEach((btn) => {
    const item = btn.closest(".faq-item");
    on(btn, "click", () => {
      const isOpen = item.classList.contains("open");
      // Close all others first
      document.querySelectorAll(".faq-item.open").forEach((el) => {
        if (el !== item) {
          el.classList.remove("open");
          el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });

  // ── TECH DRAWINGS TOGGLE ───────────────────────────────────────────
  const techToggle = document.getElementById("techToggle");
  if (techToggle) {
    let expanded = false;
    const hiddenItems = document.querySelectorAll("#technical .g-item[data-tech-hidden]");
    const hiddenCount = hiddenItems.length;
    techToggle.textContent = `View All Drawings (${hiddenCount}) ↓`;
    on(techToggle, "click", () => {
      expanded = !expanded;
      hiddenItems.forEach((el) => {
        if (expanded) {
          el.removeAttribute("data-tech-hidden");
        } else {
          el.setAttribute("data-tech-hidden", "");
        }
      });
      techToggle.innerHTML = expanded ? "Show Less ↑" : `View All Drawings (${hiddenCount}) ↓`;
    });
  }

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

/* ============================================================
   COST ESTIMATOR (multi-step wizard)
   ============================================================ */
function initEstimator(on) {
  const EST_ROOMS = {
    living:  { label: "Living Room",   rates: { essentials: [60000, 120000],  premium: [150000, 300000],   luxe: [350000, 700000] } },
    kitchen: { label: "Modular Kitchen", rates: { essentials: [120000, 250000], premium: [300000, 550000],   luxe: [650000, 1100000] } },
    bedroom: { label: "Bedroom",       rates: { essentials: [60000, 120000],  premium: [150000, 280000],   luxe: [350000, 600000] } },
    bathroom:{ label: "Bathroom",      rates: { essentials: [40000, 80000],   premium: [100000, 175000],   luxe: [225000, 450000] } },
    dining:  { label: "Dining Area",   rates: { essentials: [30000, 60000],   premium: [80000, 160000],    luxe: [200000, 400000] } },
  };

  const EST_PACKAGES = [
    { id: "essentials", name: "Essentials", symb: "(\u20B9\u20B9)", blurb: "A range of essential home interior solutions perfect for a smart, livable starter home.", feats: ["Affordable Indian brands", "Clean, functional layouts", "Core modular & storage"] },
    { id: "premium",    name: "Premium",    symb: "(\u20B9\u20B9\u20B9)", blurb: "Superior materials and brand choices that lift your interiors to the next level.", feats: ["Mid-range pricing", "Designer modular & lighting", "Wider finish & accessory range"] },
    { id: "luxe",       name: "Luxe",       symb: "(\u20B9\u20B9\u20B9\u20B9)", blurb: "High-end brands, premium finishes, and the detailing of a bespoke home.", feats: ["Imported marble & veneer", "Luxury fittings (Kohler, Jaquar Artize, Hafele)", "Custom joinery & lighting design"] },
  ];

  const BHK_OPTS = [
    { id: "1", label: "1 BHK",  hasSub: false, mult: 0.85, default: { living:1, kitchen:1, bedroom:1, bathroom:1, dining:0 } },
    { id: "2", label: "2 BHK",  hasSub: true,  sub: [
      { id: "small", label: "Small", hint: "Below 800 sq ft",  mult: 0.95, default: { living:1, kitchen:1, bedroom:2, bathroom:2, dining:0 } },
      { id: "large", label: "Large", hint: "Above 800 sq ft",  mult: 1.05, default: { living:1, kitchen:1, bedroom:2, bathroom:2, dining:1 } },
    ]},
    { id: "3", label: "3 BHK",  hasSub: true,  sub: [
      { id: "small", label: "Small", hint: "Below 1200 sq ft", mult: 1.0,  default: { living:1, kitchen:1, bedroom:3, bathroom:2, dining:1 } },
      { id: "large", label: "Large", hint: "Above 1200 sq ft", mult: 1.1,  default: { living:1, kitchen:1, bedroom:3, bathroom:3, dining:1 } },
    ]},
    { id: "4", label: "4 BHK",  hasSub: true,  sub: [
      { id: "small", label: "Small", hint: "Below 1800 sq ft", mult: 1.15, default: { living:1, kitchen:1, bedroom:4, bathroom:3, dining:1 } },
      { id: "large", label: "Large", hint: "Above 1800 sq ft", mult: 1.3,  default: { living:1, kitchen:1, bedroom:4, bathroom:4, dining:1 } },
    ]},
    { id: "5", label: "5 BHK+", hasSub: false, mult: 1.5,  default: { living:1, kitchen:1, bedroom:5, bathroom:5, dining:1 } },
  ];

  const estState = {
    step: 1,
    bhk: null,
    sub: null,
    rooms: { living: 0, kitchen: 0, bedroom: 0, bathroom: 0, dining: 0 },
    pkg: null,
  };

  function fmtINR(n) {
    n = Math.round(n);
    if (n >= 10000000) return "\u20B9" + (n / 10000000).toFixed(n >= 100000000 ? 1 : 2).replace(/\.0+$/, "") + " Cr";
    if (n >= 100000)   return "\u20B9" + (n / 100000).toFixed(n >= 1000000 ? 1 : 2).replace(/\.0+$/, "") + " L";
    if (n >= 1000)     return "\u20B9" + Math.round(n / 1000) + "K";
    return "\u20B9" + n;
  }

  function computeMultiplier() {
    const opt = BHK_OPTS.find((o) => o.id === estState.bhk);
    if (!opt) return 1;
    if (!opt.hasSub) return opt.mult;
    const s = opt.sub.find((x) => x.id === estState.sub);
    return s ? s.mult : opt.sub[0].mult;
  }

  function computeRange() {
    const m = computeMultiplier();
    let lo = 0, hi = 0;
    Object.keys(estState.rooms).forEach((r) => {
      const count = estState.rooms[r] || 0;
      if (!count) return;
      const pkg = estState.pkg || "premium";
      const rates = EST_ROOMS[r].rates[pkg];
      lo += rates[0] * count;
      hi += rates[1] * count;
    });
    return { lo: Math.round(lo * m), hi: Math.round(hi * m) };
  }

  const stepEls = document.querySelectorAll("#estWiz .est-step");
  const progEls = document.querySelectorAll("#estWiz .est-prog");
  const backBtn = document.getElementById("estBack");
  const nextBtn = document.getElementById("estNext");
  const bhkList = document.getElementById("bhkList");
  const roomsList = document.getElementById("roomsList");
  const pkgList = document.getElementById("pkgList");
  const estForm = document.getElementById("estForm");
  const priceRangeEl = document.getElementById("estPriceRange");
  const priceMetaEl = document.getElementById("estPriceMeta");

  if (!bhkList || !roomsList || !pkgList || !backBtn || !nextBtn) return;

  function stepValid(step) {
    if (step === 1) {
      if (!estState.bhk) return false;
      const opt = BHK_OPTS.find((o) => o.id === estState.bhk);
      if (opt.hasSub && !estState.sub) return false;
      return true;
    }
    if (step === 2) return Object.values(estState.rooms).reduce((a, b) => a + b, 0) > 0;
    if (step === 3) return !!estState.pkg;
    if (step === 4) {
      if (!estForm) return false;
      const n = estForm.name?.value?.trim() || "";
      const e = estForm.email?.value?.trim() || "";
      const p = estForm.phone?.value?.trim() || "";
      return n.length >= 2 && /.+@.+\..+/.test(e) && p.length >= 6;
    }
    return false;
  }

  function updateNav() {
    backBtn.disabled = estState.step === 1;
    nextBtn.disabled = !stepValid(estState.step);
    nextBtn.textContent = estState.step === 4 ? "Send Me My Estimate" : "Next \u2192";
    nextBtn.innerHTML = estState.step === 4 ? "Send Me My Estimate" : "Next &rarr;";
  }

  function goStep(n) {
    if (n < 1 || n > 4) return;
    estState.step = n;
    stepEls.forEach((el) => el.classList.toggle("active", +el.dataset.step === n));
    progEls.forEach((el) => {
      const s = +el.dataset.s;
      el.classList.toggle("active", s === n);
      el.classList.toggle("done", s < n);
    });
    if (n === 2) renderRooms();
    if (n === 3) renderPkg();
    if (n === 4) renderEstimate();
    updateNav();
    document.getElementById("estWiz")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  on(backBtn, "click", () => goStep(estState.step - 1));
  on(nextBtn, "click", () => {
    if (!stepValid(estState.step)) return;
    if (estState.step < 4) { goStep(estState.step + 1); return; }
    submitEstimate();
  });

  if (estForm) on(estForm, "input", updateNav);

  // Step 1: BHK list
  function renderBhk() {
    bhkList.innerHTML = "";
    BHK_OPTS.forEach((opt) => {
      const row = document.createElement("div");
      row.className = "bhk-row" + (estState.bhk === opt.id ? " active" : "") + (estState.bhk === opt.id && opt.hasSub ? " open" : "");
      const head = document.createElement("div");
      head.className = "bhk-head";
      head.innerHTML = '<span class="radio"></span><span class="name">' + opt.label + '</span>' +
        (opt.hasSub ? '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>' : "");
      on(head, "click", () => {
        estState.bhk = opt.id;
        estState.sub = opt.hasSub ? estState.sub || opt.sub[0].id : null;
        const src = opt.hasSub ? opt.sub.find((x) => x.id === estState.sub) : opt;
        estState.rooms = Object.assign({}, src.default);
        renderBhk();
        updateNav();
      });
      row.appendChild(head);
      if (opt.hasSub) {
        const sub = document.createElement("div");
        sub.className = "bhk-sub";
        opt.sub.forEach((s) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "bhk-opt" + (estState.bhk === opt.id && estState.sub === s.id ? " active" : "");
          btn.innerHTML = '<span class="radio"></span><span class="opt-text"><b>' + s.label + '</b><span>' + s.hint + '</span></span>';
          on(btn, "click", (e) => {
            e.stopPropagation();
            estState.bhk = opt.id;
            estState.sub = s.id;
            estState.rooms = Object.assign({}, s.default);
            renderBhk();
            updateNav();
          });
          sub.appendChild(btn);
        });
        row.appendChild(sub);
      }
      bhkList.appendChild(row);
    });
  }

  // Step 2: Rooms
  function renderRooms() {
    roomsList.innerHTML = "";
    Object.keys(EST_ROOMS).forEach((rk) => {
      const r = EST_ROOMS[rk];
      const row = document.createElement("div");
      row.className = "room-row";
      const count = estState.rooms[rk] || 0;
      row.innerHTML = '<span class="name">' + r.label + '</span>' +
        '<div class="room-counter">' +
        '<button type="button" class="room-btn minus' + (count === 0 ? " dim" : "") + '" aria-label="Decrease">&minus;</button>' +
        '<span class="room-count">' + count + '</span>' +
        '<button type="button" class="room-btn plus" aria-label="Increase">+</button>' +
        '</div>';
      on(row.querySelector(".minus"), "click", () => {
        if (estState.rooms[rk] > 0) { estState.rooms[rk]--; renderRooms(); updateNav(); }
      });
      on(row.querySelector(".plus"), "click", () => {
        if (estState.rooms[rk] < 10) { estState.rooms[rk]++; renderRooms(); updateNav(); }
      });
      roomsList.appendChild(row);
    });
  }

  // Step 3: Packages
  function renderPkg() {
    pkgList.innerHTML = "";
    EST_PACKAGES.forEach((p) => {
      const row = document.createElement("div");
      row.className = "pkg-row" + (estState.pkg === p.id ? " active" : "");
      row.innerHTML = '<div class="pkg-head"><span class="radio"></span><div class="pkg-name"><b>' + p.name + '<span class="symb">' + p.symb + '</span></b><p>' + p.blurb + '</p></div></div>' +
        '<ul class="pkg-feats">' + p.feats.map((f) => "<li>" + f + "</li>").join("") + '</ul>';
      on(row, "click", () => { estState.pkg = p.id; renderPkg(); updateNav(); });
      pkgList.appendChild(row);
    });
  }

  // Step 4: Estimate display
  function renderEstimate() {
    const { lo, hi } = computeRange();
    if (priceRangeEl) priceRangeEl.innerHTML = "<em>" + fmtINR(lo) + " \u2013 " + fmtINR(hi) + "</em>";
    const opt = BHK_OPTS.find((o) => o.id === estState.bhk);
    const pkg = EST_PACKAGES.find((p) => p.id === estState.pkg);
    const rcount = Object.values(estState.rooms).reduce((a, b) => a + b, 0);
    const bhkLabel = opt ? (opt.hasSub && estState.sub ? opt.label + " (" + estState.sub + ")" : opt.label) : "";
    if (priceMetaEl) priceMetaEl.textContent = "for a " + bhkLabel + " \u00b7 " + rcount + " rooms \u00b7 " + (pkg ? pkg.name : "") + " package";
  }

  async function submitEstimate() {
    if (!estForm) return;
    const successEl = document.getElementById("estSuccess");
    nextBtn.disabled = true;
    nextBtn.textContent = "Sending\u2026";
    const { lo, hi } = computeRange();
    const opt = BHK_OPTS.find((o) => o.id === estState.bhk);
    const pkg = EST_PACKAGES.find((p) => p.id === estState.pkg);
    const roomsSummary = Object.keys(estState.rooms).filter((k) => estState.rooms[k] > 0).map((k) => estState.rooms[k] + "\u00d7 " + EST_ROOMS[k].label).join(", ");
    const bhkLabel = opt ? (opt.hasSub && estState.sub ? opt.label + " (" + estState.sub + ")" : opt.label) : "";
    const payload = {
      access_key: "0e981b2d-d96e-4355-94c1-57d5ce22a50f",
      subject: "New Estimate Request: " + bhkLabel + " \u00b7 " + (pkg ? pkg.name : ""),
      from_name: "Estimate Lead \u00b7 " + (estForm.name?.value?.trim() || ""),
      name: estForm.name?.value?.trim() || "",
      email: estForm.email?.value?.trim() || "",
      phone: estForm.phone?.value?.trim() || "",
      whatsapp_optin: estForm.whatsapp?.checked ? "yes" : "no",
      property: estForm.property?.value?.trim() || "",
      bhk: bhkLabel,
      rooms: roomsSummary,
      package: pkg ? pkg.name : "",
      estimate_range: fmtINR(lo) + " \u2013 " + fmtINR(hi),
      message: "Estimate: " + fmtINR(lo) + " to " + fmtINR(hi) + " for " + bhkLabel + ", rooms: " + roomsSummary + ", package: " + (pkg ? pkg.name : "") + ". Property: " + (estForm.property?.value?.trim() || "not specified") + ". WhatsApp opt-in: " + (estForm.whatsapp?.checked ? "yes" : "no") + ".",
    };
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        if (successEl) successEl.classList.add("show");
        if (estForm) estForm.style.display = "none";
        nextBtn.style.display = "none";
        backBtn.style.display = "none";
      } else {
        alert("Sorry, there was a problem sending your estimate. Please try again or email shilpi@thedesignfairy.in directly.");
        nextBtn.disabled = false;
        nextBtn.textContent = "Send Me My Estimate";
      }
    } catch {
      alert("Network error. Please email shilpi@thedesignfairy.in directly.");
      nextBtn.disabled = false;
      nextBtn.textContent = "Send Me My Estimate";
    }
  }

  // Initial paint
  renderBhk();
  updateNav();
}
