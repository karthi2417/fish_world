/* ============================================================
   FISH WORLD — script.js
   Vanilla JS. Organized by feature. Every feature checks for the
   elements it needs before running, so this one file can be safely
   included on every page.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initThemeToggle();
  initMobileNav();
  initRipple();
  initBubbles();
  initSwimmingFish();
  initDepthGauge();
  initScrollReveal();
  initCounters();
  initFaq();
  initNewsletter();
  initFavoritesBadge();

  // Page-specific
  renderFeaturedFish();
  renderSpeciesGrid();
  renderCategoryCounts();
  renderGallery();
  renderFavoritesPage();
  initQuiz();
  initAuthForms();
  initContactForm();
  initSearch();
  initBrochureButton();
});

/* ---------------------------------------------------------------
   23. BROCHURE DOWNLOAD (demo)
--------------------------------------------------------------- */
function initBrochureButton() {
  const btn = $("#brochure-btn");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    showToast("Brochure download will be available soon!");
  });
}

/* ---------------------------------------------------------------
   UTILITIES
--------------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem("fw_favorites")) || []; }
  catch { return []; }
}
function saveFavorites(list) { localStorage.setItem("fw_favorites", JSON.stringify(list)); }
function toggleFavorite(id) {
  let favs = getFavorites();
  if (favs.includes(id)) favs = favs.filter(f => f !== id);
  else favs.push(id);
  saveFavorites(favs);
  initFavoritesBadge();
  return favs.includes(id);
}

/* ---------------------------------------------------------------
   1. LOADER
--------------------------------------------------------------- */
function initLoader() {
  const loader = $("#loader");
  if (!loader) return;
  window.addEventListener("load", () => {
    setTimeout(() => loader.classList.add("hidden"), 500);
  });
  // fallback in case load already fired
  setTimeout(() => loader.classList.add("hidden"), 2200);
}

/* ---------------------------------------------------------------
   2. NAVBAR — scrolled state + active link
--------------------------------------------------------------- */
function initNavbar() {
  const nav = $(".navbar");
  if (!nav) return;
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const current = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === current) a.classList.add("active");
  });
}

function initMobileNav() {
  const toggle = $(".nav-toggle");
  const links = $(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => {
    links.classList.toggle("open");
    toggle.classList.toggle("active");
  });
  $$(".nav-links a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

/* ---------------------------------------------------------------
   3. SCROLL PROGRESS BAR
--------------------------------------------------------------- */
function initScrollProgress() {
  const bar = $("#scroll-progress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    bar.style.width = scrolled + "%";
  }, { passive: true });
}

/* ---------------------------------------------------------------
   4. BACK TO TOP
--------------------------------------------------------------- */
function initBackToTop() {
  const btn = $("#back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------------------------------------------------------------
   5. DARK / LIGHT MODE TOGGLE
--------------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const saved = localStorage.getItem("fw_theme");
  if (saved) root.setAttribute("data-theme", saved);

  $$(".theme-toggle").forEach(btn => {
    updateThemeIcon(btn);
    btn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      if (next === "dark") root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", "light");
      localStorage.setItem("fw_theme", next);
      $$(".theme-toggle").forEach(updateThemeIcon);
    });
  });
}
function updateThemeIcon(btn) {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  btn.textContent = isLight ? "☀️" : "🌙";
}

