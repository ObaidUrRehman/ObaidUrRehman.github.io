/* frameworks.html: the wall, the full-screen viewer and the matching round. */
(function () {
  const $ = s => document.querySelector(s);
  const ALL = FRAMEWORKS.flatMap((g, gi) => g.items.map(f => ({ ...f, gi })));
  const lessonHref = id => NAV.find(n => n.id === id).href;
  const lessonName = id => NAV.find(n => n.id === id).title;
  const knows = id => !!store.get("fw:" + id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- a small picture of each framework's shape ----------
  function glyph(shape, n) {
    const W = 72, H = 48, out = [], add = s => out.push(s.replace(/^<(\w+)/, `<$1 style="--i:${out.length}"`));
    const box = (x, y, w, h, c = "") => add(`<rect class="g ${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2.5"/>`);
    const dot = (x, y, r, c = "") => add(`<circle class="g ${c}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}"/>`);
    const line = d => add(`<path class="l" d="${d}"/>`);
    if (shape === "ring") {
      const k = Math.min(n, 8); add(`<circle class="l" cx="36" cy="24" r="17"/>`);
      for (let i = 0; i < k; i++) { const a = i / k * 2 * Math.PI - Math.PI / 2; dot(36 + 17 * Math.cos(a), 24 + 17 * Math.sin(a), 4.2, i ? "" : "a"); }
    } else if (shape === "flow") {
      const k = Math.min(n, 5), w = (W - 4 - (k - 1) * 5) / k; line("M4 24 H68");
      for (let i = 0; i < k; i++) box(2 + i * (w + 5), 15, w, 18, i === k - 1 ? "a" : "");
    } else if (shape === "stairs") {
      const k = Math.min(n, 5), w = (W - 8 - (k - 1) * 3) / k;
      for (let i = 0; i < k; i++) { const h = 12 + 30 * i / (k - 1); box(4 + i * (w + 3), 45 - h, w, h, i === k - 1 ? "a" : ""); }
    } else if (shape === "mx") { box(14, 3, 20, 19); box(38, 3, 20, 19, "a"); box(14, 26, 20, 19); box(38, 26, 20, 19); }
    else if (shape === "pyr") { [14, 28, 42, 56].forEach((w, i) => box(36 - w / 2, 3 + i * 11, w, 8.5, i ? "" : "a")); }
    else if (shape === "org") {
      const k = Math.min(Math.max(n - 1, 3), 5), w = (W - 6 - (k - 1) * 4) / k; line(`M36 16 V24 M${3 + w / 2} 24 H${69 - w / 2}`); box(24, 3, 24, 13, "a");
      for (let i = 0; i < k; i++) box(3 + i * (w + 4), 30, w, 14);
    } else if (shape === "scale") {
      const k = Math.min(n, 5), w = (W - 6 - (k - 1) * 4) / k;
      for (let i = 0; i < k; i++) { box(3 + i * (w + 4), 9, w, 6, i === k - 1 ? "a" : ""); line(`M${(3 + i * (w + 4)).toFixed(1)} 23 h${(w * .9).toFixed(1)} M${(3 + i * (w + 4)).toFixed(1)} 30 h${(w * .6).toFixed(1)}`); }
    } else if (shape === "vs") { box(4, 8, 28, 32); box(40, 8, 28, 32, "a"); }
    else if (shape === "bars") { [60, 42, 26].forEach((w, i) => box(6, 6 + i * 14, w, 9, i === 2 ? "a" : "")); }
    else if (shape === "orbs") { dot(36, 24, 22); dot(36, 29, 15); dot(36, 34, 8, "a"); }
    else if (shape === "curve") { line("M6 4 V43 H68"); line("M8 40 C30 40 32 10 66 8"); dot(26, 34.5, 3.6); dot(37, 23, 3.6); dot(52, 11.5, 4.4, "a"); }
    else if (shape === "dec") { line("M18 12 V38 M18 12 H56 M18 25 H56"); box(6, 5, 24, 12); box(46, 5, 22, 12); box(6, 19, 24, 12); box(46, 19, 22, 12); box(6, 34, 24, 12, "a"); }
    return `<svg class="fw-glyph" viewBox="0 0 72 48" aria-hidden="true">${out.join("")}</svg>`;
  }

  // ---------- the wall ----------
  function wall() {
    $("#fw-wall").innerHTML = FRAMEWORKS.map(g => `<section class="fw-group"><h2>${g.title}</h2><div class="fw-grid">${g.items.map(f =>
      `<a class="fw-tile" href="#${f.id}" data-id="${f.id}">${glyph(f.shape, f.n)}<span><b>${f.name}</b><small>${f.parts}</small></span></a>`).join("")}</div></section>`).join("");
    if (!calm.matches && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
      document.querySelectorAll(".fw-group").forEach(g => { g.classList.add("wait"); io.observe(g); });
    }
    progress();
  }
  function progress() {
    const k = ALL.filter(f => knows(f.id)).length;
    document.querySelectorAll(".fw-tile").forEach(t => {
      t.classList.toggle("known", knows(t.dataset.id));
      t.title = knows(t.dataset.id) ? "You can recall this one" : "";
    });
    $("#fw-count").textContent = `${k} of ${ALL.length} you can recall`;
    $("#fw-meter").style.width = k / ALL.length * 100 + "%";
    $("#fw-start").textContent = k === 0 ? "Start the walkthrough" : k === ALL.length ? "Walk through again" : "Continue the walkthrough";
  }

  // ---------- full-screen viewer ----------
  const dlg = $("#fw-view"), stage = $("#fw-stage");
  let at = -1;
  function show(i, dir = 0) {
    at = (i + ALL.length) % ALL.length;
    const f = ALL[at];
    stage.innerHTML = `<div class="fw-slide">
      <div class="fw-text">
        <p class="fw-q">${FRAMEWORKS[f.gi].title}</p>
        <h2 id="fw-name" tabindex="-1">${f.name}</h2>
        <dl><dt>Use it when</dt><dd>${f.use}</dd><dt>Remember it as</dt><dd class="fw-rem">${f.remember}</dd><dt>Watch out</dt><dd>${f.trap}</dd></dl>
        <p class="small"><a href="${lessonHref(f.lesson)}">Lesson ${f.lesson}: ${lessonName(f.lesson)}</a></p>
      </div>
      <div class="fw-fig">${f.fig}</div></div>`;
    $("#fw-pos").textContent = `${at + 1} of ${ALL.length}`;
    $("#fw-track").style.width = (at + 1) / ALL.length * 100 + "%";
    known();
    if (!dlg.open) { dlg.showModal(); document.documentElement.classList.add("fw-open"); }
    stage.scrollTop = 0;
    $("#fw-name").focus({ preventScroll: true });
    if (!calm.matches) {
      const x = dir * 60;
      stage.querySelectorAll(".fw-text > *").forEach((el, k) => el.animate([{ opacity: 0, transform: `translate(${x}px, ${dir ? 0 : 16}px)` }, {}], { duration: 420, delay: k * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
      stage.querySelector(".fw-fig").animate([{ opacity: 0, transform: dir ? `translateX(${x * 1.6}px)` : "scale(.96)" }, {}], { duration: 460, easing: "cubic-bezier(.2,.8,.2,1)" });
    }
    window.animateDiagram(stage.querySelector("figure.dg"));
    history.replaceState(null, "", "#" + f.id);
  }
  function known() {
    const on = knows(ALL[at].id), b = $("#fw-known");
    b.setAttribute("aria-pressed", on); b.textContent = on ? "You can recall this" : "I can recall this";
    b.classList.toggle("ghost", !on);
  }
  function closed() {
    if (dlg.open) return;   // reopened before the close event arrived
    document.documentElement.classList.remove("fw-open");
    history.replaceState(null, "", location.pathname + location.search);
    const id = ALL[at]?.id; stage.innerHTML = ""; progress();
    document.querySelector(`.fw-tile[data-id="${id}"]`)?.focus();
  }
  dlg.addEventListener("close", closed);
  $("#fw-close").onclick = () => dlg.close();
  $("#fw-prev").onclick = () => show(at - 1, -1);
  $("#fw-next").onclick = () => show(at + 1, 1);
  $("#fw-known").onclick = () => { const id = ALL[at].id; knows(id) ? store.del("fw:" + id) : store.set("fw:" + id, true); known(); };
  dlg.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowRight") show(at + 1, 1);
    else if (e.key === "ArrowLeft") show(at - 1, -1);
    else if (e.key === " " && !e.target.closest("button, a")) {
      const b = stage.querySelector(".dg-tools .on") || [...stage.querySelectorAll(".dg-tools button")].find(x => x.textContent === "Step through");
      if (b) { b.click(); $("#fw-name").focus({ preventScroll: true }); }
    } else return;
    e.preventDefault();
  });
  const open = id => { const i = ALL.findIndex(f => f.id === id); if (i >= 0 && !(dlg.open && i === at)) show(i); };
  $("#fw-wall").addEventListener("click", e => { const t = e.target.closest(".fw-tile"); if (t && !e.metaKey && !e.ctrlKey) { e.preventDefault(); open(t.dataset.id); } });
  $("#fw-start").onclick = () => show(Math.max(0, ALL.findIndex(f => !knows(f.id))));
  addEventListener("hashchange", () => open(location.hash.slice(1)));

  // ---------- matching round ----------
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ROUNDS = 10;
  let deck = [], q = 0, right = 0, missed = [];
  function begin() { deck = shuffle(ALL).slice(0, ROUNDS); q = right = 0; missed = []; ask(); }
  function ask() {
    const box = $("#fw-quiz");
    if (q >= deck.length) {
      box.innerHTML = `<h3>${right} of ${ROUNDS} matched</h3><p>${missed.length ? "Look at these again:" : "You matched every one."}</p>
        ${missed.length ? `<ul>${missed.map(f => `<li><a href="#${f.id}">${f.name}</a></li>`).join("")}</ul>` : ""}<button class="btn" id="fw-again">Play another round</button>`;
      $("#fw-again").onclick = begin; return;
    }
    const f = deck[q], opts = shuffle([f, ...shuffle(ALL.filter(x => x.gi === f.gi && x !== f)).slice(0, 1), ...shuffle(ALL.filter(x => x.gi !== f.gi)).slice(0, 2)]);
    box.innerHTML = `<div class="fw-dots" aria-hidden="true">${deck.map((d, i) => `<i class="${i < q ? (missed.includes(d) ? "no" : "yes") : i === q ? "now" : ""}"></i>`).join("")}</div>
      <p class="small muted">Situation ${q + 1} of ${ROUNDS}</p><p class="fw-case" tabindex="-1">${f.use}</p>
      <div class="fw-opts">${opts.map(o => `<button data-id="${o.id}">${glyph(o.shape, o.n)}<span>${o.name}</span></button>`).join("")}</div><div class="fw-fb" aria-live="polite"></div>`;
    box.querySelectorAll(".fw-opts button").forEach(b => b.onclick = () => {
      const ok = b.dataset.id === f.id; ok ? right++ : missed.push(f);
      box.querySelectorAll(".fw-opts button").forEach(x => { x.disabled = true; if (x.dataset.id === f.id) x.classList.add("yes"); else if (x === b) x.classList.add("no"); });
      box.querySelector(".fw-fb").innerHTML = `<p><b>${ok ? "Yes." : `It’s “${f.name}”.`}</b> ${f.remember}</p><button class="btn">${q + 1 < ROUNDS ? "Next" : "See your result"}</button>`;
      const n = box.querySelector(".fw-fb .btn"); n.onclick = () => { q++; ask(); box.querySelector(".fw-case")?.focus({ preventScroll: true }); }; n.focus({ preventScroll: true });
    });
    if (!calm.matches) box.querySelectorAll(".fw-case, .fw-opts button").forEach((el, i) => el.animate([{ opacity: 0, transform: "translateY(12px)" }, {}], { duration: 380, delay: i * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }));
  }
  $("#fw-play").onclick = begin;

  wall();
  if (location.hash) open(location.hash.slice(1));
})();
