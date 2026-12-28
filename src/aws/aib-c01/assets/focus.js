/* Full-screen study view, shared by flashcards, cheat sheet, quick reviews and lessons.
   It hides everything except what you're studying and shows one progress bar on top.
   If the browser refuses real full screen (some phones do), the view still fills the window.
   Lessons: one section at a time. Storage: aib:ls:<lesson> { pos, n, read: { sectionId: 1 } } */

const Focus = (() => {
  const page = document.documentElement, doc = document;
  const inFull = () => !!(doc.fullscreenElement || doc.webkitFullscreenElement);
  const canFull = !!(doc.fullscreenEnabled || doc.webkitFullscreenEnabled);
  const FULL = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6V2.500H6M10 2.500h3.500V6M13.500 10v3.500H10M6 13.500H2.500V10"/></svg>`;
  const SHUT = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.500 3.500 9 9M12.500 3.500l-9 9"/></svg>`;
  let hooks = {}, on = false, from = 0, opener = null;

  const bar = doc.createElement("div"); bar.className = "fo-bar";
  bar.innerHTML = `<div class="fo-row"><div class="fo-left"><button type="button" class="fo-btn" data-exit title="Exit (Esc)">${SHUT}<span>Exit</span></button><button type="button" class="fo-btn" data-full title="Fill the whole screen">${FULL}<span>Fill screen</span></button></div>
    <b class="fo-title"></b><span class="fo-text" aria-live="polite"></span></div><div class="fo-line"><i></i></div>`;
  doc.body.append(bar);
  const $ = q => bar.querySelector(q);

  const goFull = () => { if (!canFull || inFull()) return; try { (page.requestFullscreen || page.webkitRequestFullscreen).call(page)?.catch?.(() => {}); } catch {} };
  const paint = () => { $("[data-full]").hidden = !canFull || inFull(); };

  function enter(full = true) {
    if (on) return;
    on = true; from = scrollY; opener = doc.activeElement;
    page.dataset.focus = ""; doc.body.classList.remove("nav-open");
    if (full) goFull();
    paint(); hooks.enter?.(); scrollTo({ top: 0, behavior: "instant" });
  }
  function exit() {
    if (!on) return;
    on = false; delete page.dataset.focus;
    if (inFull()) (doc.exitFullscreen || doc.webkitExitFullscreen).call(doc)?.catch?.(() => {});
    scrollTo({ top: from, behavior: "instant" });
    hooks.exit?.(); opener?.isConnected && opener.focus({ preventScroll: true });
  }
  $("[data-exit]").onclick = exit; $("[data-full]").onclick = goFull;
  // Esc in real full screen is handled by the browser, so leaving it also leaves this view
  ["fullscreenchange", "webkitfullscreenchange"].forEach(n => doc.addEventListener(n, () => { paint(); if (on && !inFull()) exit(); }));
  doc.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input, textarea, select")) return;
    if (e.key === "Escape" && on && !inFull()) exit();
    else if (e.key.toLowerCase() === "f" && hooks.ready) on ? exit() : enter();
  });

  return {
    get on() { return on; }, enter, exit,
    setup(h) { hooks = { ready: true, ...h }; },
    button(text = "Full screen", cls = "btn ghost") {
      const b = doc.createElement("button"); b.type = "button"; b.className = cls + " fo-open"; b.title = "Study in full screen (F)";
      b.innerHTML = FULL + `<span>${text}</span>`; b.onclick = () => enter(); return b;
    },
    // pct is 0 to 100
    update({ title, text, pct }) {
      if (title !== undefined) $(".fo-title").textContent = title;
      if (text !== undefined) $(".fo-text").textContent = text;
      if (pct !== undefined) $(".fo-line i").style.width = pct + "%";
    },
  };
})();