/* ---------------------------------------------------------------
   6. RIPPLE BUTTON EFFECT
--------------------------------------------------------------- */
function initRipple() {
  $$(".btn").forEach(btn => {
    btn.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + "px";
      ripple.style.left = (e.clientX - rect.left - size / 2) + "px";
      ripple.style.top = (e.clientY - rect.top - size / 2) + "px";
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ---------------------------------------------------------------
   7. FLOATING BUBBLES (hero ambience)
--------------------------------------------------------------- */
function initBubbles() {
  const wrap = $(".bubbles");
  if (!wrap) return;
  const count = window.innerWidth < 700 ? 14 : 26;
  for (let i = 0; i < count; i++) {
    const b = document.createElement("span");
    b.className = "bubble";
    const size = 4 + Math.random() * 14;
    b.style.width = size + "px";
    b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = (6 + Math.random() * 10) + "s";
    b.style.animationDelay = (Math.random() * 10) + "s";
    wrap.appendChild(b);
  }
}

/* ---------------------------------------------------------------
   8. SWIMMING FISH SILHOUETTES
--------------------------------------------------------------- */
function initSwimmingFish() {
  const wrap = $(".ocean-layer");
  if (!wrap) return;
  const emojis = ["🐟", "🐠", "🐡"];
  const count = window.innerWidth < 700 ? 4 : 7;
  for (let i = 0; i < count; i++) {
    const f = document.createElement("span");
    f.className = "swim-fish";
    f.textContent = emojis[i % emojis.length];
    f.style.top = (10 + Math.random() * 70) + "%";
    f.style.animationDuration = (14 + Math.random() * 14) + "s";
    f.style.animationDelay = (Math.random() * -20) + "s";
    f.style.fontSize = (1.1 + Math.random() * 1.4) + "rem";
    wrap.appendChild(f);
  }
}

/* ---------------------------------------------------------------
   9. DEPTH GAUGE (hero signature element)
--------------------------------------------------------------- */
function initDepthGauge() {
  const gauge = $(".depth-gauge");
  const hero = $(".hero");
  if (!gauge || !hero) return;
  const marker = $(".marker", gauge);
  const readout = $(".depth-readout", gauge);
  const track = $(".track", gauge);

  const update = () => {
    const rect = hero.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
    const trackHeight = track.offsetHeight;
    marker.style.top = (progress * trackHeight) + "px";
    const meters = Math.round(progress * 4000);
    readout.textContent = meters + " m";
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ---------------------------------------------------------------
   10. SCROLL REVEAL (IntersectionObserver)
--------------------------------------------------------------- */
function initScrollReveal() {
  const items = $$(".reveal");
  if (!items.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ---------------------------------------------------------------
   11. ANIMATED COUNTERS
--------------------------------------------------------------- */
function initCounters() {
  const counters = $$("[data-count]");
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1500;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + (el.dataset.suffix || "");
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString() + (el.dataset.suffix || "");
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach(el => io.observe(el));
}

/* ---------------------------------------------------------------
   12. FAQ ACCORDION
--------------------------------------------------------------- */
function initFaq() {
  $$(".faq-item").forEach(item => {
    const q = $(".faq-q", item);
    if (!q) return;
    q.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      $$(".faq-item").forEach(i => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });
}

/* ---------------------------------------------------------------
   13. NEWSLETTER FORM
--------------------------------------------------------------- */
function initNewsletter() {
  $$(".newsletter-form").forEach(form => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("input", form);
      if (!input.value || !input.value.includes("@")) {
        showToast("Enter a valid email address");
        return;
      }
      showToast("Subscribed! Welcome aboard 🌊");
      form.reset();
    });
  });
}

/* ---------------------------------------------------------------
   14. FEATURED FISH (home page)
--------------------------------------------------------------- */
function renderFeaturedFish() {
  const wrap = $("#featured-fish-grid");
  if (!wrap || typeof FISH_DATA === "undefined") return;
  const featured = FISH_DATA.slice(0, 8);
  wrap.innerHTML = featured.map(fishCardHTML).join("");
  bindFishCardEvents(wrap);
}

function fishCardHTML(fish) {
  const favs = getFavorites();
  const isFav = favs.includes(fish.id);
  return `
  <article class="glass-card fish-card reveal" data-id="${fish.id}" data-category="${fish.category}">
    <div class="thumb">
      <img src="${fish.img}" alt="${fish.name} (${fish.sci})" loading="lazy" width="480" height="360">
      <span class="tag">${categoryLabel(fish.category)}</span>
      <button class="fav-toggle ${isFav ? "active" : ""}" aria-label="Toggle favorite" data-id="${fish.id}">${isFav ? "♥" : "♡"}</button>
    </div>
    <div class="body">
      <h3>${fish.name}</h3>
      <span class="sci">${fish.sci}</span>
      <p class="desc">${fish.desc}</p>
      <div class="meta">
        <span>📏 ${fish.size}</span>
        <span>⏳ ${fish.lifespan}</span>
      </div>
    </div>
  </article>`;
}

function categoryLabel(cat) {
  const map = { freshwater: "Freshwater", saltwater: "Saltwater", aquarium: "Aquarium", tropical: "Tropical", deepsea: "Deep Sea", endangered: "Endangered" };
  return map[cat] || cat;
}

function bindFishCardEvents(scope) {
  $$(".fav-toggle", scope).forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id, 10);
      const active = toggleFavorite(id);
      btn.classList.toggle("active", active);
      btn.textContent = active ? "♥" : "♡";
      showToast(active ? "Added to favorites" : "Removed from favorites");
      renderFavoritesPage();
    });
  });
  $$(".fish-card", scope).forEach(card => {
    card.addEventListener("click", () => openSpeciesModal(parseInt(card.dataset.id, 10)));
  });
}

