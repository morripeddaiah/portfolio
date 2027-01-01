/**
 * ============================================================================
 * MULTIPLAYER CURSOR & WIREFRAME BUILD-IN ENGINE
 * ============================================================================
 * Recreates the live Figma-like collaborative layout assembly seen in the reel:
 * - Sections begin as blue wireframe bounding boxes with dimensions & tags.
 * - On scroll-into-view, named multiplayer cursors glide across nodes with
 *   action pills ("laying out", "typing", "filling in", "editing content")
 *   and progressively resolve each skeleton into the crisp live UI.
 * - In the Contact section, renders the circular team cursor constellation.
 */
(function () {
  const CURSOR_AGENTS = [
    { name: "Deploy", color: "#eab308", actions: ["editing content", "reviewing", "publishing"] },
    { name: "Tester", color: "#f97316", actions: ["filling in", "checking layout", "verifying"] },
    { name: "Data", color: "#3b82f6", actions: ["blocking out", "binding props", "aligning"] },
    { name: "Model", color: "#ef4444", actions: ["typing", "tuning copy", "refining"] },
    { name: "Signal", color: "#06b6d4", actions: ["adding frame", "laying out", "wiring"] },
    { name: "Trainer", color: "#a855f7", actions: ["styling card", "fitting grid", "polishing"] },
    { name: "Metrics", color: "#22c55e", actions: ["measuring", "inspecting", "reviewing"] },
    { name: "Features", color: "#f59e0b", actions: ["annotating", "grouping", "sizing"] },
    { name: "Python", color: "#ec4899", actions: ["writing content", "formatting", "pushing"] },
    { name: "Vision", color: "#6366f1", actions: ["rendering", "previewing", "snapshotting"] },
  ];

  function makeCursorEl(agent, initialAction) {
    const el = document.createElement("div");
    el.className = "mp-cursor";
    el.innerHTML = `
      <svg class="mp-cursor-arrow" viewBox="0 0 24 24" fill="none">
        <path d="M4.5 2.5L20 11.5L12.5 13.8L9.5 21L4.5 2.5Z" fill="${agent.color}" stroke="#090708" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
      <div class="mp-cursor-tags">
        <span class="mp-cursor-name" style="background:${agent.color}">${agent.name}</span>
        <span class="mp-cursor-action">${initialAction}</span>
      </div>
    `;
    return el;
  }

  function getRelativeCenter(node, container) {
    const cRect = container.getBoundingClientRect();
    const nRect = node.getBoundingClientRect();
    const jitterX = (Math.random() - 0.5) * Math.min(120, nRect.width * 0.45);
    const jitterY = (Math.random() - 0.5) * Math.min(50, nRect.height * 0.35);
    return {
      x: Math.max(12, Math.min(cRect.width - 140, nRect.left - cRect.left + nRect.width * 0.48 + jitterX)),
      y: Math.max(8, Math.min(cRect.height - 40, nRect.top - cRect.top + nRect.height * 0.42 + jitterY)),
    };
  }

  function setWireframeState(section, state) {
    const nodes = section.querySelectorAll(".wf-node");
    nodes.forEach((node) => {
      node.classList.remove("is-wireframe", "is-building", "is-resolved");
      node.classList.add(state);
    });
  }

  function animateSectionBuild(section) {
    if (section.dataset.wfPlayed === "true") return;
    section.dataset.wfPlayed = "true";

    const layer = section.querySelector(".cursor-layer");
    const nodes = Array.from(section.querySelectorAll(".wf-node")).sort(
      (a, b) => Number(a.dataset.wfOrder || 0) - Number(b.dataset.wfOrder || 0)
    );

    if (!layer || nodes.length === 0) return;

    layer.innerHTML = "";
    const activeCount = Math.min(6, Math.max(4, nodes.length));
    const shuffled = [...CURSOR_AGENTS].sort(() => Math.random() - 0.5).slice(0, activeCount);

    const cursors = shuffled.map((agent, idx) => {
      const el = makeCursorEl(agent, agent.actions[0]);
      const startX = 60 + ((idx * 170) % Math.max(240, section.clientWidth - 180));
      const startY = 30 + (idx % 3) * 75;
      el.style.transform = `translate3d(${startX}px, ${startY}px, 0)`;
      layer.appendChild(el);
      requestAnimationFrame(() => el.classList.add("visible"));
      return { el, agent };
    });

    // Sequentially visit each wireframe node and resolve it
    nodes.forEach((node, idx) => {
      const baseDelay = 180 + idx * 175;

      setTimeout(() => {
        if (!node.classList.contains("is-resolved")) {
          node.classList.remove("is-wireframe");
          node.classList.add("is-building");
        }

        // Send 1–2 cursors onto this node
        const c1 = cursors[idx % cursors.length];
        const pos1 = getRelativeCenter(node, section);
        c1.el.querySelector(".mp-cursor-action").textContent =
          c1.agent.actions[idx % c1.agent.actions.length];
        c1.el.style.transform = `translate3d(${pos1.x}px, ${pos1.y}px, 0)`;

        if (cursors.length > 2) {
          const c2 = cursors[(idx + 2) % cursors.length];
          const pos2 = getRelativeCenter(node, section);
          c2.el.querySelector(".mp-cursor-action").textContent =
            c2.agent.actions[(idx + 1) % c2.agent.actions.length];
          c2.el.style.transform = `translate3d(${pos2.x}px, ${pos2.y}px, 0)`;
        }
      }, baseDelay);

      setTimeout(() => {
        node.classList.remove("is-wireframe", "is-building");
        node.classList.add("is-resolved");
      }, baseDelay + 420);
    });

    // Gently disperse & fade cursors after section finishes resolving
    const totalDuration = 180 + nodes.length * 175 + 950;
    setTimeout(() => {
      cursors.forEach((c, idx) => {
        const edgeX = idx % 2 === 0 ? section.clientWidth - 130 : 24;
        const edgeY = Math.min(section.clientHeight - 40, 80 + idx * 65);
        c.el.querySelector(".mp-cursor-action").textContent = "ready";
        c.el.style.transform = `translate3d(${edgeX}px, ${edgeY}px, 0)`;
      });
    }, totalDuration);

    setTimeout(() => {
      cursors.forEach((c) => c.el.classList.remove("visible"));
    }, totalDuration + 1100);
  }

  function initWireframeObserver() {
    const sections = document.querySelectorAll(".wireframe-section");
    sections.forEach((sec) => setWireframeState(sec, "is-wireframe"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSectionBuild(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -60px 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function replayAllWireframes() {
    const sections = document.querySelectorAll(".wireframe-section");
    sections.forEach((sec) => {
      sec.dataset.wfPlayed = "false";
      setWireframeState(sec, "is-wireframe");
    });

    // Trigger visible sections immediately
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.88 && rect.bottom > 80) {
        animateSectionBuild(sec);
      }
    });
  }

  /* ==========================================================================
     CONTACT CURSOR CONSTELLATION SWARM ("THE WHOLE TEAM IS ALREADY HERE")
  ========================================================================== */
  function initCursorSwarmCanvas() {
    const canvas = document.getElementById("cursor-swarm-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 420;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const palette = [
      "#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4",
      "#3b82f6", "#6366f1", "#a855f7", "#ec4899", "#f43f5e",
    ];

    const particles = [];
    const rings = [
      { count: 1, radius: 0 },
      { count: 6, radius: 40 },
      { count: 12, radius: 82 },
      { count: 18, radius: 124 },
      { count: 22, radius: 164 },
    ];

    rings.forEach((ring, rIdx) => {
      for (let i = 0; i < ring.count; i++) {
        const angle = (i / ring.count) * Math.PI * 2 + rIdx * 0.45;
        particles.push({
          baseAngle: angle,
          radius: ring.radius + (Math.random() - 0.5) * 10,
          speed: (rIdx % 2 === 0 ? 1 : -1) * (0.002 + (5 - rIdx) * 0.0005),
          phase: Math.random() * Math.PI * 2,
          color: palette[(i + rIdx * 3) % palette.length],
          scale: rIdx === 0 ? 1.15 : 0.78 + Math.random() * 0.25,
        });
      }
    });

    const pointer = { x: -999, y: -999 };
    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * size;
      pointer.y = ((e.clientY - rect.top) / rect.height) * size;
    });
    canvas.addEventListener("mouseleave", () => {
      pointer.x = -999;
      pointer.y = -999;
    });

    let tick = 0;
    function render() {
      tick += 0.025;
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size / 2;

      // Subtle crimson halo behind the swarm
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 190);
      grad.addColorStop(0, "rgba(239, 35, 43, 0.14)");
      grad.addColorStop(1, "rgba(239, 35, 43, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, 190, 0, Math.PI * 2);
      ctx.fill();

      particles.forEach((p) => {
        p.baseAngle += p.speed;
        const breathe = Math.sin(tick + p.phase) * 4;
        const r = p.radius + breathe;
        let x = cx + Math.cos(p.baseAngle) * r;
        let y = cy + Math.sin(p.baseAngle) * r;

        // Gentle mouse repulsion
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 75 && dist > 0.1) {
          const push = ((75 - dist) / 75) * 18;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
        }

        // Point cursor inward toward center (or slightly angled)
        const rot = Math.atan2(cy - y, cx - x) + Math.PI / 4;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.scale(p.scale, p.scale);

        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.lineTo(7, 7);
        ctx.lineTo(1, 4);
        ctx.lineTo(-5, 8);
        ctx.closePath();

        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "#090708";
        ctx.stroke();
        ctx.restore();
      });

      requestAnimationFrame(render);
    }

    render();
  }

  window.WireframeEngine = {
    initWireframeObserver,
    replayAllWireframes,
    initCursorSwarmCanvas,
  };
})();
