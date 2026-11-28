(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Loader ---------- */
  document.body.classList.add("loading");
  const hideLoader = () => { $("#loader").classList.add("done"); document.body.classList.remove("loading"); };
  window.addEventListener("load", () => setTimeout(hideLoader, 500));
  setTimeout(hideLoader, 2200); // never block the visitor on slow networks

  $("#year").textContent = new Date().getFullYear();

  /* ---------- Render projects ---------- */
  const catLabel = { web: "Web & Apps", iot: "IoT & IA", nfc: "NFC & QR" };
  const grid = $("#projects-grid");
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card reveal ${p.featured ? "featured" : ""}" data-cat="${p.category}" data-id="${p.id}" tabindex="0">
      <div class="card-media ${p.mobile ? "mobile" : ""}">
        ${p.videoMain
          ? `<video class="card-video" src="${p.video}#t=6" ${p.image ? `poster="${p.image}"` : ""} muted loop playsinline preload="metadata"></video><span class="play-hint">${ico("play")}</span>`
          : `<img src="${p.image}" alt="Aperçu ${esc(p.title)}" loading="lazy" />`}
        <div class="card-badges">
          <span class="pill">${catLabel[p.category]}</span>
          ${p.live ? '<span class="pill live">En ligne</span>' : ""}
          ${p.confidential ? `<span class="pill">${ico("lock")} Vidéo · Projet confidentiel</span>` : p.videoMain ? `<span class="pill">${ico("film")} Vidéo de démo</span>` : ""}
        </div>
      </div>
      <div class="card-body">
        <span class="card-date mono">${esc(p.date)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.subtitle)}</p>
        <div class="tags">${p.tags.slice(0, 5).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="card-links">
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">${ico("globe")} Voir le site</a>` : ""}
        </div>
        <span class="card-more">Détails & pourquoi moi</span>
      </div>
    </article>`).join("");

  // image fallback (if a screenshot is missing)
  $$(".card-media img").forEach((img) => img.addEventListener("error", () => { img.src = "assets/shots/placeholder.svg"; }, { once: true }));

  // video previews: play on hover
  $$(".card-video").forEach((v) => {
    const card = v.closest(".card");
    card.addEventListener("mouseenter", () => v.play().catch(() => {}));
    card.addEventListener("mouseleave", () => v.pause());
  });

  /* ---------- Filters ---------- */
  $$(".filter").forEach((btn) => btn.addEventListener("click", () => {
    $$(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.f;
    $$(".card").forEach((c, i) => {
      const show = f === "all" || c.dataset.cat === f;
      c.classList.toggle("hide", !show);
      if (show) { c.classList.remove("in"); setTimeout(() => c.classList.add("in"), 40 + i * 60); }
    });
  }));

  /* ---------- Skills / marquee / timeline ---------- */
  $("#skills-grid").innerHTML = SKILLS.map((s) => `
    <div class="skill reveal">
      <span class="skill-icon">${ico(s.icon)}</span>
      <h3>${esc(s.title)}</h3>
      <div class="tags">${s.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div>
    </div>`).join("");
  const words = ["5G NR", "IoT", "ESP32", "MQTT", "Supabase", "PostgreSQL", "OFDM", "MIMO", "Flask", "PWA", "NFC", "Computer Vision", "Electron", "Android"];
  $("#marquee").innerHTML = [...words, ...words].map((w) => `<span>${w} ✦</span>`).join("");
  $("#timeline").innerHTML = TIMELINE.map((t) => `
    <div class="tl-item reveal">
      <span class="tl-date mono">${esc(t.date)}</span>
      <h3>${esc(t.title)}</h3>
      <span class="tl-place">${esc(t.place)}</span>
      <p>${esc(t.text)}</p>
    </div>`).join("");

  /* ---------- Modal ---------- */
  const modal = $("#modal");
  const openModal = (id) => {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;
    const wa = `https://wa.me/${PROFILE.phone.replace("+", "")}?text=${encodeURIComponent(`Bonjour Zakaria, j'ai vu votre projet « ${p.title} » sur votre portfolio. Je voudrais quelque chose de similaire : `)}`;
    $("#modal-content").innerHTML = `
      ${p.videoMain
        ? `<div class="m-media m-video"><video src="${p.video}" autoplay muted playsinline controls preload="auto"></video></div>`
        : `<div class="m-media ${p.video ? "has-video" : ""} ${p.mobile ? "mobile" : ""}">
        <img src="${p.image}" alt="Capture ${esc(p.title)}" onerror="this.src='assets/shots/placeholder.svg'" />
        ${p.video ? `<video src="${p.video}" autoplay muted loop playsinline controls></video>` : ""}
      </div>`}
      <div class="m-body">
        <span class="card-date mono">${esc(p.date)} · ${catLabel[p.category]}</span>
        <h3>${esc(p.title)}</h3>
        <p class="m-sub">${esc(p.subtitle)}</p>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        ${p.gallery ? `<div class="m-gallery">${p.gallery.map((g) => `<figure><a href="${g.src}" target="_blank" rel="noopener"><img src="${g.src}" alt="${esc(g.caption)}" loading="lazy" /></a><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}</div>` : ""}
        <div class="pitch">
          <h4>${ico("bulb")} Pourquoi travailler avec moi sur ce type de projet ?</h4>
          <p>${esc(p.pitch)}</p>
        </div>
        <div class="m-actions">
          <a class="btn" href="${wa}" target="_blank" rel="noopener">${ico("chat")} Je veux un projet comme ça</a>
          ${p.live ? `<a class="btn btn-ghost" href="${p.live}" target="_blank" rel="noopener">${ico("globe")} Voir le site en ligne</a>` : ""}
        </div>
        ${p.confidential
          ? `<p class="private-note">${ico("lock")} Projet client confidentiel : la plateforme et son code source ne sont pas publics. La vidéo ci-dessus présente ses fonctionnalités — démonstration privée sur demande.</p>`
          : ""}
      </div>`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const v = $("video", modal); if (v) v.pause();
  };
  grid.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".card");
    if (card) openModal(card.dataset.id);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".card");
    if (card && e.key === "Enter") openModal(card.dataset.id);
  });
  $$("[data-close]", modal).forEach((el) => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ---------- Typing effect ---------- */
  const typed = $(".typed");
  let ri = 0, ci = 0, del = false;
  const type = () => {
    const word = PROFILE.roles[ri];
    typed.textContent = word.slice(0, ci);
    if (!del && ci < word.length) ci++;
    else if (del && ci > 0) ci--;
    else if (!del) { del = true; return setTimeout(type, 1600); }
    else { del = false; ri = (ri + 1) % PROFILE.roles.length; }
    setTimeout(type, del ? 40 : 85);
  };
  reduce ? (typed.textContent = PROFILE.roles[0]) : type();

  /* ---------- Reveal on scroll + counters ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 90}ms`;
      el.classList.add("in");
      setTimeout(() => (el.style.transitionDelay = ""), 1200);
      io.unobserve(el);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, to = +el.dataset.to, t0 = performance.now();
      const step = (t) => {
        const k = Math.min((t - t0) / 1600, 1);
        el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      cio.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$(".count").forEach((el) => cio.observe(el));

  /* ---------- 3D tilt on cards ---------- */
  if (!reduce && matchMedia("(hover: hover)").matches) {
    grid.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-6px)`;
    });
    grid.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".card");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });
  }

  /* ---------- Nav, progress bar, cursor glow ---------- */
  const nav = $(".nav"), bar = $(".scroll-progress"), glow = $(".cursor-glow");
  const links = $$(".nav-links a[href^='#']");
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  window.addEventListener("scroll", () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("scrolled", y > 30);
    bar.style.width = `${(y / h) * 100}%`;
    let cur = null;
    sections.forEach((s) => { if (s.offsetTop - 140 <= y) cur = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${cur}`));
  }, { passive: true });
  window.addEventListener("mousemove", (e) => { glow.style.left = `${e.clientX}px`; glow.style.top = `${e.clientY}px`; }, { passive: true });
  $(".nav-toggle").addEventListener("click", () => $(".nav-links").classList.toggle("open"));
  links.forEach((a) => a.addEventListener("click", () => $(".nav-links").classList.remove("open")));

  /* ---------- Background: network nodes + signal waves ---------- */
  const cv = $("#bg"), ctx = cv.getContext("2d");
  let W, H, nodes = [], mouse = { x: -999, y: -999 }, t = 0;
  const resize = () => {
    W = cv.width = innerWidth * devicePixelRatio; H = cv.height = innerHeight * devicePixelRatio;
    cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
    const n = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.35 * devicePixelRatio, vy: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
      r: (Math.random() * 1.6 + 0.6) * devicePixelRatio,
    }));
  };
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; });
  resize();
  const D = 140;
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // sine waves (signal)
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      const amp = (18 + k * 10) * devicePixelRatio, base = H * (0.72 + k * 0.07);
      for (let x = 0; x <= W; x += 8) {
        const y = base + Math.sin(x / (160 + k * 60) / devicePixelRatio + t * (0.8 + k * 0.3)) * amp * Math.sin(t * 0.3 + k);
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.strokeStyle = ["rgba(34,211,238,.10)", "rgba(139,92,246,.09)", "rgba(52,211,153,.07)"][k];
      ctx.lineWidth = 1.5 * devicePixelRatio;
      ctx.stroke();
    }
    // nodes
    const d2 = (D * devicePixelRatio) ** 2;
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;
      const dx = n.x - mouse.x, dy = n.y - mouse.y, dm = dx * dx + dy * dy;
      if (dm < d2) { n.x += dx * 0.01; n.y += dy * 0.01; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, dd = dx * dx + dy * dy;
        if (dd < d2) {
          ctx.strokeStyle = `rgba(34,211,238,${0.16 * (1 - dd / d2)})`;
          ctx.lineWidth = devicePixelRatio;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      ctx.fillStyle = "rgba(165,243,252,.6)";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
    t += 0.01;
    if (!reduce) requestAnimationFrame(draw);
  };
  draw();
})();
