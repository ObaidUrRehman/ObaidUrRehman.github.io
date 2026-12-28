/* AIB-C01 study site: navigation, progress tracking, quizzes, notes.
   All progress is kept in this browser's localStorage under "aib:" keys. */

// ---- Site map: add a lesson by giving it an href ----
const NAV = [
  { group: "Start" },
  { id: "home", title: "Overview and plan", href: "index.html" },
  { id: "guide", title: "Exam guide checklist", href: "exam-guide.html" },
  { id: "frameworks", title: "Frameworks", href: "frameworks.html" },
  { id: "flashcards", title: "Flashcards", href: "flashcards.html" },
  { id: "quizzes", title: "Lesson quizzes", href: "quizzes.html" },
  { id: "exam", title: "Practice exam", href: "exam.html" },
  { group: "Quick review" },
  { id: "r1", title: "Domain 1 in 10 minutes", href: "review/domain-1.html" },
  { id: "r2", title: "Domain 2 in 10 minutes", href: "review/domain-2.html" },
  { id: "r3", title: "Domain 3 in 10 minutes", href: "review/domain-3.html" },
  { id: "r4", title: "Domain 4 in 10 minutes", href: "review/domain-4.html" },
  { id: "cheat", title: "Cheat sheet", href: "cheat-sheet.html" },
  { group: "Domain 1: Fundamentals" },
  { id: "1.1", title: "Core AI concepts", href: "lessons/1.1-core-ai-concepts.html" },
  { id: "1.2", title: "Choosing AI solution types", href: "lessons/1.2-choosing-ai-solutions.html" },
  { id: "1.3", title: "GenAI concepts", href: "lessons/1.3-genai-concepts.html" },
  { group: "Domain 2: Strategy and value" },
  { id: "2.1", title: "AI strategy", href: "lessons/2.1-ai-strategy.html" },
  { id: "2.2", title: "Measuring value", href: "lessons/2.2-measuring-value.html" },
  { id: "2.3", title: "Competitive advantage", href: "lessons/2.3-competitive-advantage.html" },
  { group: "Domain 3: Governance" },
  { id: "3.1", title: "Responsible AI decisions", href: "lessons/3.1-responsible-ai.html" },
  { id: "3.2", title: "Governance and compliance", href: "lessons/3.2-governance-compliance.html" },
  { id: "3.3", title: "Enterprise AI risks", href: "lessons/3.3-enterprise-risks.html" },
  { group: "Domain 4: Transformation" },
  { id: "4.1", title: "Readiness and maturity", href: "lessons/4.1-readiness-maturity.html" },
  { id: "4.2", title: "Data and infrastructure", href: "lessons/4.2-data-infrastructure.html" },
  { id: "4.3", title: "Change and workforce", href: "lessons/4.3-change-workforce.html" },
  { id: "4.4", title: "Scaling pilots", href: "lessons/4.4-scaling-pilots.html" },
  { group: "Your work" },
  { id: "notes", title: "My notes", href: "notes.html" },
  { id: "practice", title: "Practice log", href: "practice.html" },
  { id: "resources", title: "Resources", href: "resources.html" },
  { id: "install", title: "Install the app", href: "index.html#install" },
];
// Checklist items per domain (exam-guide.html), used for progress bars.
const DOMAIN_TOTALS = { 1: 13, 2: 14, 3: 12, 4: 19 };