/* ---------------------------------------------------------------
   15. SPECIES GRID (species.html) + SEARCH + FILTER + MODAL
--------------------------------------------------------------- */
let speciesFilterState = { category: "all", query: "" };

function renderSpeciesGrid() {
  const wrap = $("#species-grid");
  if (!wrap || typeof FISH_DATA === "undefined") return;

  const draw = () => {
    let list = FISH_DATA;
    if (speciesFilterState.category !== "all") {
      list = list.filter(f => f.category === speciesFilterState.category);
    }
    if (speciesFilterState.query) {
      const q = speciesFilterState.query.toLowerCase();
      list = list.filter(f => f.name.toLowerCase().includes(q) || f.sci.toLowerCase().includes(q) || f.habitat.toLowerCase().includes(q));
    }
    const countEl = $("#species-count");
    if (countEl) countEl.textContent = `${list.length} species`;
    wrap.innerHTML = list.length ? list.map(fishCardHTML).join("") :
      `<div class="empty-state"><div class="ic">🔎</div><h3>No fish match your search</h3><p>Try a different keyword or category.</p></div>`;
    bindFishCardEvents(wrap);
  };

  $$(".filter-chip[data-filter]").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".filter-chip[data-filter]").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      speciesFilterState.category = chip.dataset.filter;
      draw();
    });
  });

  const searchInput = $("#species-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      speciesFilterState.query = searchInput.value.trim();
      draw();
    });
  }

  // Preselect category via URL hash e.g. species.html#tropical
  const hash = location.hash.replace("#", "");
  if (hash) {
    const chip = $(`.filter-chip[data-filter="${hash}"]`);
    if (chip) chip.click(); else draw();
  } else {
    draw();
  }
}

function openSpeciesModal(id) {
  const modal = $("#species-modal");
  if (!modal || typeof FISH_DATA === "undefined") return;
  const fish = FISH_DATA.find(f => f.id === id);
  if (!fish) return;
  const favs = getFavorites();
  const isFav = favs.includes(fish.id);

  $("#modal-content").innerHTML = `
    <button class="icon-btn modal-close" aria-label="Close">✕</button>
    <div class="modal-img"><img src="${fish.img}" alt="${fish.name}"></div>
    <div class="modal-body">
      <span class="eyebrow">${categoryLabel(fish.category)}</span>
      <h2>${fish.name}</h2>
      <span class="sci">${fish.sci}</span>
      <p style="margin-top:1rem">${fish.desc}</p>
      <div class="modal-stats">
        <div><strong>Habitat</strong>${fish.habitat}</div>
        <div><strong>Diet</strong>${fish.diet}</div>
        <div><strong>Lifespan</strong>${fish.lifespan}</div>
        <div><strong>Size</strong>${fish.size}</div>
      </div>
      <button class="btn btn-outline modal-fav" data-id="${fish.id}">${isFav ? "♥ Remove Favorite" : "♡ Add to Favorites"}</button>
    </div>`;
  modal.classList.add("open");

  $(".modal-close", modal).addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
  $(".modal-fav", modal).addEventListener("click", (e) => {
    const active = toggleFavorite(fish.id);
    e.target.textContent = active ? "♥ Remove Favorite" : "♡ Add to Favorites";
    renderFeaturedFish();
    renderSpeciesGrid();
    renderFavoritesPage();
  });
}

/* ---------------------------------------------------------------
   16. CATEGORY COUNTS (categories.html)
--------------------------------------------------------------- */
function renderCategoryCounts() {
  const cards = $$(".category-card[data-cat]");
  if (!cards.length || typeof FISH_DATA === "undefined") return;
  cards.forEach(card => {
    const cat = card.dataset.cat;
    const n = FISH_DATA.filter(f => f.category === cat).length;
    const countEl = $(".count", card);
    if (countEl) countEl.textContent = `${n} species documented`;
    card.addEventListener("click", () => { location.href = `species.html#${cat}`; });
  });
}

/* ---------------------------------------------------------------
   17. GALLERY (masonry + lightbox + filters)
--------------------------------------------------------------- */
function renderGallery() {
  const wrap = $("#gallery-grid");
  if (!wrap || typeof FISH_DATA === "undefined") return;
  const items = FISH_DATA.slice(0, 32);

  const draw = (filter) => {
    const list = filter === "all" ? items : items.filter(f => f.category === filter);
    wrap.innerHTML = list.map((f, idx) => `
      <div class="masonry-item reveal" data-idx="${f.id}" data-category="${f.category}">
        <img src="${f.img}" alt="${f.name}" loading="lazy">
        <div class="overlay"><span>${f.name}</span></div>
      </div>`).join("");
    bindGalleryClicks(list);
    initScrollReveal();
  };

  $$(".filter-chip[data-gfilter]").forEach(chip => {
    chip.addEventListener("click", () => {
      $$(".filter-chip[data-gfilter]").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      draw(chip.dataset.gfilter);
    });
  });

  draw("all");
}