function confetti(host) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !host.animate) return;
  for (let i = 0; i < 36; i++) {
    const p = document.createElement("i");
    p.className = "fc-bit b" + (i % 3); p.style.left = 8 + Math.random() * 84 + "%";
    host.appendChild(p);
    const x = (Math.random() - .5) * 160, up = -90 - Math.random() * 130;
    p.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${x * .6}px,${up}px) rotate(${Math.random() * 360}deg)`, opacity: 1, offset: .35, easing: "ease-in" },
      { transform: `translate(${x}px,240px) rotate(${Math.random() * 900}deg)`, opacity: 0 },
    ], { duration: 1500 + Math.random() * 700, delay: Math.random() * 180, easing: "ease-out", fill: "both" }).onfinish = () => p.remove();
  }
}

// ---------- lessons ----------
(function lesson() {
  const box = document.querySelector("main > .content"), toc = box?.querySelector(":scope > .toc");
  if (!toc || !/^\d\.\d$/.test(page)) return;
  const KEY = "ls:" + page, saved = store.get(KEY, {}), read = saved.read || {};
  const pager = box.querySelector(":scope > .pager"), heads = [...box.querySelectorAll(":scope > h2[id]")];
  const kids = [...box.children], start = kids.indexOf(heads[0]), stop = kids.indexOf(pager);
  const intro = kids.slice(0, start);
  const secs = heads.map((h, i) => {
    const a = kids.indexOf(h), z = i + 1 < heads.length ? kids.indexOf(heads[i + 1]) : stop, link = toc.querySelector(`a[href="#${h.id}"]`);
    const t = h.cloneNode(true); t.querySelectorAll(".skill, .ic").forEach(x => x.remove());
    return { id: h.id, h, nodes: kids.slice(a, z), link, title: t.textContent.trim(), short: link?.textContent.trim() || t.textContent.trim() };
  });
  const count = () => secs.filter(s => read[s.id]).length;
  const next = () => { const i = secs.findIndex(s => !read[s.id]); return i < 0 ? 0 : i; };
  let pos = Math.min(saved.pos || 0, secs.length - 1), last = pos;
  const save = () => store.set(KEY, { pos: Math.min(pos, secs.length - 1), n: secs.length, read });

  // progress on the normal page
  const panel = document.createElement("div"); panel.className = "ls-prog";
  panel.innerHTML = `<div><div class="bar"><span></span></div><div class="bar-label"></div></div>`;
  const open = Focus.button("Study full screen", "btn"); panel.append(open); toc.after(panel);
  box.querySelector(":scope > .actions-row .btn:not(.ghost)")?.classList.add("ghost");
  // "mark as read" closes every section
  secs.forEach(s => {
    const b = document.createElement("button"); b.type = "button"; b.className = "btn ghost small ls-done"; s.btn = b;
    b.onclick = () => { read[s.id] ? delete read[s.id] : read[s.id] = 1; save(); paint(); };
    s.nodes.at(-1).after(b); s.nodes.push(b);
  });

  // full-screen parts
  const segs = document.createElement("div"); segs.className = "wz-top ls-only";
  segs.innerHTML = `<div class="wz-segs">${secs.map((s, i) => `<button type="button" data-i="${i}">${icon(s.h.querySelector(".ic")?.dataset.ic || "bulb", "quiet")}<span>${esc(s.short)}</span><i><b></b></i></button>`).join("")}</div>`;
  box.prepend(segs);
  const end = document.createElement("section"); end.className = "ls-end ls-off"; pager.before(end);
  const foot = document.createElement("div"); foot.className = "wz-foot ls-only";
  foot.innerHTML = `<button class="btn ghost" type="button" data-prev>Previous</button><span class="wz-count" aria-live="polite"></span><button class="btn" type="button" data-next>Next</button>`;
  box.append(foot);
  const tabs = [...segs.querySelectorAll("button")];

  function paint() {
    const n = count(), pct = n / secs.length * 100;
    panel.querySelector(".bar span").style.width = pct + "%";
    panel.querySelector(".bar-label").textContent = n === secs.length ? `All ${n} sections read` : `${n} of ${secs.length} sections read`;
    open.querySelector("span").textContent = !n ? "Study full screen" : n < secs.length ? `Continue: ${secs[next()].short}` : "Read again full screen";
    secs.forEach((s, i) => {
      s.link?.classList.toggle("read", !!read[s.id]);
      s.btn.innerHTML = (read[s.id] ? icon("tick", "ic-b quiet") : "") + (read[s.id] ? "Read" : "Mark as read");
      s.btn.classList.toggle("has-ic", !!read[s.id]); s.btn.setAttribute("aria-pressed", !!read[s.id]);
      tabs[i].querySelector("i b").style.width = read[s.id] ? "100%" : "0";
    });
    Focus.update({ text: `${n} of ${secs.length} read`, pct });
  }
  const off = (nodes, v) => nodes.forEach(n => n.classList.toggle("ls-off", v));
  function show(n, dir = 1) {
    pos = Math.max(0, Math.min(secs.length, n));
    off(intro, pos > 0);
    secs.forEach((s, i) => off(s.nodes, i !== pos));
    const done = pos === secs.length; end.classList.toggle("ls-off", !done);
    if (done) renderEnd(); else last = pos;
    tabs.forEach((t, i) => { t.classList.toggle("now", i === pos); i === pos ? t.setAttribute("aria-current", "step") : t.removeAttribute("aria-current"); });
    tabs[pos]?.scrollIntoView({ block: "nearest", inline: "center" });
    foot.querySelector(".wz-count").textContent = done ? "Finished" : `${pos + 1} of ${secs.length}`;
    foot.querySelector("[data-prev]").style.visibility = pos ? "" : "hidden";
    foot.querySelector("[data-next]").textContent = done ? "Back to the lesson" : pos === secs.length - 1 ? "Finish" : "Next";
    save(); paint(); scrollTo({ top: 0, behavior: "instant" });
    const live = done ? [end] : [...(pos ? [] : intro), ...secs[pos].nodes];
    if (!icCalm.matches) live.forEach(el => el.animate([{ opacity: 0, transform: `translateX(${dir * 30}px)` }, { opacity: 1, transform: "none" }], { duration: 300, easing: "cubic-bezier(.2,.8,.2,1)" }));
    const h = done ? end.querySelector("h2") : secs[pos].h; h.tabIndex = -1; h.focus({ preventScroll: true });
  }
  function go(d) {
    if (pos === secs.length && d > 0) return Focus.exit();
    if (d > 0) read[secs[pos].id] = 1;   // moving on means you've read it
    show(pos + d, d);
    if (d > 0 && pos === secs.length && count() === secs.length) confetti(end);
  }
  function renderEnd() {
    const left = secs.filter(s => !read[s.id]), nl = NAV.filter(n => /^\d\.\d$/.test(n.id)), to = nl[nl.findIndex(n => n.id === page) + 1], score = store.get("score:" + page);
    end.innerHTML = `<h2>${left.length ? "You’ve reached the end" : `Lesson ${page} finished`}</h2>
      <p class="lede">${left.length ? `You skipped ${left.length === 1 ? "one section" : left.length + " sections"}:` : `You’ve read all ${secs.length} sections. ${score ? `Your last quiz score was ${score}.` : "The quiz is a good way to check what stuck."}`}</p>
      ${left.length ? `<ul class="wz-miss">${left.map(s => `<li><button type="button" class="wz-link" data-to="${secs.indexOf(s)}">${esc(s.title)}</button></li>`).join("")}</ul>` : ""}
      <div class="actions-row"><a class="btn" href="../quizzes/${page}.html">Take the ${page} quiz</a><a class="btn ghost" href="../flashcards.html?deck=l${page}">Flashcards</a>${to ? `<a class="btn ghost" data-on href="${root}${to.href}">Next lesson: ${esc(to.title)}</a>` : ""}</div>`;
    end.querySelectorAll("[data-to]").forEach(b => b.onclick = () => show(+b.dataset.to, -1));
    const on = end.querySelector("[data-on]"); if (on) on.onclick = () => { try { sessionStorage.setItem("aib:focus-next", to.id); } catch {} };
  }
  tabs.forEach((t, i) => t.onclick = () => show(i, i < pos ? -1 : 1));
  foot.querySelector("[data-prev]").onclick = () => go(-1); foot.querySelector("[data-next]").onclick = () => go(1);
  document.addEventListener("keydown", e => {
    if (!Focus.on || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input, textarea, select, .dg-tools")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); } else if (e.key === "ArrowLeft" && pos) { e.preventDefault(); go(-1); }
  });
  // links to another section of this lesson
  box.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a || !Focus.on) return;
    const t = document.getElementById(a.hash.slice(1)), i = secs.findIndex(s => s.nodes.some(n => n === t || n.contains(t)));
    if (i >= 0) { e.preventDefault(); show(i, i < pos ? -1 : 1); }
  });
  Focus.setup({
    enter: () => show(count() ? next() : 0),
    exit: () => { off(intro, false); secs.forEach(s => off(s.nodes, false)); end.classList.add("ls-off"); secs[last].h.scrollIntoView({ behavior: "instant" }); },
  });
  Focus.update({ title: `${page} ${NAV.find(n => n.id === page).title}` });
  paint();
  let carry; try { carry = sessionStorage.getItem("aib:focus-next"); sessionStorage.removeItem("aib:focus-next"); } catch {}
  if (carry === page) Focus.enter(false);   // browsers only allow real full screen after a click on this page
})();