const store = {
  get(k, d = null) { try { const v = localStorage.getItem("aib:" + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("aib:" + k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem("aib:" + k); } catch {} },
};

const root = document.body.dataset.root || "";
const page = document.body.dataset.page || "";

// ---------- sidebar ----------
const NAV_ICONS = { home: "home", guide: "checklist", frameworks: "layers", flashcards: "cards", quizzes: "quiz", exam: "exam", r1: "brain", r2: "growth", r3: "balance", r4: "loop", cheat: "bolt",
  "1.1": "bulb", "1.2": "branch", "1.3": "spark", "2.1": "target", "2.2": "gauge", "2.3": "trophy", "3.1": "hand", "3.2": "gavel", "3.3": "shield", "4.1": "stairs", "4.2": "data", "4.3": "people", "4.4": "rocket",
  notes: "pencil", practice: "log", resources: "book", install: "rocket" };
const INSTALLED = !!navigator.standalone || matchMedia("(display-mode: standalone)").matches;
const SIDE_ICON = {
  rail: `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.500" y="3.500" width="15" height="13" rx="2.500"/><path d="M7.500 3.500v13M14 7.500 11.500 10l2.500 2.500"/></svg>`,
  full: `<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.500" y="3.500" width="15" height="13" rx="2.500"/><path d="M7.500 3.500v13M11.500 7.500 14 10l-2.500 2.500"/></svg>`,
  hide: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>`,
  show: `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.500 6h13M3.500 10h13M3.500 14h13"/></svg>`
};
// sidebar width on wide screens: "full", "rail" (icons only) or "hidden". Phones always use the Menu button instead.
function setSide(state, focus) {
  const was = document.documentElement.dataset.side;
  if (state === "hidden" && was && was !== "hidden") store.set("side:last", was);   // no "was" while the page is loading
  document.documentElement.dataset.side = state;
  store.set("side", state);
  const aside = document.querySelector(".sidebar"), next = state === "rail" ? "full" : "rail", b = aside.querySelector(".side-btns button");
  b.dataset.side = next; b.innerHTML = SIDE_ICON[next]; b.setAttribute("aria-label", next === "rail" ? "Show icons only" : "Show full sidebar");
  document.querySelector(".side-show").setAttribute("aria-expanded", state !== "hidden");
  sideTip();
  if (focus) (state === "hidden" ? document.querySelector(".side-show") : b).focus({ preventScroll: true });
}
// names for the icons: the sidebar scrolls, so the label has to live outside it
function sideTip(el) {
  const tip = document.querySelector(".side-tip");
  const rail = document.documentElement.dataset.side === "rail" && matchMedia("(min-width: 921px)").matches;
  const text = el && (el.matches("button") ? el.getAttribute("aria-label") : rail ? [el.querySelector(".num")?.textContent, el.querySelector(".lbl")?.textContent].filter(Boolean).join(" ") : "");
  tip.hidden = !text;
  if (!text) return;
  tip.textContent = text;
  const r = el.getBoundingClientRect(), below = el.matches("button") && !rail;
  tip.style.left = (below ? Math.max(8, r.right - tip.offsetWidth) : r.right + 10) + "px";
  tip.style.top = (below ? r.bottom + 6 : r.top + r.height / 2 - tip.offsetHeight / 2) + "px";
}
function buildNav() {
  const aside = document.createElement("aside");
  aside.className = "sidebar";
  aside.id = "sidebar";
  let html = `<div class="side-top"><a class="brand" href="${root}index.html"><b>AI Business Strategist</b><span>AIB-C01 exam prep</span></a>
      <div class="side-btns"><button data-side="rail"></button><button data-side="hidden" aria-label="Hide sidebar">${SIDE_ICON.hide}</button></div></div><nav class="nav">`;
  for (const item of NAV) {
    if (item.id === "install" && INSTALLED) continue;
    if (item.group) { html += `<div class="nav-group"><span>${item.group}</span></div>`; continue; }
    const isLesson = /^\d\.\d$/.test(item.id);
    const num = isLesson ? `<span class="num">${item.id}</span>` : "";
    const score = isLesson ? store.get("score:" + item.id) : null;
    const tick = score ? `<span class="tick" title="Quiz done: ${score}" aria-label="Quiz done: ${score}"></span>` : "";
    if (!item.href) { html += `<a class="disabled" title="Coming soon">${icon(NAV_ICONS[item.id], "ic-s quiet")}${num}<span class="lbl">${item.title}</span></a>`; continue; }
    const active = item.id === page ? " active" : "";
    html += `<a class="${active.trim()}" href="${root}${item.href}">${icon(NAV_ICONS[item.id], "ic-s quiet")}${num}<span class="lbl">${item.title}</span>${tick}</a>`;
  }
  aside.innerHTML = html + "</nav>";
  document.body.prepend(aside);
  playIcon(aside.querySelector(".active .ic"));

  document.body.insertAdjacentHTML("afterbegin", `<button class="side-show" aria-label="Show sidebar" title="Show sidebar" aria-controls="sidebar">${SIDE_ICON.show}</button>`);
  document.body.insertAdjacentHTML("beforeend", `<div class="side-tip" aria-hidden="true" hidden></div>`);
  setSide(["rail", "hidden"].includes(store.get("side")) ? store.get("side") : "full");
  aside.querySelectorAll("[data-side]").forEach(b => b.onclick = () => setSide(b.dataset.side, true));
  document.querySelector(".side-show").onclick = () => setSide(store.get("side:last", "full"), true);
  const hint = e => sideTip(e.target.closest?.(".nav a, .side-btns button"));
  aside.addEventListener("mouseover", hint); aside.addEventListener("focusin", e => { if (e.target.matches(":focus-visible")) hint(e); });
  ["mouseleave", "focusout", "scroll"].forEach(n => aside.addEventListener(n, () => sideTip()));
  // [ hides the sidebar and brings it back
  document.addEventListener("keydown", e => {
    if (e.key !== "[" || e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input, textarea, select") || document.body.classList.contains("vue-open") || document.querySelector("dialog[open]")) return;
    setSide(document.documentElement.dataset.side === "hidden" ? store.get("side:last", "full") : "hidden");
  });

  const btn = document.createElement("button");
  btn.className = "menu-btn"; btn.textContent = "☰ Menu";
  btn.onclick = () => document.body.classList.toggle("nav-open");
  document.body.prepend(btn);
  aside.addEventListener("click", e => { if (e.target.closest("a")) document.body.classList.remove("nav-open"); });
}

// ---------- exam-guide checklist ----------
function initChecklist() {
  const boxes = document.querySelectorAll(".check input[data-id]");
  if (!boxes.length) return;
  const update = () => {
    document.querySelectorAll(".task").forEach(t => {
      const all = t.querySelectorAll("input[data-id]"), done = t.querySelectorAll("input[data-id]:checked");
      const c = t.querySelector(".count"); if (c) c.textContent = `${done.length} / ${all.length}`;
    });
    document.querySelectorAll("[data-domain-progress]").forEach(el => renderDomainBar(el));
  };
  boxes.forEach(b => {
    const key = "check:" + b.dataset.id;
    b.checked = !!store.get(key);
    b.closest(".check").classList.toggle("done", b.checked);
    b.addEventListener("change", () => {
      b.checked ? store.set(key, true) : store.del(key);
      b.closest(".check").classList.toggle("done", b.checked);
      update();
    });
  });
  update();
}

function domainDone(d) {
  let n = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(`aib:check:${d}.`) && /^\d\.\d\.\d+$/.test(k.slice(10))) n++;
  }
  return n;
}
function renderDomainBar(el) {
  const d = el.dataset.domainProgress, total = DOMAIN_TOTALS[d], done = domainDone(d);
  const pct = Math.round((done / total) * 100);
  el.innerHTML = `<div class="bar"><span style="width:${pct}%"></span></div><div class="bar-label">${done} of ${total} skills ticked</div>`;
}

// ---------- lesson scores on overview ----------
function initScores() {
  document.querySelectorAll("[data-score-for]").forEach(el => {
    const s = store.get("score:" + el.dataset.scoreFor);
    if (s) { el.innerHTML = `<b>${s}</b>`; }
    const ls = store.get("ls:" + el.dataset.scoreFor), n = ls ? Object.keys(ls.read || {}).length : 0, cell = el.closest("tr")?.cells[1];
    if (n && cell && el.matches("a")) cell.insertAdjacentHTML("beforeend", `<small class="ls-read">${n >= ls.n ? "All sections read" : `${n} of ${ls.n} sections read`}</small>`);
  });
  document.querySelectorAll("[data-domain-progress]").forEach(renderDomainBar);
  // "Continue" points at the first written lesson whose quiz isn't finished.
  const cont = document.querySelector("[data-continue]");
  if (cont) {
    const next = NAV.find(n => /^\d\.\d$/.test(n.id) && n.href && !store.get("score:" + n.id));
    if (next) { cont.href = root + next.href; cont.textContent = `Continue lesson ${next.id}`; }
    else { cont.href = root + "flashcards.html"; cont.textContent = "Review with flashcards"; }
  }
}

// ---------- quizzes ----------
function initQuiz() {
  const quiz = document.querySelector("[data-quiz]");
  if (!quiz) return;
  const qid = quiz.dataset.quiz;
  const qs = [...quiz.querySelectorAll(".q")];
  const state = store.get("quiz:" + qid, {});
  const scoreEl = document.querySelector("[data-quiz-score]");

  const refresh = () => {
    const answered = Object.keys(state).length, right = Object.values(state).filter(v => v.ok).length;
    if (scoreEl) scoreEl.textContent = `${right} / ${qs.length} correct · ${answered} of ${qs.length} answered`;
    if (answered === qs.length) store.set("score:" + qid, `${right}/${qs.length}`);
  };

  qs.forEach((q, i) => {
    const key = String(i + 1);
    const answer = q.dataset.answer.split(",").sort();
    const multi = answer.length > 1;
    const opts = [...q.querySelectorAll(".opt")];
    const checkBtn = q.querySelector("[data-check]");
    const picked = new Set();

    const reveal = (chosen) => {
      const ok = chosen.slice().sort().join() === answer.join();
      opts.forEach(o => {
        o.disabled = true;
        const L = o.dataset.letter;
        o.classList.remove("picked");
        if (answer.includes(L)) o.classList.add("correct");
        else if (chosen.includes(L)) o.classList.add("wrong");
      });
      q.classList.add("answered");
      const v = q.querySelector(".verdict");
      v.textContent = ok ? "Correct." : `Not quite. Answer: ${answer.join(", ")}.`;
      v.className = "verdict " + (ok ? "good" : "bad");
      v.insertAdjacentHTML("afterbegin", icon(ok ? "tick" : "cross", "ic-v")); playIcon(v.querySelector(".ic"));
      if (checkBtn) checkBtn.disabled = true;
      state[key] = { ok, chosen }; store.set("quiz:" + qid, state); refresh();
    };

    opts.forEach(o => o.addEventListener("click", () => {
      const L = o.dataset.letter;
      if (!multi) return reveal([L]);
      picked.has(L) ? picked.delete(L) : picked.add(L);
      o.classList.toggle("picked", picked.has(L));
      checkBtn.disabled = picked.size !== answer.length;
    }));
    if (checkBtn) checkBtn.addEventListener("click", () => reveal([...picked]));
    if (state[key]) reveal(state[key].chosen);
  });

  const reset = document.querySelector("[data-quiz-reset]");
  if (reset) reset.onclick = () => { store.del("quiz:" + qid); store.del("score:" + qid); location.reload(); };
  refresh();
}

// ---------- notes (auto-saved textareas) ----------
function initNotes() {
  document.querySelectorAll("textarea[data-note]").forEach(t => {
    const key = "note:" + t.dataset.note;
    t.value = store.get(key, "");
    const flag = t.parentElement.querySelector(".saved");
    let timer;
    t.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { store.set(key, t.value); if (flag) { flag.classList.add("show"); setTimeout(() => flag.classList.remove("show"), 1200); } }, 400);
    });
  });
}