let galleryList = [];
let galleryIndex = 0;
function bindGalleryClicks(list) {
  galleryList = list;
  $$(".masonry-item").forEach((el, i) => {
    el.addEventListener("click", () => openLightbox(i));
  });
}
function openLightbox(index) {
  const lb = $("#lightbox");
  if (!lb) return;
  galleryIndex = index;
  updateLightbox();
  lb.classList.add("open");
}
function updateLightbox() {
  const fish = galleryList[galleryIndex];
  if (!fish) return;
  $("#lightbox img").src = fish.img;
  $("#lightbox img").alt = fish.name;
  $(".lb-caption").textContent = `${fish.name} — ${fish.sci}`;
}
document.addEventListener("click", (e) => {
  if (e.target.matches(".lb-close")) $("#lightbox").classList.remove("open");
  if (e.target.matches(".lb-nav.next")) { galleryIndex = (galleryIndex + 1) % galleryList.length; updateLightbox(); }
  if (e.target.matches(".lb-nav.prev")) { galleryIndex = (galleryIndex - 1 + galleryList.length) % galleryList.length; updateLightbox(); }
  if (e.target.id === "lightbox") $("#lightbox").classList.remove("open");
});

/* ---------------------------------------------------------------
   18. FAVORITES PAGE
--------------------------------------------------------------- */
function renderFavoritesPage() {
  const wrap = $("#favorites-grid");
  if (!wrap || typeof FISH_DATA === "undefined") return;
  const favs = getFavorites();
  const list = FISH_DATA.filter(f => favs.includes(f.id));
  const emptyMsg = $("#favorites-empty");
  if (!list.length) {
    wrap.innerHTML = "";
    if (emptyMsg) emptyMsg.style.display = "block";
    return;
  }
  if (emptyMsg) emptyMsg.style.display = "none";
  wrap.innerHTML = list.map(fishCardHTML).join("");
  bindFishCardEvents(wrap);
}

function initFavoritesBadge() {
  const badge = $("#fav-count-badge");
  if (!badge) return;
  const n = getFavorites().length;
  badge.textContent = n;
  badge.style.display = n > 0 ? "flex" : "none";
}

/* ---------------------------------------------------------------
   19. LIVE SEARCH (navbar quick search → species page)
--------------------------------------------------------------- */
function initSearch() {
  const form = $("#nav-search-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("input", form).value.trim();
    location.href = `species.html?q=${encodeURIComponent(q)}`;
  });
  // If species page loaded with ?q=, apply it
  const params = new URLSearchParams(location.search);
  if (params.get("q")) {
    const input = $("#species-search");
    if (input) { input.value = params.get("q"); input.dispatchEvent(new Event("input")); }
  }
}

