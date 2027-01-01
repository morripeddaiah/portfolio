/**
 * ============================================================================
 * PORTFOLIO APPLICATION CONTROLLER
 * ============================================================================
 */
(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* --------------------------------------------------------------------------
     HELPERS
  -------------------------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const toast = $("toast-pill");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* --------------------------------------------------------------------------
     BUILT-IN VECTOR ARTWORKS (ZERO EXTERNAL IMAGE DEPENDENCIES)
  -------------------------------------------------------------------------- */
  function createPortraitSvg(monogram) {
    return `
      <svg viewBox="0 0 380 460" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Developer studio portrait illustration">
        <defs>
          <radialGradient id="studioRim" cx="50%" cy="35%" r="55%">
            <stop offset="0%" stop-color="#ff3b3b" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#090708" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1f1b20"/>
            <stop offset="100%" stop-color="#0c090b"/>
          </linearGradient>
          <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f2c4a2"/>
            <stop offset="100%" stop-color="#d49b76"/>
          </linearGradient>
        </defs>
        <circle cx="190" cy="185" r="170" fill="url(#studioRim)"/>
        <!-- Shoulders & Blazer -->
        <path d="M58 455 C64 345 108 310 190 310 C272 310 316 345 322 455 Z" fill="url(#suitGrad)" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
        <!-- Shirt V-neck -->
        <path d="M150 312 L190 398 L230 312 Z" fill="#f4f4f5"/>
        <path d="M150 312 L168 355 L190 335 L212 355 L230 312" fill="#e4e4e7"/>
        <!-- Lapels -->
        <path d="M148 312 L120 385 L188 410" stroke="#2d262b" stroke-width="2" fill="none"/>
        <path d="M232 312 L260 385 L192 410" stroke="#2d262b" stroke-width="2" fill="none"/>
        <!-- Neck -->
        <rect x="166" y="255" width="48" height="65" rx="20" fill="#d9a17c"/>
        <!-- Back Hair -->
        <ellipse cx="190" cy="175" rx="88" ry="102" fill="#181214"/>
        <!-- Face -->
        <path d="M126 168 C126 115 154 92 190 92 C226 92 254 115 254 168 C254 224 224 268 190 268 C156 268 126 224 126 168 Z" fill="url(#skinGrad)"/>
        <!-- Hair Front -->
        <path d="M118 168 C118 106 150 76 192 76 C234 76 262 108 262 168 C248 134 224 118 192 118 C162 118 136 132 118 168 Z" fill="#1d1618"/>
        <!-- Minimalist Features -->
        <path d="M150 162 Q163 156 175 161" stroke="#2b1e1a" stroke-width="3" stroke-linecap="round"/>
        <path d="M205 161 Q217 156 230 162" stroke="#2b1e1a" stroke-width="3" stroke-linecap="round"/>
        <circle cx="163" cy="176" r="5" fill="#181214"/>
        <circle cx="217" cy="176" r="5" fill="#181214"/>
        <circle cx="165" cy="174" r="1.5" fill="#ffffff"/>
        <circle cx="219" cy="174" r="1.5" fill="#ffffff"/>
        <path d="M189 178 Q186 198 192 204" stroke="#bd815c" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M172 224 Q190 235 208 224" stroke="#9f514b" stroke-width="3" stroke-linecap="round" fill="none"/>
        <!-- Subtle Studio Badge -->
        <rect x="230" y="372" width="46" height="22" rx="6" fill="rgba(239,35,43,0.9)"/>
        <text x="253" y="387" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${escapeHtml(monogram)}</text>
      </svg>
    `;
  }

  function createWorkspaceSvg(badge) {
    return `
      <svg viewBox="0 0 440 330" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Developer workspace illustration">
        <defs>
          <radialGradient id="deskGlow" cx="72%" cy="28%" r="60%">
            <stop offset="0%" stop-color="#ef232b" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#120c0e" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="440" height="330" fill="#140d10"/>
        <rect width="440" height="330" fill="url(#deskGlow)"/>
        <!-- Desk Surface -->
        <path d="M0 245 L440 245 L440 330 L0 330 Z" fill="#1c1417"/>
        <line x1="0" y1="245" x2="440" y2="245" stroke="rgba(255,255,255,0.09)" stroke-width="1"/>
        <!-- Code Monitor / Background -->
        <rect x="34" y="36" width="170" height="110" rx="10" fill="#0d0a0c" stroke="rgba(255,255,255,0.1)"/>
        <circle cx="50" cy="52" r="3.5" fill="#ef4444"/>
        <circle cx="62" cy="52" r="3.5" fill="#eab308"/>
        <circle cx="74" cy="52" r="3.5" fill="#22c55e"/>
        <rect x="48" y="68" width="90" height="6" rx="3" fill="#ef232b" opacity="0.8"/>
        <rect x="48" y="82" width="132" height="5" rx="2.5" fill="rgba(255,255,255,0.22)"/>
        <rect x="48" y="95" width="108" height="5" rx="2.5" fill="rgba(255,255,255,0.14)"/>
        <rect x="48" y="108" width="122" height="5" rx="2.5" fill="rgba(59,130,246,0.45)"/>
        <rect x="48" y="121" width="76" height="5" rx="2.5" fill="rgba(255,255,255,0.16)"/>
        <!-- Developer Figure -->
        <circle cx="235" cy="96" r="32" fill="#d8a27d"/>
        <path d="M203 94 C203 65 224 54 240 54 C260 54 270 72 268 96 C255 78 232 76 203 94 Z" fill="#171214"/>
        <path d="M180 205 C185 152 206 135 235 135 C265 135 286 152 292 205 Z" fill="#231c20"/>
        <!-- Open Laptop Lid Facing Viewer -->
        <path d="M168 164 L322 152 L346 250 L152 256 Z" fill="#27272a" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
        <rect x="234" y="192" width="28" height="28" rx="6" fill="#ef232b"/>
        <text x="248" y="210" text-anchor="middle" fill="#ffffff" font-family="Bebas Neue, sans-serif" font-size="14" letter-spacing="1">${escapeHtml(badge)}</text>
        <!-- Coffee Mug -->
        <rect x="352" y="212" width="28" height="33" rx="6" fill="#272023" stroke="rgba(255,255,255,0.12)"/>
        <path d="M380 220 C390 220 390 236 380 236" stroke="rgba(255,255,255,0.18)" stroke-width="2.5" fill="none"/>
      </svg>
    `;
  }

  function createProjectMockupSvg(theme) {
    if (theme === "spacecraft") {
      return `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="180" fill="#0d0d12"/>
          <circle cx="80" cy="40" r="1.2" fill="#fff" opacity="0.5"/>
          <circle cx="340" cy="30" r="1.5" fill="#fff" opacity="0.6"/>
          <circle cx="290" cy="140" r="1" fill="#fff" opacity="0.4"/>
          <circle cx="45" cy="130" r="1.4" fill="#fff" opacity="0.45"/>
          <!-- Telemetry Signal Waveform -->
          <path d="M18 135 Q55 135 72 128 T122 132 T170 120 T205 64 L220 144 T270 126 T330 130 T402 128" stroke="#ef232b" stroke-width="2.2" fill="none"/>
          <circle cx="205" cy="64" r="7" fill="rgba(239,35,43,0.28)" stroke="#ff3b3b" stroke-width="2"/>
          <!-- Satellite -->
          <g transform="translate(210, 68) rotate(-18)">
            <rect x="-78" y="-14" width="54" height="28" rx="3" fill="#2563eb" stroke="#60a5fa" stroke-width="1.2"/>
            <line x1="-60" y1="-14" x2="-60" y2="14" stroke="#93c5fd" stroke-width="0.8"/>
            <line x1="-42" y1="-14" x2="-42" y2="14" stroke="#93c5fd" stroke-width="0.8"/>
            <rect x="24" y="-14" width="54" height="28" rx="3" fill="#2563eb" stroke="#60a5fa" stroke-width="1.2"/>
            <line x1="42" y1="-14" x2="42" y2="14" stroke="#93c5fd" stroke-width="0.8"/>
            <line x1="60" y1="-14" x2="60" y2="14" stroke="#93c5fd" stroke-width="0.8"/>
            <rect x="-20" y="-18" width="40" height="36" rx="5" fill="#e4e4e7" stroke="#94a3b8"/>
            <circle cx="0" cy="0" r="8" fill="#ef232b"/>
          </g>
          <rect x="16" y="14" width="112" height="22" rx="6" fill="rgba(239,35,43,0.16)" stroke="rgba(239,35,43,0.45)"/>
          <text x="72" y="29" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="9">ANOMALY SCORE: 0.83</text>
        </svg>
      `;
    }
    if (theme === "mcp") {
      return `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="180" fill="#100c0e"/>
          <!-- Code Window -->
          <rect x="26" y="20" width="236" height="140" rx="10" fill="#181316" stroke="rgba(255,255,255,0.12)"/>
          <circle cx="44" cy="36" r="3.5" fill="#ef4444"/>
          <circle cx="56" cy="36" r="3.5" fill="#eab308"/>
          <circle cx="68" cy="36" r="3.5" fill="#22c55e"/>
          <text x="42" y="62" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="9.5">@mcp.tool()</text>
          <text x="42" y="78" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="9.5">def read_note(path: str):</text>
          <text x="54" y="94" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9">safe = guard_root(path)</text>
          <text x="54" y="110" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="9">return safe.read_text()</text>
          <text x="42" y="132" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="8.5">✓ Sandbox verified</text>
          <!-- Glowing Red Folder -->
          <path d="M286 58 H326 L338 70 H384 C390 70 394 74 394 80 V134 C394 140 390 144 384 144 H286 C280 144 276 140 276 134 V68 C276 62 280 58 286 58 Z" fill="#dc2626" stroke="#ff6b6b" stroke-width="1.5"/>
          <circle cx="335" cy="107" r="18" fill="rgba(9,7,8,0.35)"/>
          <path d="M326 107 L332 113 L345 100" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `;
    }
    if (theme === "sos") {
      return `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="180" fill="#0d0b10"/>
          <rect x="24" y="18" width="230" height="144" rx="12" fill="#15131c" stroke="rgba(255,255,255,0.1)"/>
          <text x="40" y="42" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11" font-weight="600">Street Network</text>
          <rect x="40" y="56" width="198" height="22" rx="6" fill="rgba(59,130,246,0.16)" stroke="rgba(59,130,246,0.35)"/>
          <rect x="40" y="86" width="198" height="22" rx="6" fill="rgba(255,255,255,0.05)"/>
          <rect x="40" y="116" width="198" height="22" rx="6" fill="rgba(255,255,255,0.05)"/>
          <!-- Mobile SOS Card -->
          <rect x="278" y="18" width="114" height="144" rx="16" fill="#1c1115" stroke="rgba(239,35,43,0.55)" stroke-width="1.5"/>
          <circle cx="335" cy="86" r="34" fill="rgba(239,35,43,0.2)"/>
          <circle cx="335" cy="86" r="24" fill="#ef232b"/>
          <text x="335" y="91" text-anchor="middle" fill="#ffffff" font-family="Bebas Neue, sans-serif" font-size="18" letter-spacing="1.5">SOS</text>
          <text x="335" y="142" text-anchor="middle" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="8.5">1-TAP SIREN</text>
        </svg>
      `;
    }
    if (theme === "flex") {
      return `
        <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="180" fill="#0d0b0f"/>
          <rect x="28" y="24" width="248" height="132" rx="12" fill="#17141d" stroke="rgba(255,255,255,0.1)"/>
          <rect x="44" y="42" width="110" height="16" rx="4" fill="#ef232b" opacity="0.85"/>
          <rect x="44" y="72" width="214" height="30" rx="6" fill="rgba(255,255,255,0.06)"/>
          <rect x="44" y="112" width="102" height="28" rx="6" fill="rgba(34,197,94,0.18)" stroke="rgba(34,197,94,0.4)"/>
          <rect x="156" y="112" width="102" height="28" rx="6" fill="rgba(255,255,255,0.06)"/>
          <rect x="294" y="42" width="96" height="114" rx="12" fill="#1c1822" stroke="rgba(255,255,255,0.14)"/>
          <circle cx="342" cy="78" r="16" fill="#22c55e" opacity="0.25"/>
          <text x="342" y="82" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10">LIVE</text>
          <rect x="310" y="108" width="64" height="8" rx="4" fill="rgba(255,255,255,0.2)"/>
          <rect x="318" y="124" width="48" height="8" rx="4" fill="rgba(255,255,255,0.12)"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 420 180" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="420" height="180" fill="#0e0b0d"/>
        <rect x="30" y="22" width="170" height="136" rx="12" fill="#191316" stroke="rgba(239,35,43,0.35)"/>
        <text x="48" y="48" fill="#fca5a5" font-family="JetBrains Mono, monospace" font-size="10">OWNER DASHBOARD</text>
        <rect x="48" y="64" width="134" height="24" rx="6" fill="rgba(255,255,255,0.07)"/>
        <rect x="48" y="96" width="134" height="44" rx="6" fill="rgba(239,35,43,0.14)"/>
        <rect x="220" y="22" width="170" height="136" rx="12" fill="#16141a" stroke="rgba(255,255,255,0.12)"/>
        <text x="238" y="48" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="10">STAFF PIN POS</text>
        <circle cx="268" cy="96" r="14" fill="rgba(255,255,255,0.08)"/>
        <circle cx="305" cy="96" r="14" fill="rgba(255,255,255,0.08)"/>
        <circle cx="342" cy="96" r="14" fill="rgba(239,35,43,0.3)"/>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     POPULATE SECTIONS FROM DATA
  -------------------------------------------------------------------------- */
  function renderHero() {
    $("nav-brand-badge").textContent = DATA.brand.monogram;
    $("hero-role").textContent = DATA.hero.topLeftRole;
    $("hero-subrole").textContent = DATA.hero.topLeftSub;
    $("hero-availability").textContent = DATA.hero.availability;
    $("hero-stroke-text").textContent = DATA.hero.backdropWord;
    $("hero-fill-text").textContent = DATA.hero.backdropWord;
    $("hero-greeting").textContent = DATA.hero.greeting;
    $("hero-name").innerHTML = escapeHtml(DATA.hero.displayName).replace(/\n/g, "<br/>");
    $("hero-subtitle").textContent = DATA.hero.subtitle;
    $("hero-tagline").textContent = DATA.hero.tagline;

    const portraitWrap = $("hero-portrait-wrap");
    if (DATA.hero.portraitImage) {
      portraitWrap.innerHTML = `<div class="hero-portrait-ring"><img src="${escapeHtml(DATA.hero.portraitImage)}" alt="${escapeHtml(DATA.brand.fullName)} portrait" /></div>`;
    } else {
      portraitWrap.innerHTML = createPortraitSvg(DATA.brand.monogram);
    }

    const statsEl = $("hero-stats");
    statsEl.innerHTML = DATA.hero.stats
      .map(
        (s, i) => `
        <div class="stat-row">
          <span class="stat-value" data-target="${s.value}" data-suffix="${escapeHtml(s.suffix)}" id="stat-val-${i}">0${escapeHtml(s.suffix)}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>
      `
      )
      .join("");

    // Count up hero numbers after intro reveal
    setTimeout(() => {
      DATA.hero.stats.forEach((s, i) => {
        const el = $(`stat-val-${i}`);
        if (!el) return;
        const start = performance.now();
        const duration = 900;
        function step(now) {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(eased * s.value);
          el.textContent = `${val}${s.suffix}`;
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, 1250);
  }

  function renderAbout() {
    $("about-index").textContent = DATA.about.indexLabel;
    $("about-heading").innerHTML = escapeHtml(DATA.about.heading).replace(/\n/g, "<br/>");

    $("about-details").innerHTML = DATA.about.details
      .map(
        (d) => `
        <div class="about-detail-row">
          <span class="about-detail-key">${escapeHtml(d.label)}</span>
          <span class="about-detail-val">${escapeHtml(d.value)}</span>
        </div>
      `
      )
      .join("");

    const photoCard = $("about-photo-card");
    if (DATA.about.workspaceImage) {
      photoCard.innerHTML = `<img src="${escapeHtml(DATA.about.workspaceImage)}" alt="Workspace" />`;
    } else {
      photoCard.innerHTML = createWorkspaceSvg(DATA.about.workspaceBadge);
    }

    $("about-lead").innerHTML = DATA.about.leadParagraph
      .map((seg) =>
        seg.highlight
          ? `<span class="lead-highlight">${escapeHtml(seg.text)}</span>`
          : escapeHtml(seg.text)
      )
      .join("");

    $("about-secondary").textContent = DATA.about.secondaryParagraph;
  }

  function renderInternships() {
    $("internships-index").textContent = DATA.internships.indexLabel;
    $("internships-title-white").textContent = DATA.internships.headingWhite;
    $("internships-title-red").textContent = DATA.internships.headingRed;
    $("internships-side-note").textContent = DATA.internships.sideNote;

    $("internships-grid").innerHTML = DATA.internships.items
      .map(
        (item, idx) => `
        <div class="wf-node" data-wf-label="Internship" data-wf-order="${idx + 2}" data-wf-dim="560 × 230">
          <article class="glass-card">
            <h3 class="internship-role">${escapeHtml(item.role)}</h3>
            <div class="internship-org">${escapeHtml(item.org)}</div>
            <ul class="internship-bullets">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
            <div class="pill-row">
              ${item.stack.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
            </div>
          </article>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     03 / PROJECTS — 3D CAROUSEL + METRIC BREAKDOWN
  -------------------------------------------------------------------------- */
  let activeSlide = 1; // Default highlight Spacecraft Anomaly Detection like the reel

  function updateCarouselPositions() {
    const cards = document.querySelectorAll(".carousel-card");
    const dots = document.querySelectorAll(".carousel-dot");
    const total = DATA.projects.items.length;

    cards.forEach((card, i) => {
      card.classList.remove("pos-center", "pos-left", "pos-right", "pos-far-left", "pos-far-right");
      let diff = i - activeSlide;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      if (diff === 0) card.classList.add("pos-center");
      else if (diff === -1) card.classList.add("pos-left");
      else if (diff === 1) card.classList.add("pos-right");
      else if (diff < -1) card.classList.add("pos-far-left");
      else card.classList.add("pos-far-right");
    });

    dots.forEach((d, i) => d.classList.toggle("active", i === activeSlide));
  }

  function renderProjects() {
    $("projects-index").textContent = DATA.projects.indexLabel;
    $("projects-title-white").textContent = DATA.projects.headingWhite;
    $("projects-title-red").textContent = DATA.projects.headingRed;
    $("projects-side-note").textContent = DATA.projects.sideNote;
    $("projects-subnote").textContent = DATA.projects.subNote;

    const stage = $("carousel-stage");
    const dotsWrap = $("carousel-dots");
    const total = DATA.projects.items.length;

    stage.innerHTML = DATA.projects.items
      .map(
        (p, idx) => `
        <article class="carousel-card" data-slide-index="${idx}">
          <div class="carousel-mockup">${createProjectMockupSvg(p.theme)}</div>
          <h3 class="carousel-card-title">${escapeHtml(p.title)}</h3>
          <p class="carousel-card-desc">${escapeHtml(p.shortDesc)}</p>
          <div class="pill-row">
            ${p.carouselTags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");

    dotsWrap.innerHTML = DATA.projects.items
      .map((_, idx) => `<button type="button" class="carousel-dot" data-dot-index="${idx}" aria-label="Slide ${idx + 1}"></button>`)
      .join("");

    stage.querySelectorAll(".carousel-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.slideIndex);
        if (idx !== activeSlide) {
          activeSlide = idx;
          updateCarouselPositions();
        }
      });
    });

    dotsWrap.querySelectorAll(".carousel-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        activeSlide = Number(dot.dataset.dotIndex);
        updateCarouselPositions();
      });
    });

    $("carousel-prev").addEventListener("click", () => {
      activeSlide = (activeSlide - 1 + total) % total;
      updateCarouselPositions();
    });

    $("carousel-next").addEventListener("click", () => {
      activeSlide = (activeSlide + 1) % total;
      updateCarouselPositions();
    });

    updateCarouselPositions();

    // 5-Column Metric Breakdown Grid
    $("project-metrics-grid").innerHTML = DATA.projects.items
      .map((p) => {
        const primaryBtn = p.liveUrl
          ? `<button type="button" class="btn-outline-sm" data-open-project="${escapeHtml(p.id)}">Open app</button>`
          : p.codeUrl
          ? `<a class="btn-outline-sm" href="${escapeHtml(p.codeUrl)}" target="_blank" rel="noopener noreferrer">Code</a>`
          : "";
        const demoBtn = p.hasDemo
          ? `<button type="button" class="btn-crimson-sm" data-demo-id="${escapeHtml(p.id)}">Try the demo</button>`
          : "";

        return `
          <article class="metric-project-card">
            <div>
              <div class="metric-hero-box">
                <div class="metric-big-num">${escapeHtml(p.metric)}</div>
                <div class="metric-caption">${escapeHtml(p.metricCaption)}</div>
              </div>
              <h3 class="metric-card-title">${escapeHtml(p.cardTitle)}</h3>
              <p class="metric-card-desc">${escapeHtml(p.cardDesc)}</p>
              <div class="pill-row">
                ${p.tags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
            <div class="metric-card-actions">
              ${primaryBtn}
              ${demoBtn}
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll("[data-demo-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectDemo(btn.dataset.demoId));
    });

    document.querySelectorAll("[data-open-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectPreview(btn.dataset.openProject));
    });

    const allProjectsBtn = $("view-all-projects-btn");
    if (allProjectsBtn && Array.isArray(DATA.projects.allProjectsCatalog)) {
      allProjectsBtn.textContent = `Explore all ${DATA.projects.allProjectsCatalog.length} projects & GitHub repositories`;
      allProjectsBtn.addEventListener("click", () => {
        openModal(
          "FULL PROJECT ARCHIVE",
          `${DATA.projects.allProjectsCatalog.length} AI, Full-Stack & Data Projects`,
          `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px;">
            ${DATA.projects.allProjectsCatalog
              .map(
                (repo) => `
              <div class="demo-panel" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="font-weight:600;color:#fff;margin-bottom:4px;">${escapeHtml(repo.name)}</div>
                  <div class="mono-label" style="font-size:0.62rem;color:#ff3b3b;margin-bottom:8px;">${escapeHtml(repo.stack)}</div>
                  <div style="font-size:0.82rem;color:#a1a1aa;line-height:1.45;">${escapeHtml(repo.desc)}</div>
                </div>
                <div>
                  <a class="btn-outline-sm" style="display:inline-block;" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
                </div>
              </div>
            `
              )
              .join("")}
          </div>`
        );
      });
    }
  }

  /* --------------------------------------------------------------------------
     04 / TOOLKIT
  -------------------------------------------------------------------------- */
  function renderToolkit() {
    $("toolkit-index").textContent = DATA.toolkit.indexLabel;
    $("toolkit-title-white").textContent = DATA.toolkit.headingWhite;
    $("toolkit-title-red").textContent = DATA.toolkit.headingRed;
    $("toolkit-side-note").textContent = DATA.toolkit.sideNote;

    $("toolkit-grid").innerHTML = DATA.toolkit.cards
      .map(
        (card, idx) => `
        <div class="wf-node" data-wf-label="Card" data-wf-order="${idx + 2}" data-wf-dim="370 × 175">
          <article class="glass-card">
            <h3 class="toolkit-card-title">${escapeHtml(card.title)}</h3>
            <p class="toolkit-card-desc">${escapeHtml(card.description)}</p>
            <div class="pill-row">
              ${card.tags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
            </div>
          </article>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     05 / CERTIFICATES
  -------------------------------------------------------------------------- */
  function renderCertCard(cert) {
    return `
      <article class="cert-card">
        <div class="cert-preview-sheet accent-${escapeHtml(cert.accent)}">
          <div class="cert-sheet-badge">${escapeHtml(cert.badge)}</div>
          <div class="cert-sheet-title">${escapeHtml(cert.title)}</div>
          <div class="cert-sheet-footer">
            <span>${escapeHtml(cert.issuer)}</span>
            <span>${escapeHtml(cert.credentialId)}</span>
          </div>
        </div>
        <h3 class="cert-card-title">${escapeHtml(cert.title)}</h3>
        <p class="cert-card-period">${escapeHtml(cert.period)}</p>
      </article>
    `;
  }

  function renderCertificates() {
    $("certificates-index").textContent = DATA.certificates.indexLabel;
    $("certificates-title-white").textContent = DATA.certificates.headingWhite;
    $("certificates-title-red").textContent = DATA.certificates.headingRed;

    const previewItems = DATA.certificates.items.slice(0, 3);
    $("certificates-grid").innerHTML = previewItems
      .map(
        (cert, idx) => `
        <div class="wf-node" data-wf-label="Credential" data-wf-order="${idx + 1}" data-wf-dim="380 × 310">
          ${renderCertCard(cert)}
        </div>
      `
      )
      .join("");

    const allBtn = $("view-all-certs-btn");
    allBtn.textContent = `View all ${DATA.certificates.items.length} certificates`;
    allBtn.addEventListener("click", () => {
      openModal(
        "CREDENTIALS ARCHIVE",
        `All ${DATA.certificates.items.length} Certificates`,
        `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">
          ${DATA.certificates.items.map(renderCertCard).join("")}
        </div>`
      );
    });
  }

  /* --------------------------------------------------------------------------
     06 / JOURNEY TIMELINE
  -------------------------------------------------------------------------- */
  function renderJourney() {
    $("journey-index").textContent = DATA.journey.indexLabel;
    $("journey-title-white").textContent = DATA.journey.headingWhite;
    $("journey-title-red").textContent = DATA.journey.headingRed;
    $("journey-side-note").textContent = DATA.journey.sideNote;

    $("journey-nodes-grid").innerHTML = DATA.journey.milestones
      .map(
        (m) => `
        <article class="journey-node-card">
          <div class="journey-dot"></div>
          <div class="journey-year">${escapeHtml(m.year)}</div>
          <h3 class="journey-title">${escapeHtml(m.title)}</h3>
          <p class="journey-desc">${escapeHtml(m.description)}</p>
        </article>
      `
      )
      .join("");

    const curveLine = $("journey-curve-line");
    const journeySec = $("journey");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) curveLine.classList.add("drawn");
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(journeySec);
  }

  /* --------------------------------------------------------------------------
     MARQUEE STRIP
  -------------------------------------------------------------------------- */
  function renderMarquee() {
    const chunk = DATA.marquee
      .map((item) => `<span class="marquee-item">${escapeHtml(item)}</span><span class="marquee-dot"></span>`)
      .join("");
    $("marquee-track").innerHTML = chunk + chunk;
  }

  /* --------------------------------------------------------------------------
     CONTACT & FOOTER
  -------------------------------------------------------------------------- */
  function socialIconSvg(kind) {
    if (kind === "linkedin") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`;
    }
    if (kind === "github") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33c.85 0 1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>`;
    }
    if (kind === "instagram") {
      return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;
    }
    return `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
  }

  function renderContact() {
    $("contact-heading-top").textContent = DATA.contact.headingTop;
    $("contact-heading-bottom").textContent = DATA.contact.headingBottom;
    $("contact-subtitle").textContent = DATA.contact.subtitle;
    $("swarm-caption").textContent = DATA.contact.swarmLabel;
    $("footer-watermark").textContent = DATA.brand.watermarkName;
    $("footer-copyright").textContent = `© ${DATA.brand.year} ${DATA.brand.watermarkName}`;

    $("contact-cards-row").innerHTML = `
      <a class="contact-action-card" href="${escapeHtml(DATA.contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">
        <span class="contact-action-icon">💬</span>
        <div>
          <div class="contact-action-title">Chat on WhatsApp</div>
          <div class="contact-action-sub">Direct message</div>
        </div>
      </a>
      <a class="contact-action-card" href="mailto:${escapeHtml(DATA.contact.email)}">
        <span class="contact-action-icon">✉</span>
        <div>
          <div class="contact-action-title">Send an email</div>
          <div class="contact-action-sub">${escapeHtml(DATA.contact.email)}</div>
        </div>
      </a>
    `;

    $("contact-pills-row").innerHTML = `
      <button type="button" class="contact-pill-btn" id="copy-email-btn">📋 Copy my email</button>
      <a class="contact-pill-btn" href="${escapeHtml(DATA.contact.resumeUrl)}" id="resume-link-btn">📄 Resume</a>
    `;

    $("contact-socials-row").innerHTML = DATA.contact.socials
      .map(
        (s) => `
        <a class="social-circle-btn" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}">
          ${socialIconSvg(s.icon)}
        </a>
      `
      )
      .join("");

    $("copy-email-btn").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.contact.email);
        showToast(`Copied ${DATA.contact.email}`);
      } catch {
        showToast(`Email: ${DATA.contact.email}`);
      }
    });

    $("resume-link-btn").addEventListener("click", (e) => {
      if (DATA.contact.resumeUrl === "#resume") {
        e.preventDefault();
        showToast("Link your resume PDF in js/data.js -> contact.resumeUrl");
      }
    });

    $("visitor-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      const name = String(formData.get("name") || "").trim();
      $("form-feedback").textContent = `Thanks ${name || "friend"} — message noted!`;
      e.target.reset();
      showToast("Greeting sent!");
    });

    $("back-to-top-btn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function updateClock() {
      try {
        const now = new Date();
        const formatted = now.toLocaleTimeString("en-GB", {
          timeZone: DATA.brand.timeZone,
          hour12: false,
        });
        $("footer-clock").textContent = `${DATA.brand.cityLabel}, ${formatted} ${DATA.brand.timeZoneAbbr}`;
      } catch {
        $("footer-clock").textContent = `${DATA.brand.cityLabel}, ${new Date().toLocaleTimeString()}`;
      }
    }
    updateClock();
    setInterval(updateClock, 1000);
  }

  /* --------------------------------------------------------------------------
     INTERACTIVE DEMOS & MODAL SYSTEM
  -------------------------------------------------------------------------- */
  function openModal(kicker, title, htmlBody) {
    $("modal-kicker").textContent = kicker;
    $("modal-title").textContent = title;
    $("modal-body").innerHTML = htmlBody;
    $("portfolio-modal").hidden = false;
  }

  function closeModal() {
    $("portfolio-modal").hidden = true;
  }

  function openProjectPreview(id) {
    const project = DATA.projects.items.find((p) => p.id === id);
    if (!project) return;
    openModal(
      "LIVE APP PREVIEW",
      project.cardTitle,
      `
      <div class="demo-panel">
        <div class="carousel-mockup" style="height:220px;margin-bottom:16px;">${createProjectMockupSvg(project.theme)}</div>
        <p style="margin:0 0 14px;color:#d4d4d8;">${escapeHtml(project.cardDesc)}</p>
        <div class="pill-row">${project.tags.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}</div>
      </div>
    `
    );
  }

  function openProjectDemo(id) {
    const project = DATA.projects.items.find((p) => p.id === id);
    if (!project) return;

    if (project.demoType === "rag") {
      openModal(
        "INTERACTIVE RAG WALKTHROUGH",
        "StudyVault — Hybrid FAISS + SQLite RAG",
        `
        <div class="demo-panel">
          <p style="margin:0 0 12px;color:#d4d4d8;font-size:0.88rem;">
            Query persistent FAISS (IndexFlatIP) + lexical hybrid retrieval with offline TF-IDF/SVD citation fallback.
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-outline-sm" id="sim-normal-btn">Hybrid Gemini Query</button>
            <button type="button" class="btn-crimson-sm" id="sim-anomaly-btn">Offline TF-IDF/SVD Fallback</button>
          </div>
          <div class="demo-log" id="spacecraft-log">FAISS index loaded (IndexFlatIP, overlapping page chunks)...</div>
        </div>
      `
      );
      $("sim-normal-btn").onclick = () => {
        $("spacecraft-log").innerHTML =
          `[QUERY] "How does dynamic thresholding prevent false positives?"<br/>` +
          `[RETRIEVAL] Top-3 hybrid vector + lexical chunks fused (score: 0.91)<br/>` +
          `[ANSWER] <span style="color:#4ade80;">Grounded response generated</span> with citations [KDD2018_Notes.pdf, p.4].`;
      };
      $("sim-anomaly-btn").onclick = () => {
        $("spacecraft-log").innerHTML =
          `[MODE] Offline fallback active (TF-IDF + TruncatedSVD)<br/>` +
          `[CITATION] Extracted exact snippet from <span style="color:#93c5fd;">[DBMS_Unit3.md, p.2]</span><br/>` +
          `[TESTS] 2 automated pytest suites passing in Docker.`;
      };
      return;
    }

    if (project.demoType === "landslide") {
      openModal(
        "INTERACTIVE MODEL OVERVIEW",
        "Landslide Susceptibility Mapping — Multimodal ML",
        `
        <div class="demo-panel">
          <p style="margin:0 0 12px;color:#d4d4d8;font-size:0.88rem;">
            Inspect multimodal fusion across RT-DETR vision features and geospatial signals (SRTM DEM, SoilGrids, GPM, Sentinel-1 SAR).
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn-outline-sm" id="mcp-safe-btn">Run Zone Inference</button>
            <button type="button" class="btn-crimson-sm" id="mcp-escape-btn">Inspect Held-Out Metrics</button>
          </div>
          <div class="demo-log" id="mcp-log">FastAPI inference server ready across 30 Indian disaster zones...</div>
        </div>
      `
      );
      $("mcp-safe-btn").onclick = () => {
        $("mcp-log").innerHTML =
          `→ Fusing RT-DETR vision + SRTM slope + GPM rainfall + SAR backscatter<br/>` +
          `<span style="color:#ff5555;">[RISK: HIGH]</span> Susceptibility probability: 0.94 rendered on React-Leaflet map.`;
      };
      $("mcp-escape-btn").onclick = () => {
        $("mcp-log").innerHTML =
          `→ Evaluated on 900 held-out slopes:<br/>` +
          `<span style="color:#4ade80;">✓ Test Accuracy: 99.89% | ROC-AUC: 1.0000</span>`;
      };
      return;
    }

    openModal(
      "INTERACTIVE FRAUD ENGINE",
      "SentinelPay — Hybrid ML & Rules Scoring",
      `
      <div class="demo-panel">
        <p style="margin:0 0 12px;color:#d4d4d8;font-size:0.88rem;">
          Test real-time UPI/Card risk scoring combining RandomForest, IsolationForest, and velocity rules.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn-outline-sm" id="sos-ok-btn">Score Normal UPI Txn</button>
          <button type="button" class="btn-crimson-sm" id="sos-trigger-btn">Simulate High-Velocity Anomaly</button>
        </div>
        <div class="demo-log" id="sos-log">SentinelPay FastAPI scoring engine standing by...</div>
      </div>
    `
    );
    $("sos-ok-btn").onclick = () => {
      $("sos-log").innerHTML =
        `[SCORE] RF Prob: 0.04 | IsolationForest: normal | Velocity: 1 txn/hr<br/>` +
        `<span style="color:#4ade80;">[DECISION: APPROVE]</span> Known device &amp; typical ticket size.`;
    };
    $("sos-trigger-btn").onclick = () => {
      $("sos-log").innerHTML =
        `[SCORE] RF Prob: 0.93 | IsolationForest: outlier | New device + 5 txns/2m<br/>` +
        `<span style="color:#ff5555;">[DECISION: BLOCK]</span> High velocity + unseen device fingerprint flagged (3 pytest suites verified).`;
    };
  }

  /* --------------------------------------------------------------------------
     NAVIGATION & GLOBAL CONTROLS
  -------------------------------------------------------------------------- */
  function initNavigation() {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = ["home", "about", "work", "skills", "contact"]
      .map((id) => $(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.dataset.section === id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));

    $("replay-animations-btn").addEventListener("click", () => {
      window.WireframeEngine.replayAllWireframes();
      showToast("Replaying wireframe cursor build-in");
    });

    $("modal-close-btn").addEventListener("click", closeModal);
    $("portfolio-modal").addEventListener("click", (e) => {
      if (e.target === $("portfolio-modal")) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") $("carousel-prev").click();
      if (e.key === "ArrowRight") $("carousel-next").click();
    });
  }

  /* --------------------------------------------------------------------------
     BOOT
  -------------------------------------------------------------------------- */
  function init() {
    renderHero();
    renderAbout();
    renderInternships();
    renderProjects();
    renderToolkit();
    renderCertificates();
    renderJourney();
    renderMarquee();
    renderContact();
    initNavigation();

    window.WireframeEngine.initWireframeObserver();
    window.WireframeEngine.initCursorSwarmCanvas();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