// ---------- practice log ----------
function initPracticeLog() {
  const form = document.querySelector("#log-form");
  if (!form) return;
  const tbody = document.querySelector("#log-rows");
  const render = () => {
    const rows = store.get("practice", []);
    tbody.innerHTML = rows.length ? rows.map((r, i) => `<tr><td>${esc(r.date)}</td><td>${esc(r.set)}</td><td><b>${esc(r.score)}</b></td><td>${esc(r.weak)}</td>
      <td><button class="btn ghost small" data-del="${i}" aria-label="Delete entry">Delete</button></td></tr>`).join("")
      : `<tr><td colspan="5" class="muted">No attempts logged yet.</td></tr>`;
    tbody.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
      const rows = store.get("practice", []); rows.splice(+b.dataset.del, 1); store.set("practice", rows); render();
    });
  };
  form.date.value = new Date().toISOString().slice(0, 10);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const rows = store.get("practice", []);
    rows.unshift({ date: form.date.value, set: form.set.value, score: form.score.value, weak: form.weak.value });
    store.set("practice", rows); form.reset(); form.date.value = new Date().toISOString().slice(0, 10); render();
  });
  render();
}
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- export / import progress ----------
function initBackup() {
  const ex = document.querySelector("[data-export]"), im = document.querySelector("[data-import]");
  if (ex) ex.onclick = () => {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith("aib:")) data[k] = localStorage.getItem(k); }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    a.download = "aib-c01-progress.json"; a.click();
  };
  if (im) im.onchange = async () => {
    const f = im.files[0]; if (!f) return;
    const data = JSON.parse(await f.text());
    Object.entries(data).forEach(([k, v]) => k.startsWith("aib:") && localStorage.setItem(k, v));
    location.reload();
  };
}