/* ---------------------------------------------------------------
   20. QUIZ
--------------------------------------------------------------- */
function initQuiz() {
  const shell = $("#quiz-shell");
  if (!shell || typeof QUIZ_DATA === "undefined") return;

  let current = 0;
  let score = 0;
  let answered = false;

  const questionEl = $("#quiz-question");
  const optionsEl = $("#quiz-options");
  const explainEl = $("#quiz-explain");
  const progressBar = $("#quiz-progress-bar > div");
  const metaEl = $("#quiz-meta-current");
  const nextBtn = $("#quiz-next");
  const resultEl = $("#quiz-result");

  function renderQuestion() {
    answered = false;
    const item = QUIZ_DATA[current];
    questionEl.textContent = item.q;
    metaEl.textContent = `Question ${current + 1} of ${QUIZ_DATA.length}`;
    progressBar.style.width = `${(current / QUIZ_DATA.length) * 100}%`;
    explainEl.classList.remove("show");
    nextBtn.disabled = true;
    optionsEl.innerHTML = item.options.map((opt, i) =>
      `<button class="quiz-option" data-i="${i}">${opt}</button>`).join("");
    $$(".quiz-option", optionsEl).forEach(btn => {
      btn.addEventListener("click", () => selectAnswer(btn, item));
    });
  }

  function selectAnswer(btn, item) {
    if (answered) return;
    answered = true;
    const chosen = parseInt(btn.dataset.i, 10);
    $$(".quiz-option", optionsEl).forEach(b => {
      const i = parseInt(b.dataset.i, 10);
      if (i === item.answer) b.classList.add("correct");
      else if (i === chosen) b.classList.add("wrong");
    });
    if (chosen === item.answer) score++;
    explainEl.textContent = item.explain;
    explainEl.classList.add("show");
    nextBtn.disabled = false;
  }

  nextBtn.addEventListener("click", () => {
    current++;
    if (current < QUIZ_DATA.length) {
      renderQuestion();
    } else {
      showResult();
    }
  });

  function showResult() {
    progressBar.style.width = "100%";
    $("#quiz-active").style.display = "none";
    resultEl.style.display = "block";
    const pct = Math.round((score / QUIZ_DATA.length) * 100);
    $("#quiz-score").textContent = `${score}/${QUIZ_DATA.length}`;
    let verdict = "Keep exploring the ocean!";
    if (pct >= 80) verdict = "Outstanding! You're a true ichthyologist. 🐋";
    else if (pct >= 50) verdict = "Nice work — you know your fish! 🐠";
    $("#quiz-verdict").textContent = verdict;
  }

  $("#quiz-restart").addEventListener("click", () => {
    current = 0; score = 0;
    $("#quiz-active").style.display = "block";
    resultEl.style.display = "none";
    renderQuestion();
  });

  renderQuestion();
}

/* ---------------------------------------------------------------
   21. LOGIN / SIGNUP FORM VALIDATION
--------------------------------------------------------------- */
function initAuthForms() {
  $$(".pw-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.textContent = showing ? "👁" : "🙈";
    });
  });

  const loginForm = $("#login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      valid = validateField("#login-email", v => /\S+@\S+\.\S+/.test(v), "Enter a valid email address") && valid;
      valid = validateField("#login-password", v => v.length >= 6, "Password must be at least 6 characters") && valid;
      if (valid) {
        showToast("Welcome back! Logged in successfully.");
        loginForm.reset();
      }
    });
  }

  const signupForm = $("#signup-form");
  if (signupForm) {
    const pwInput = $("#signup-password");
    if (pwInput) pwInput.addEventListener("input", () => updateStrength(pwInput.value));

    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      valid = validateField("#signup-name", v => v.trim().length >= 2, "Enter your full name") && valid;
      valid = validateField("#signup-email", v => /\S+@\S+\.\S+/.test(v), "Enter a valid email address") && valid;
      valid = validateField("#signup-password", v => v.length >= 6, "Password must be at least 6 characters") && valid;
      const confirm = $("#signup-confirm");
      if (confirm) {
        valid = validateField("#signup-confirm", v => v === pwInput.value && v.length > 0, "Passwords do not match") && valid;
      }
      const terms = $("#signup-terms");
      if (terms && !terms.checked) {
        showToast("Please accept the terms to continue");
        valid = false;
      }
      if (valid) {
        showToast("Account created! Welcome to Fish World 🐬");
        signupForm.reset();
        const bar = $(".strength-bar > div");
        if (bar) bar.style.width = "0%";
      }
    });
  }
}

function validateField(selector, testFn, message) {
  const input = $(selector);
  if (!input) return true;
  const field = input.closest(".field");
  const errorEl = $(".error-msg", field);
  const ok = testFn(input.value);
  field.classList.toggle("invalid", !ok);
  if (errorEl) errorEl.textContent = message;
  return ok;
}

function updateStrength(value) {
  const bar = $(".strength-bar > div");
  if (!bar) return;
  let score = 0;
  if (value.length >= 6) score++;
  if (value.length >= 10) score++;
  if (/[A-Z]/.test(value)) score++;
  if (/[0-9]/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value)) score++;
  const pct = Math.min(100, (score / 5) * 100);
  bar.style.width = pct + "%";
  bar.style.background = pct < 40 ? "#FF7A5C" : pct < 75 ? "#f0c14b" : "#17E4C4";
}

/* ---------------------------------------------------------------
   22. CONTACT FORM
--------------------------------------------------------------- */
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    valid = validateField("#contact-name", v => v.trim().length >= 2, "Enter your name") && valid;
    valid = validateField("#contact-email", v => /\S+@\S+\.\S+/.test(v), "Enter a valid email address") && valid;
    valid = validateField("#contact-message", v => v.trim().length >= 10, "Message should be at least 10 characters") && valid;
    if (valid) {
      showToast("Message sent! We'll reply within 24 hours.");
      form.reset();
    }
  });
}
