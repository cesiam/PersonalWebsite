(() => {
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------- Rings ---------- */
  // inner marigold ring, two cream rings, then marigold rings fading outward
  const NS = "http://www.w3.org/2000/svg";
  const CX = 560, CY = 450;
  const rings = [
    { r: 150, c: "#F0A835", w: 15 },
    { r: 184, c: "#F3E6CC", w: 22 },
    { r: 218, c: "#F3E6CC", w: 22 },
  ];
  for (let i = 0; i < 8; i++) rings.push({ r: 252 + i * 29, c: "#F0A835", w: 15, fade: i });
  const glowG = document.getElementById("ringset-glow");
  const outerG = document.getElementById("ringset-outer");
  const crispG = document.getElementById("ringset");
  const circle = (g, { r, c, w }, opacity) => {
    const el = document.createElementNS(NS, "circle");
    el.setAttribute("cx", CX); el.setAttribute("cy", CY); el.setAttribute("r", r);
    el.setAttribute("fill", "none"); el.setAttribute("stroke", c);
    el.setAttribute("stroke-width", w); el.setAttribute("opacity", opacity);
    g.appendChild(el);
  };
  if (crispG) {
    // one soft halo behind the whole set
    circle(glowG, { r: 340, c: "#F0A835", w: 230 }, 0.16);
    rings.forEach((ring) => {
      const f = ring.fade ?? -1;
      if (f >= 4) circle(outerG, ring, Math.max(0.22, 0.85 - (f - 4) * 0.2));
      else circle(crispG, ring, 1);
    });
  }

  /* ---------- Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduceMotion && window.Lenis) {
    lenis = new Lenis({ duration: 1.2, easing: (t) => 1 - Math.pow(1 - t, 4) });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  /* ---------- Views & routing ----------
     #top / (none)   home: the bio
     #projects       home: the first project step
     #q/<slug>       home: the first step of that question
     #readings #media #puzzles   that section alone          */
  const body = document.body;
  const root = document.documentElement;
  const scroller = document.querySelector(".scroller");
  const stage = document.querySelector(".stage");
  const SECTIONS = ["readings", "media", "puzzles"];
  const PROJECTS = window.PROJECTS || {};
  const QUESTIONS = (window.QUESTIONS || [])
    .filter((q) => !q.hidden)
    .map((q) => ({ ...q, projects: q.projects.filter((id) => PROJECTS[id]) }))
    .filter((q) => q.projects.length);
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- Steps: the bio, then one step per project ---------- */
  const STEPS = [{ bio: true }];
  QUESTIONS.forEach((q, qi) => q.projects.forEach((id, pi) => STEPS.push({ qi, pi })));
  const firstStepOf = (qi) => STEPS.findIndex((s) => s.qi === qi);

  // left: the questions
  const qList = document.querySelector("[data-work-questions]");
  qList.innerHTML = QUESTIONS.map((q, qi) => `
    <li class="wq${q.wip ? " is-wip" : ""}" data-qi="${qi}">
      <a href="#q/${esc(q.slug)}">
        <span class="wq-num">${pad(qi + 1)}</span>
        <span class="wq-text">${esc(q.question)}${q.wip ? ` <em class="wip-badge">In progress</em>` : ""}</span>
      </a>
    </li>`).join("");

  // right: each question's projects, as cards that open one at a time
  const right = document.querySelector("[data-work-right]");
  right.innerHTML = QUESTIONS.map((q, qi) => `
    <div class="wgroup${q.wip ? " is-wip" : ""}" data-qi="${qi}">
      <p class="wgroup-q"><span>${pad(qi + 1)}</span> ${esc(q.question)}</p>
      ${q.overview ? `<div class="wgroup-overview"><p>${esc(q.overview)}</p></div>` : ""}
      ${q.projects.map((id, pi) => {
        const p = PROJECTS[id];
        const summary = p.summary
          ? `<p>${esc(p.summary)}</p>${p.open ? `<p class="wcard-open"><span>Open question</span>${esc(p.open)}</p>` : ""}${p.link ? `<a class="wcard-link" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.linkLabel || "See it")} ↗</a>` : ""}`
          : `<p class="soon">Write-up coming soon.</p>`;
        const stage = q.wip ? `<span class="wcard-stage">Work in progress</span>` : "";
        return `
        <article class="wcard" data-step="${firstStepOf(qi) + pi}">
          <button class="wcard-head" type="button">
            <span class="wcard-count">${pad(pi + 1)} / ${pad(q.projects.length)}</span>
            <span class="wcard-title">${esc(p.title)}</span>
            ${p.when ? `<span class="wcard-when">${esc(p.when)}</span>` : ""}
          </button>
          <div class="wcard-body"><div>
            ${stage}${summary}
            ${(p.tags || []).length ? `<span class="wcard-tags">${p.tags.map(esc).join(" · ")}</span>` : ""}
          </div></div>
        </article>`;
      }).join("")}
    </div>`).join("");

  // phones and short windows: no stepping, everything stacks
  const staticQuery = matchMedia("(max-width: 760px), (max-height: 600px)");
  const isStatic = () => staticQuery.matches;

  const STEP_VH = 80; // scroll distance per step
  const layout = () => {
    root.classList.toggle("static-home", isStatic());
    scroller.style.height = isStatic() ? "" : `calc(100vh + ${(STEPS.length - 1) * STEP_VH}vh)`;
    if (lenis) lenis.resize();
  };
  layout();

  const stepY = (i) => {
    if (isStatic()) {
      if (i === 0) return 0;
      const el = i === 1 ? document.querySelector(".panel-work")
        : right.querySelector(`.wcard[data-step="${i}"]`)?.closest(".wgroup");
      return el ? el.getBoundingClientRect().top + scrollY - 80 : 0;
    }
    const seg = (scroller.offsetHeight - innerHeight) / (STEPS.length - 1);
    return scroller.offsetTop + i * seg;
  };

  const jump = (y, smooth) => {
    if (lenis) lenis.scrollTo(y, { immediate: !smooth, force: true });
    else scrollTo({ top: y, behavior: smooth ? "smooth" : "auto" });
  };

  // clicking a project card or the question goes to that step
  right.addEventListener("click", (e) => {
    const card = e.target.closest(".wcard-head");
    if (card) jump(stepY(+card.parentElement.dataset.step), true);
  });

  // if a question's cards are taller than the screen, scale the column down to fit
  const fit = () => {
    const g = right.querySelector(".wgroup.is-active");
    if (isStatic() || !g) { right.style.transform = ""; return; }
    const cs = getComputedStyle(stage);
    const avail = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const sc = Math.min(1, avail / g.offsetHeight);
    right.style.transform = sc < 1 ? `scale(${sc.toFixed(3)})` : "";
  };
  const ro = new ResizeObserver(fit);
  right.querySelectorAll(".wgroup").forEach((g) => ro.observe(g));

  let current = -1;
  const setStep = (i) => {
    if (i === current) return;
    current = i;
    const s = STEPS[i];
    const inWork = !s.bio;
    stage.classList.toggle("in-work", inWork);
    root.classList.toggle("in-work", inWork);
    qList.querySelectorAll(".wq").forEach((el) => el.classList.toggle("is-active", inWork && +el.dataset.qi === s.qi));
    right.querySelectorAll(".wgroup").forEach((el) => el.classList.toggle("is-active", inWork && +el.dataset.qi === s.qi));
    fit();
    right.querySelectorAll(".wcard").forEach((el) => el.classList.toggle("is-open", +el.dataset.step === i));
    markNav();
  };

  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const markNav = () => {
    const v = body.dataset.view;
    const cur = v === "home" ? (stage.classList.contains("in-work") ? "projects" : "home") : v;
    navLinks.forEach((a) => a.classList.toggle("is-current", a.dataset.nav === cur));
  };

  const onScroll = () => {
    if (body.dataset.view !== "home") return;
    if (isStatic()) { stage.classList.add("in-work"); markNav(); return; }
    const seg = (scroller.offsetHeight - innerHeight) / (STEPS.length - 1);
    const i = Math.round((scrollY - scroller.offsetTop) / seg);
    setStep(Math.min(STEPS.length - 1, Math.max(0, i)));
  };

  const route = () => {
    const hash = decodeURIComponent(location.hash.slice(1));
    const prev = body.dataset.view;
    if (SECTIONS.includes(hash)) {
      body.dataset.view = hash;
      root.classList.remove("in-work");
      jump(0, false);
      markNav();
      return;
    }
    let step = 0;
    if (hash === "projects") step = 1;
    else if (hash.startsWith("q/")) {
      const qi = QUESTIONS.findIndex((x) => x.slug === hash.slice(2));
      if (qi < 0) { location.replace("#projects"); return; }
      step = firstStepOf(qi);
    }
    body.dataset.view = "home";
    layout();
    // glide when already on the home screen, jump when arriving from another page
    requestAnimationFrame(() => {
      jump(stepY(step), prev === "home");
      if (prev !== "home") { current = -1; setStep(isStatic() ? 0 : step); onScroll(); }
    });
  };

  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { layout(); onScroll(); fit(); });
  staticQuery.addEventListener("change", () => { layout(); current = -1; onScroll(); });
  addEventListener("hashchange", route);
  // clicking the link for where you already are still moves you there
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (href === location.hash || (href === "#top" && !location.hash)) { e.preventDefault(); route(); }
  });
  history.scrollRestoration = "manual";
  route();

  /* ---------- Section headings: split into letters with a scattered start ---------- */
  // same rhythm as the name: some letters low, some high
  const pattern = [0, 0.1, 0.42, 0.36, -0.14, 0.46, -0.11, 0.3, 0, -0.18, 0.4, 0.12];
  document.querySelectorAll(".scatter").forEach((h) => {
    const text = h.textContent;
    h.setAttribute("aria-label", text);
    h.textContent = "";
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.setAttribute("aria-hidden", "true");
      if (ch === " ") { s.className = "sp"; }
      else {
        s.className = "ch";
        s.textContent = ch;
        s.style.setProperty("--i", i);
        s.style.setProperty("--sy", `${pattern[i % pattern.length] * 1.4}em`);
      }
      h.appendChild(s);
    });
  });

  // stagger the content inside each section
  document.querySelectorAll(".section").forEach((sec) => {
    sec.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--i", i));
  });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.2, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".scatter, .reveal").forEach((el) => io.observe(el));

  /* ---------- Custom cursor ---------- */
  if (!finePointer) return;
  document.documentElement.classList.add("has-cursor");

  const cursor = document.querySelector(".cursor");
  const dot = cursor.querySelector(".cursor-dot");
  const ring = cursor.querySelector(".cursor-ring");
  const label = cursor.querySelector(".cursor-label");

  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const ringPos = { ...mouse };
  let seen = false;

  addEventListener("mousemove", (e) => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (!seen) { ringPos.x = mouse.x; ringPos.y = mouse.y; seen = true; }
    cursor.classList.remove("is-hidden");
  });
  document.addEventListener("mouseleave", () => cursor.classList.add("is-hidden"));
  addEventListener("mousedown", (e) => {
    cursor.classList.add("is-down");
    if (reduceMotion) return;
    // red ripple spreading out from the click
    const r = document.createElement("span");
    r.className = "cursor-ripple";
    r.style.left = `${e.clientX}px`;
    r.style.top = `${e.clientY}px`;
    cursor.appendChild(r);
    r.addEventListener("animationend", () => r.remove());
  });
  addEventListener("mouseup", () => cursor.classList.remove("is-down"));

  // cursor state from what's under it
  const STATES = ["is-link", "is-label", "is-text"];
  const setState = (s) => STATES.forEach((c) => cursor.classList.toggle(c, c === s));
  document.addEventListener("mouseover", (e) => {
    const labelled = e.target.closest("[data-cursor]");
    const link = e.target.closest("a, button, summary");
    const text = e.target.closest("p, figcaption, .shelf li");
    if (labelled && !link) {
      label.textContent = labelled.dataset.cursor;
      setState("is-label");
    } else if (link) setState("is-link");
    else if (text) setState("is-text");
    else setState(null);
  });

  // the ring stretches in the direction of travel, like a drop
  let stretch = 0, angle = 0;
  const tick = () => {
    const vx = mouse.x - ringPos.x, vy = mouse.y - ringPos.y;
    ringPos.x += vx * 0.18;
    ringPos.y += vy * 0.18;

    const speed = Math.hypot(vx, vy);
    const targetStretch = reduceMotion ? 0 : Math.min(speed / 140, 0.55);
    stretch += (targetStretch - stretch) * 0.2;
    if (speed > 1) angle = Math.atan2(vy, vx) * 180 / Math.PI;

    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
    const free = !cursor.classList.contains("is-label") && !cursor.classList.contains("is-text");
    ring.style.transform = free
      ? `translate(${ringPos.x}px, ${ringPos.y}px) rotate(${angle}deg) scale(${1 + stretch}, ${1 - stretch * 0.5})`
      : `translate(${ringPos.x}px, ${ringPos.y}px)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
