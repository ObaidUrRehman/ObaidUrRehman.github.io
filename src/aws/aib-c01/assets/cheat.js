/* Cheat sheet (cheat-sheet.html). The words and tables come from cheat-doc.js, the diagrams from cheat-data.js.
   The first screen lists the sections; each section is its own wizard. A topic takes two screens: the six points with a
   diagram, then the scenario (decide first) with its trap. Anything carrying data-doc is the document's own text.
   Storage: aib:cs { marks: { topic: true|false }, seen: { screen: 1 }, at: { section: n }, can: { i: true }, last, test }
   and aib:cs:view ("page" = all on one page) */
(function () {
  const box = document.querySelector("#cheat");
  const data = store.get("cs", {}), marks = data.marks || {}, can = data.can || {}, seen = data.seen || {}, at = data.at || {};
  let test = !!data.test, last = data.last || "";
  const wide = store.get("cs:view") === "page";
  const lesson = id => { const n = NAV.find(x => x.id === id); return n ? `<p class="small">Full lesson: <a href="${n.href}">Lesson ${id}</a></p>` : ""; };
  const fig = (d, cap) => `<figure class="dg">${d}<figcaption><b>${cap}</b></figcaption></figure>`;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const plain = h => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
  const [t1, t2, sub, aligned, domains, snapshot] = CHEAT_DOC.front;

  // ---------- what goes around the document's words ----------
  const META = {
    exam: { icon: "exam", short: snapshot, info: "Scoring, weightings and how to use the sheet" },
    d1: { icon: "brain", short: "Domain 1" }, d2: { icon: "growth", short: "Domain 2" }, d3: { icon: "balance", short: "Domain 3" }, d4: { icon: "rocket", short: "Domain 4" },
    last: { icon: "clock", short: "Last-minute", info: "Tables and checklists for the final day" },
  };
  // diagrams and covered columns for the screens that aren't one of the 62 topics: "section.topic.group"
  const EXTRA = {
    "exam.0.0": { icon: "exam" },
    "exam.0.1": { icon: "signal", fig: fig(DG.bars(["AI Fundamentals", 24, "24%"], ["*AI Strategy", 28, "28%"], ["AI Governance", 24, "24%"], ["Business Readiness", 24, "24%"]).replace(/--w:(\d+)%/g, (_, w) => `--w:${w * 3}%`), "Strategy carries a little more. The other three count the same.") },
    "exam.0.2": { icon: "cross" },
    "exam.1.0": { icon: "loop", fig: fig(DG.cycle("Every topic", "Concepts|recall six points", "Scenario|decide first", "Trap|know the bait", "*Self-check|30 seconds"), "The next screens follow this same loop.") },
    "exam.1.1": { icon: "target", fig: fig(DG.flow("Objective|and the key constraint", "Eliminate|too complex, or ignores a risk", "*Prefer|measured, owned, controlled"), "Three passes over every question.") },
    "exam.1.2": { icon: "clock" },
    "last.0.0": { icon: "branch", cover: 1 },
    "last.1.0": { icon: "coin", cover: 1 },
    "last.1.1": { icon: "coin", fig: fig(DG.split(["Total costs|$400,000", 80], ["*Gain|$100,000", 20]), "The whole bar is the $500,000 of benefits. 100 ÷ 400 is 25%.") },
    "last.2.0": { icon: "shield", cover: 1, fig: fig(DG.scale("Low impact|a light approval path", "Medium|review before use", "*High impact|stronger oversight"), "The control grows with the impact.") },
    "last.3.0": { icon: "signal", cover: 1, fig: fig(DG.flow("Worth doing|objective, use-case fit", "Ready|readiness, pilot proof", "Safe to run|controls, money, operations", "*Decide|continue, pause or stop"), "Eight gates in four steps. One failed gate holds the rollout.") },
    "last.4.0": { icon: "checklist" }, "last.4.1": { icon: "book" },
  };
  const TIPS = [{ icon: "search", cover: 1 }, { icon: "bulb" }, { icon: "checklist" }];

  // ---------- the document's blocks ----------
  const lead = h => { const m = h.match(/^(?:<b>[^<]*<\/b>:?|(?:\S+\s+){3}\S+)/); let n = m ? m[0].length : h.length; const open = h.slice(0, n).lastIndexOf("<b>"); if (open > h.slice(0, n).lastIndexOf("</b>")) n = h.indexOf("</b>", n) + 4; return [h.slice(0, n), h.slice(n)]; };
  const points = li => `<ul class="cs-points">${li.map(x => { const [a, b] = lead(x.t); return `<li data-doc>${a}<span class="cs-rest">${b}</span></li>`; }).join("")}</ul>`;
  const ticks = (li, key) => `<ul class="cs-can">${li.map((x, i) => `<li><label><input type="checkbox" data-can="${key(i)}" ${can[key(i)] ? "checked" : ""}><span data-doc>${x.t}</span></label></li>`).join("")}</ul>`;
  const table = (rows, cover) => `<div class="table-wrap cs-table"><table data-cols="${rows[0].length}"><tr>${rows[0].map(x => `<th data-doc>${x}</th>`).join("")}</tr>${rows.slice(1).map(r => `<tr>${r.map((x, i) => `<td class="${i ? "" : "k wrap"}" ${i && rows[0].length > 2 ? `data-label="${esc(plain(rows[0][i]))}"` : ""} ${i && i === cover ? "data-cover" : ""}><span data-doc>${x}</span></td>`).join("")}</tr>`).join("")}</table></div>`;
  const urls = p => p.split(/\s+/).map(u => `<a data-doc href="${u}" target="_blank" rel="noopener">${u}</a>`).join("");
  const callout = b => `<div class="cs-call"><b data-doc>${b.box}:</b><p data-doc>${b.t}</p></div>`;
  function block(b, x, key) {
    if (b.h) return `<h3 data-doc>${b.h}</h3>`;
    if (b.table) return (x.cover ? '<p class="muted small cs-hint">Say your answer first, then tap a row to check it.</p>' : "") + table(b.table, x.cover);
    if (b.box) return callout(b);
    if (b.li && x.ticks) return ticks(b.li, key);
    if (b.li) return b.li.some(l => l.sub) ? `<ol class="cs-how">${b.li.map(l => `<li><b data-doc>${plain(l.t)}</b><span data-doc>${l.sub}</span></li>`).join("")}</ol>` : points(b.li);
    return /^https?:/.test(b.p) ? `<p class="cs-urls">${urls(b.p)}</p>` : `<p data-doc>${b.p}</p>`;
  }

  // ---------- screens ----------
  const secs = Object.keys(META).map((id, i) => ({ id, ...META[id], title: CHEAT_DOC.sections[i].title, steps: [], topics: [] }));
  const byId = {}, all = [];
  const head = (ic, t, doc) => `<h2 class="has-ic">${icon(ic, "ic-h")}<span${doc ? " data-doc" : ""}>${t}</span></h2>`;
  function add(sec, topic, id, ic, title, html, first = true) {
    const el = document.createElement("section"); el.className = "wz-step cs-step"; el.id = "cs-" + id; el.innerHTML = head(ic, title, first) + html;
    const s = { el, sec, topic, id, title }; sec.steps.push(s); topic.steps.push(s); byId[id] = s; all.push(s);
    const pts = el.querySelector(".cs-points"); if (pts && !wide) recall(s, pts);
    el.querySelectorAll("[data-can]").forEach(c => c.onchange = () => { can[c.dataset.can] = c.checked; if (!c.checked) delete can[c.dataset.can]; save(); });
    if (!wide) coverTable(s);
    return s;
  }
  let art = 0;
  secs.forEach((sec, si) => CHEAT_DOC.sections[si].topics.forEach((t, ti) => {
    const topic = { title: t.title, steps: [], sec }; sec.topics.push(topic);
    if (t.blocks[0].h === "Must-Remember Concepts") {
      const [id, ic, les, dg, cap] = CHEAT_ART[art++]; Object.assign(topic, { id, icon: ic, real: true });
      add(sec, topic, id, ic, t.title, fig(dg, cap) + block(t.blocks[0]) + points(t.blocks[1].li));
      const q = add(sec, topic, id + "-q", ic, t.title, "", false); practice(q, topic, t.blocks, les);
      return;
    }
    // other pages: a new screen at every sub-heading
    const groups = []; t.blocks.forEach(b => { if (!groups.length || (b.h && groups.at(-1).some(x => !x.h && !(x.p && groups.length === 1 && groups[0].length === 1)))) groups.push([]); groups.at(-1).push(b); });
    topic.id = `${sec.id}-${ti}`;
    groups.forEach((g, gi) => {
      const x = { ...(sec.id[0] === "d" ? TIPS[gi] : EXTRA[`${sec.id}.${ti}.${gi}`]) }, h = g.find(b => b.h)?.h || "";
      x.ticks = /^(Recommendations for Revision|Can You Do)/.test(h);
      const key = i => sec.id === "last" ? i : `${sec.id}-${i}`, main = g.findIndex(b => b.table || b.li);
      topic.icon ||= x.icon;
      add(sec, topic, `${topic.id}${gi ? "-" + gi : ""}`, x.icon, t.title, g.map((b, i) => (i === main && x.fig ? x.fig : "") + block(b, x, key)).join(""), !gi);
    });
  }));
  const topics = secs.flatMap(s => s.topics.filter(t => t.real));

  // scenario first; the covered words and the trap appear once you've decided
  function practice(s, topic, blocks, les) {
    const q = blocks.find(b => b.box === "Exam Scenario"), trap = blocks.find(b => b.box === "Common Trap");
    let text = q?.t || "";
    if (!wide) (CHEAT_GAPS[topic.id] || []).forEach(g => { text = text.replace(g, () => `<span class="cs-gap">${g}</span>`); });
    s.el.insertAdjacentHTML("beforeend", `<div class="cs-q">${q ? `<b class="cs-lab" data-doc>${q.box}:</b><p class="cs-ask" data-doc>${text}</p>` : ""}
      ${trap ? `<div class="cs-trap"${q && !wide ? " hidden" : ""}><b class="cs-lab" data-doc>${trap.box}:</b><p data-doc>${trap.t}</p></div>` : ""}
      ${wide ? "" : '<div class="wz-mark"></div>'}</div>${lesson(les)}`);
    if (wide) return;
    const el = s.el, bar = el.querySelector(".wz-mark"), gaps = [...el.querySelectorAll(".cs-gap")];
    const rate = focus => {
      bar.innerHTML = `<button class="btn has-ic" type="button" data-ok="1">${icon("tick", "ic-b quiet")}I knew it</button><button class="btn ghost has-ic" type="button" data-ok="0">${icon("loop", "ic-b quiet")}Review it again</button>`;
      bar.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => { marks[topic.id] = b.dataset.ok === "1"; go(1); });
      if (focus) bar.querySelector("button").focus({ preventScroll: true });
    };
    s.reset = () => {
      if (!q) return rate();
      gaps.forEach(g => { g.classList.remove("open"); g.setAttribute("aria-hidden", "true"); });
      if (trap) el.querySelector(".cs-trap").hidden = true;
      bar.innerHTML = '<button class="btn" type="button">Show the answer</button><span class="small muted">Decide first. The covered words are the answer.</span>';
      bar.firstChild.onclick = s.reveal;
    };
    s.reveal = () => {
      if (!q || gaps[0].classList.contains("open")) return false;
      gaps.forEach(g => { g.classList.add("open"); g.removeAttribute("aria-hidden"); });
      if (trap) el.querySelector(".cs-trap").hidden = false;
      rate(true); return true;
    };
    gaps.forEach(g => g.onclick = s.reveal); s.reset();
  }

  // "test myself": only the opening words of each point stay visible until it's tapped
  function recall(s, ul) {
    const bar = document.createElement("div"); bar.className = "cs-test"; ul.before(bar);
    bar.innerHTML = '<label><input type="checkbox"><span>Test myself: hide the rest of each point</span></label><span class="small muted" aria-live="polite"></span>';
    const box = bar.querySelector("input"), note = bar.lastElementChild, li = [...ul.children];
    const count = () => { const n = li.filter(x => !x.classList.contains("hid")).length; note.textContent = !test ? "" : n === li.length ? "All recalled" : `${n} of ${li.length} recalled`; };
    const open = x => { if (!x.classList.contains("hid")) return false; x.classList.remove("hid"); ["role", "tabindex", "aria-label"].forEach(a => x.removeAttribute(a)); x.querySelector(".cs-rest").removeAttribute("aria-hidden"); count(); return true; };
    li.forEach(x => { x.onclick = () => open(x); x.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); open(x); } }; });
    s.points = () => {
      box.checked = test;
      li.forEach(x => { if (!test) return open(x); x.classList.add("hid"); x.setAttribute("role", "button"); x.tabIndex = 0; x.setAttribute("aria-label", `Show the rest of: ${x.firstChild.textContent}`); x.querySelector(".cs-rest").setAttribute("aria-hidden", "true"); });
      count();
    };
    box.onchange = () => { test = box.checked; save(); s.points(); };
    s.reveal = () => { const x = li.find(y => y.classList.contains("hid")); return x ? open(x) : false; };
  }

  // table answers stay covered until the row is tapped
  function coverTable(s) {
    const cells = [...s.el.querySelectorAll("[data-cover]")]; if (!cells.length) return;
    const show = td => { if (!td.classList.contains("wz-cover")) return false; td.classList.replace("wz-cover", "wz-shown"); td.querySelector("button").remove(); td.firstElementChild.hidden = false; return true; };
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "btn ghost small";
    const paint = () => { btn.textContent = cells.some(c => c.classList.contains("wz-cover")) ? "Show all answers" : "Cover them again"; };
    const hide = () => cells.forEach(td => { if (td.classList.contains("wz-cover")) return; td.classList.remove("wz-shown"); td.classList.add("wz-cover"); td.firstElementChild.hidden = true; td.insertAdjacentHTML("beforeend", '<button type="button">Show answer</button>'); });
    cells.forEach(td => td.parentElement.addEventListener("click", () => { show(td); paint(); }));
    btn.onclick = () => { if (!cells.map(show).some(Boolean)) hide(); paint(); };
    s.el.querySelector(".table-wrap").after(btn); hide(); paint();
    s.reveal = () => { const td = cells.find(c => c.classList.contains("wz-cover")); if (!td) return false; show(td); paint(); return true; };
  }

  // ---------- frame ----------
  const home = document.createElement("section"); home.className = "wz-step cs-home";
  const end = document.createElement("section"); end.className = "wz-step wz-end"; end.hidden = true;
  const frame = document.createElement("div"); frame.className = "wz" + (wide ? " cs-wide" : "");
  frame.innerHTML = `<div class="cs-top" hidden><div class="cs-bar"><button type="button" class="btn ghost small" data-home>All sections</button><details class="cs-menu"><summary><span></span></summary><ol></ol></details></div><div class="cs-rail" aria-hidden="true"></div></div>
    <div class="wz-body"></div>
    <div class="wz-foot" hidden><button class="btn ghost" type="button" data-prev>Previous</button><span class="wz-count" aria-live="polite"></span><button class="btn" type="button" data-next>Next</button></div>`;
  const $ = q => frame.querySelector(q), body = $(".wz-body");
  body.append(home);
  secs.forEach(sec => { if (wide) { const h = document.createElement("h1"); h.className = "cs-sec"; h.id = "cs-sec-" + sec.id; h.dataset.doc = ""; h.innerHTML = sec.title; body.append(h); } sec.steps.forEach(s => { s.el.hidden = !wide; body.append(s.el); }); });
  body.append(end); box.append(frame);

  const known = list => list.filter(t => marks[t.id] === true).length, missed = () => topics.filter(t => marks[t.id] === false);
  // domains count topics you know; the two short sections count screens you've opened
  const progress = sec => { const t = sec.topics.filter(x => x.real); return t.length ? { n: known(t), of: t.length, unit: "topics known", text: `${known(t)} of ${t.length} known` } : { n: sec.steps.filter(s => seen[s.id]).length, of: sec.steps.length, unit: "screens read", text: `${sec.steps.filter(s => seen[s.id]).length} of ${sec.steps.length} read` }; };
  const spot = sec => { const n = at[sec.id] || 0; return n > 0 && n < sec.steps.length ? n : 0; };
  function save() { store.set("cs", { marks, seen, at, can, last, test }); }

  const weights = CHEAT_DOC.sections[0].topics[0].blocks.filter(b => b.table)[1].table;
  // cards start open; on a phone only the section you're in does, to keep the page short
  const opened = new Set(innerWidth > 760 || wide ? secs.map(s => s.id) : [last || secs[0].id]);
  function renderHome() {
    const n = known(topics), again = missed(), l = secs.find(s => s.id === last), resume = l && spot(l), began = Object.keys(seen).length, to = resume ? l : secs.find(s => s.steps.some(x => !seen[x.id])) || secs[0];
    home.innerHTML = `<h1><span data-doc>${t1}</span> <span data-doc>${t2}</span></h1><p class="lede" data-doc>${sub}</p>
      <div class="wz-total"><div class="bar"><span style="width:${n / topics.length * 100}%"></span></div><div class="bar-label">${n} of ${topics.length} topics known</div></div>
      ${wide ? "" : `<div class="actions-row"><button class="btn" type="button" data-go="${to.id}">${resume ? "Continue" : began ? `Go to ${to.short}` : "Start"}</button>${again.length ? `<button class="btn ghost" type="button" data-again>Review ${plural(again.length, "topic")} again</button>` : ""}</div>
      ${resume ? `<p class="small muted cs-where">You stopped at “${l.steps[resume].title}”.</p>` : ""}`}
      <div class="cs-cards">${secs.map((s, i) => { const p = progress(s), w = weights[i], done = s.steps.every(x => seen[x.id]); return `<details class="qset" data-sec="${s.id}"${opened.has(s.id) ? " open" : ""}>
        <summary>${icon(s.icon, "qset-ic")}<span class="qset-name"><h2>${s.title}</h2><span>${s.info || `${w[1]} of the exam. ${w[2]}`}</span></span>
          <span class="qset-stat"><b>${p.n} of ${p.of}</b><span>${p.unit}</span></span>
          <svg class="qset-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg><span class="qset-bar" aria-hidden="true"><i style="width:${p.n / p.of * 100}%"></i></span></summary>
        <div class="qset-body"><ul class="cs-links">${s.topics.map(t => `<li><a href="#${t.steps[0].id}" data-step="${t.steps[0].id}">${icon(t.icon)}<span>${t.title}</span></a>${marks[t.id] === undefined ? "" : `<small>${marks[t.id] ? "Known" : "Review again"}</small>`}</li>`).join("")}</ul>
          ${wide ? "" : `<button class="btn ghost" type="button" data-go="${s.id}">${spot(s) ? "Continue" : done ? "Repeat" : "Start"} ${s.id[0] === "d" ? s.short : "this section"}</button>`}</div></details>`; }).join("")}</div>
      <p class="wz-alt"><button type="button" class="wz-link" data-view>${wide ? "Go one screen at a time" : "Show everything on one page"}</button>${wide ? "" : '<span class="cs-keys"> · Keys: ← and → move, Space shows an answer, F full screen.</span>'}</p>
      <p class="small muted"><span data-doc>${aligned}</span>. <span data-doc>${domains}</span></p>
      <p class="small muted">The text and tables are Whizlabs’ own words from their AIB-C01 cheat sheet. The diagrams and their captions were added for this site.</p>`;
    home.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { const s = secs.find(x => x.id === b.dataset.go); wide ? document.getElementById("cs-sec-" + s.id).scrollIntoView() : start(s, spot(s)); });
    home.querySelectorAll("[data-step]").forEach(b => b.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); const s = byId[b.dataset.step]; wide ? s.el.scrollIntoView() : openStep(s); });
    home.querySelectorAll(".qset").forEach(d => { d.ontoggle = () => opened[d.open ? "add" : "delete"](d.dataset.sec); d.querySelector("summary").addEventListener("click", () => playIcon(d.querySelector(".qset-ic"))); });
    home.querySelector("[data-again]")?.addEventListener("click", () => start({ id: "again", short: "Review", title: "Topics to review again", icon: "loop", steps: again.flatMap(t => t.steps), topics: again }));
    home.querySelector("[data-view]").onclick = () => { wide ? store.del("cs:view") : store.set("cs:view", "page"); location.hash = ""; location.reload(); };
  }
  all.forEach(s => decorate(s.el)); renderHome();
  if (wide) { end.remove(); $(".cs-top").remove(); $(".wz-foot").remove(); return; }
  $(".cs-bar").append(Focus.button()); Focus.setup({});

  // ---------- moving around ----------
  let run = null, pos = 0;
  const menu = $(".cs-menu");
  function start(sec, n = 0) {
    run = sec; if (sec.id !== "again") last = sec.id;
    $(".cs-rail").innerHTML = sec.topics.map(() => "<i><b></b></i>").join("");
    menu.querySelector("ol").innerHTML = sec.topics.map((t, i) => `<li><button type="button" data-t="${i}">${icon(t.icon, "quiet")}<span>${t.title}</span><small></small></button></li>`).join("");
    menu.querySelectorAll("[data-t]").forEach(b => b.onclick = () => { menu.open = false; show(sec.steps.indexOf(sec.topics[+b.dataset.t].steps[0])); });
    show(n);
  }
  const openStep = s => start(s.sec, s.sec.steps.indexOf(s));
  function paintHead(s) {
    const t = s?.topic, ti = run.topics.indexOf(t);
    menu.querySelector("summary span").innerHTML = run.title;
    [...$(".cs-rail").children].forEach((x, i) => { const of = run.topics[i].steps; x.className = i === ti ? "now" : ""; x.firstChild.style.width = (!s || i < ti ? 100 : i > ti ? 0 : (of.indexOf(s) + 1) / of.length * 100) + "%"; });
    menu.querySelectorAll("[data-t]").forEach((b, i) => { const m = marks[run.topics[i].id]; b.classList.toggle("now", i === ti); b.lastElementChild.textContent = m === undefined ? "" : m ? "Known" : "Review again"; });
  }
  function reveal(el, dir, focus) {
    [home, end, ...all.map(s => s.el)].forEach(x => { if (x !== el) x.hidden = true; }); el.hidden = false;
    if (!icCalm.matches) el.animate([{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
    el.querySelectorAll(".ic").forEach(playIcon);
    scrollTo({ top: 0, behavior: "instant" });
    if (focus) { const h = el.querySelector("h1, h2"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function goHome(focus = true) {
    run = null; renderHome(); $(".cs-top").hidden = $(".wz-foot").hidden = true; menu.open = false;
    history.replaceState(null, "", location.pathname); reveal(home, -1, focus);
    Focus.update({ title: "Cheat sheet", text: `${known(topics)} of ${topics.length} known`, pct: known(topics) / topics.length * 100 });
  }
  function show(n, dir = 1, focus = true) {
    const total = run.steps.length; pos = n = Math.max(0, Math.min(total, n)); const s = run.steps[n];
    $(".cs-top").hidden = $(".wz-foot").hidden = false; menu.open = false;
    if (s) { seen[s.id] = 1; s.reset?.(); s.points?.(); } else renderEnd();
    if (run.id !== "again") at[run.id] = s ? n : 0;
    save(); paintHead(s); reveal(s ? s.el : end, dir, focus);
    const ti = s && run.topics.indexOf(s.topic);
    $(".wz-count").textContent = s ? `${ti + 1} of ${run.topics.length}` + (s.topic.steps.length > 1 ? `, part ${s.topic.steps.indexOf(s) + 1}` : "") : "Finished";
    $("[data-prev]").textContent = n ? "Previous" : "Sections";
    $("[data-next]").textContent = !s ? "All sections" : n === total - 1 ? "Finish" : "Next";
    Focus.update({ title: plain(run.title), text: progress(run).text, pct: n / total * 100 });
    history.replaceState(null, "", s ? "#" + s.id : "#" + run.id);
  }
  function renderEnd() {
    const real = run.topics.filter(t => t.real), again = real.filter(t => marks[t.id] === false), left = real.filter(t => marks[t.id] === undefined).length, redo = run.id === "again", next = redo ? null : secs[secs.indexOf(run) + 1];
    end.innerHTML = `<h2 class="has-ic">${icon("flag", "ic-h")}<span>${run.id === "again" ? "Review finished" : `${run.short} finished`}</span></h2>
      <p class="lede">${real.length ? `You know ${known(real)} of ${plural(real.length, "topic")}${left ? `. ${left} ${left === 1 ? "isn’t" : "aren’t"} marked yet` : ""}.` : "You’ve been through every screen."}</p>
      ${again.length ? `<p>To review again:</p><ul class="wz-miss">${again.map(t => `<li><button type="button" class="wz-link" data-step="${t.steps[0].id}">${t.title}</button></li>`).join("")}</ul>` : ""}
      <div class="actions-row">${next ? `<button class="btn" type="button" data-nextsec>Next: ${next.short}</button>` : redo ? "" : '<a class="btn" href="exam.html">Practice exam</a>'}<button class="btn ghost" type="button" data-redo>Go through it again</button></div>
      ${run.id === "again" || !real.some(t => t.id in marks) ? "" : '<p class="small"><button type="button" class="wz-link" data-clear>Clear my marks for this section</button></p>'}`;
    const sec = run;
    end.querySelectorAll("[data-step]").forEach(b => b.onclick = () => openStep(byId[b.dataset.step]));
    end.querySelector("[data-nextsec]")?.addEventListener("click", () => start(next, spot(next)));
    end.querySelector("[data-redo]").onclick = () => show(0, -1);
    end.querySelector("[data-clear]")?.addEventListener("click", () => { sec.topics.forEach(t => delete marks[t.id]); sec.steps.forEach(s => delete seen[s.id]); save(); renderEnd(); paintHead(); });
    decorate(end);
  }
  function go(d) {
    if (!run) return d > 0 && home.querySelector("[data-go]").click();
    if (d > 0 && pos === run.steps.length || d < 0 && !pos) return goHome();
    show(pos + d, d);
    if (d > 0 && pos === run.steps.length) confetti(end);
  }
  $("[data-home]").onclick = () => goHome();
  $("[data-prev]").onclick = () => go(-1); $("[data-next]").onclick = () => go(1);
  document.addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input, textarea, select")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (run) go(-1); }
    else if (e.key === " " && run && !e.target.closest?.("button, a, summary") && run.steps[pos]?.reveal?.()) e.preventDefault();
  });
  // swipe on a phone; starts at the screen edge belong to the browser's own back gesture
  let touch = null;
  body.addEventListener("touchstart", e => { const t = e.touches[0]; touch = e.touches.length === 1 && t.clientX > 28 && t.clientX < innerWidth - 28 && run ? { x: t.clientX, y: t.clientY, at: Date.now() } : null; }, { passive: true });
  body.addEventListener("touchend", e => {
    if (!touch) return; const t = e.changedTouches[0], x = t.clientX - touch.x, y = t.clientY - touch.y, quick = Date.now() - touch.at < 700; touch = null;
    if (quick && Math.abs(x) > 70 && Math.abs(x) > Math.abs(y) * 2 && !String(getSelection())) go(x < 0 ? 1 : -1);
  }, { passive: true });
  // #rag opens that topic, #d2 opens that section
  function from(focus) {
    const h = location.hash.slice(1), s = byId[h], sec = secs.find(x => x.id === h);
    if (s) { run = s.sec; start(s.sec, s.sec.steps.indexOf(s)); } else if (sec) start(sec, spot(sec)); else goHome(focus);
  }
  window.addEventListener("hashchange", () => from(true));
  from(false);
})();