// ---------- installable app ----------
function initApp() {
  if ("serviceWorker" in navigator && window === top) addEventListener("load", () => navigator.serviceWorker.register(root + "sw.js").catch(() => {}));
  const box = document.querySelector("#install"), how = document.querySelector("#install-how");
  if (!box || INSTALLED) return;
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const steps = ios ? ["Open this page in Safari and tap the Share button.", "Choose “Add to Home Screen”.", "Tap Add."]
    : /Android/.test(ua) ? ["Open this page in Chrome and tap the ⋮ menu.", "Choose “Add to home screen” or “Install app”.", "Confirm."]
    : ["In Chrome or Edge, click the install icon in the address bar.", "In Safari on a Mac, choose File, then “Add to Dock”."];
  how.innerHTML = `<${/Android/.test(ua) || ios ? "ol" : "ul"}>${steps.map(s => `<li>${s}</li>`).join("")}</${/Android/.test(ua) || ios ? "ol" : "ul"}>`;
  box.hidden = false;
  if (location.hash === "#install") addEventListener("load", () => box.scrollIntoView({ behavior: "instant" }));
  // Chrome and Edge offer a real install button
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    how.innerHTML = `<button class="btn" type="button">Install app</button>`;
    how.firstChild.onclick = async () => { e.prompt(); if ((await e.userChoice).outcome === "accepted") box.hidden = true; };
  });
  addEventListener("appinstalled", () => box.hidden = true);
}

initApp();
buildNav();
initChecklist();
initScores();
initQuiz();
initNotes();
initPracticeLog();
initBackup();
decorate();
