/* Cheat sheet wizard (cheat-sheet.html). Same frame and styles as the quick review wizard, one topic per screen:
   a diagram, the points, then a situation to answer before the answer and the trap appear.
   Storage: aib:cs { pos, marks: { topic: true|false }, can: { i: true } } and aib:cs:view ("page" = all on one page) */
(function () {
  const box = document.querySelector("#cheat");
  const data = store.get("cs", {}), marks = data.marks || {}, can = data.can || {}, resume = data.pos || 0;
  const wide = store.get("cs:view") === "page";
  const href = id => NAV.find(n => n.id === id).href, lesson = id => id ? `<a href="${href(id)}">Lesson ${id}</a>` : "";
  const fig = (d, cap) => `<figure class="dg">${d}<figcaption><b>${cap}</b></figcaption></figure>`;
  const head = (ic, t) => `<h2 class="has-ic">${icon(ic, "ic-h")}${t}</h2>`;
  const steps = [], parts = [];
  const add = (part, id, title, html, cls = "") => { const el = document.createElement("section"); el.className = "wz-step cs-step " + cls; el.id = "cs-" + id; el.innerHTML = html; const s = { el, part, id, title }; steps.push(s); return s; };
  const table = (h, rows, cover) => { const c = h.indexOf(cover); return `<div class="table-wrap"><table><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((x, i) => `<td class="${i ? "" : "k wrap"}"${i === c ? " data-cover" : ""}>${x}</td>`).join("")}</tr>`).join("")}</table></div>`; };
  const coverHint = '<p class="muted">Say your answer first, then click a row to check it.</p>';

  // ---------- screens ----------
  const open = add(null, "start", "Start", "", "wz-open");
  CHEAT.forEach(d => {
    const part = { ...d, first: steps.length }; parts.push(part);
    d.topics.forEach(([id, ic, title, les, dg, cap, points, q, a, trap]) => {
      const s = add(part, id, title, `${head(ic, title)}${fig(dg, cap)}<ul class="cs-points">${points.map(p => `<li>${p}</li>`).join("")}</ul>
        <div class="cs-q"><p class="cs-ask">${q}</p>
          <div class="cs-ans" hidden><p><b>Best answer</b>${a}</p><p class="cs-trap"><b>Don’t fall for</b>${trap}</p></div>
          <div class="wz-mark"><button class="btn" type="button" data-show>Show the answer</button></div></div>
        <p class="small">${lesson(les)} covers this in full.</p>`);
      s.topic = true;
      const ans = s.el.querySelector(".cs-ans"), bar = s.el.querySelector(".wz-mark");
      s.reveal = () => {
        if (!ans.hidden) return false;
        ans.hidden = false;
        bar.innerHTML = `<button class="btn has-ic" type="button" data-ok="1">${icon("tick", "ic-b quiet")}I knew it</button><button class="btn ghost has-ic" type="button" data-ok="0">${icon("loop", "ic-b quiet")}Review it again</button>`;
        bar.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => { marks[id] = b.dataset.ok === "1"; if (wide) { bar.innerHTML = `<p class="small muted">${marks[id] ? "Marked as known." : "Marked to review again."}</p>`; save(); } else go(1); });
        if (!wide) bar.querySelector("[data-ok]").focus({ preventScroll: true });
        return true;
      };
      bar.querySelector("[data-show]").onclick = s.reveal;
    });
    add(part, d.id + "-clues", "Clues in the question", `${head("search", "When the question says this, think that")}${coverHint}${table(["Clue in the question", "Think"], d.clues, "Think")}`);
    part.n = steps.length - part.first;
  });
  const last = { id: "last", icon: "clock", title: "Last-minute review", short: "Final review", first: steps.length, ask: "The screens to read just before the exam" }; parts.push(last);
  CHEAT_LAST.forEach(l => add(last, l.id, l.title, `${head(l.icon, l.title)}${l.fig ? fig(...l.fig) : ""}${l.cover ? coverHint : ""}${table(l.head, l.rows, l.cover)}<p class="cs-note">${l.note}</p>`));
  const final = add(last, "last-check", "Can you do these without notes?", `${head("checklist", "Can you do these without notes?")}<p class="muted">Tick what you can do. The lesson link is there for anything you can’t.</p>
    <ul class="cs-can">${CHEAT_CAN.map(([t, l], i) => `<li><label><input type="checkbox" data-can="${i}" ${can[i] ? "checked" : ""}><span>${t}</span></label>${lesson(l)}</li>`).join("")}</ul>`);
  final.el.querySelectorAll("[data-can]").forEach(c => c.onchange = () => { can[c.dataset.can] = c.checked; save(); });
  last.n = steps.length - last.first;
  const end = add(null, "end", "Finished", "", "wz-end");
  const total = steps.length - 2, topics = steps.filter(s => s.topic);

  // answers in tables stay covered until clicked
  if (!wide) steps.forEach(s => {
    const cells = [...s.el.querySelectorAll("[data-cover]")]; if (!cells.length) return;
    const show = td => { if (!td.classList.contains("wz-cover")) return false; td.classList.replace("wz-cover", "wz-shown"); td.innerHTML = td._html; return true; };
    cells.forEach(td => { td._html = td.innerHTML; td.classList.add("wz-cover"); td.innerHTML = '<button type="button">Show answer</button>'; td.parentElement.addEventListener("click", () => show(td)); });
    const all = document.createElement("button"); all.type = "button"; all.className = "btn ghost small"; all.textContent = "Show all answers";
    all.onclick = () => cells.forEach(show); s.el.querySelector(".table-wrap").after(all);
    s.reveal = () => cells.map(show).some(Boolean);
  });

  open.el.innerHTML = `<h1>Cheat sheet</h1>
    <p class="lede">${topics.length} topics, one per screen. Look at the picture, answer the question, then check the trap.</p>
    <div class="wz-total"></div>
    <div class="cs-parts">${parts.map(p => `<details><summary>${icon(p.icon)}<span><b>${p.title}</b><small>${p.ask}</small></span><em data-known="${p.id}"></em></summary>
      <ol>${steps.filter(s => s.part === p).map(s => `<li><button type="button" class="wz-link" data-to="${steps.indexOf(s)}">${s.title}</button><span data-mark="${s.id}"></span></li>`).join("")}</ol></details>`).join("")}</div>
    <p class="wz-alt"><button type="button" class="wz-link" data-view>${wide ? "Go one screen at a time" : "Show everything on one page"}</button>${wide ? "" : "<span> · Keys: ← and → move, Space shows an answer, F full screen.</span>"}</p>
    <p class="small muted">Condensed and reworded from the Whizlabs AIB-C01 cheat sheet. It’s an unofficial study aid, and its scenarios aren’t real exam questions.</p>`;
  open.el.querySelector("[data-view]").onclick = () => { wide ? store.del("cs:view") : store.set("cs:view", "page"); location.hash = ""; location.reload(); };

  // ---------- frame ----------
  const frame = document.createElement("div"); frame.className = "wz" + (wide ? " cs-wide" : "");
  frame.innerHTML = `<div class="wz-top"><div class="wz-segs">${parts.map((p, i) => `<button type="button" data-part="${i}" title="${p.title}">${icon(p.icon, "quiet")}<span>${p.short}</span><i><b></b></i></button>`).join("")}</div></div>
    <div class="wz-body"></div>
    <div class="wz-foot"><button class="btn ghost" type="button" data-prev>Previous</button><span class="wz-count" aria-live="polite"></span><button class="btn" type="button" data-next>Next</button></div>`;
  const $ = q => frame.querySelector(q);
  steps.forEach(s => { s.el.hidden = !wide && s !== open; $(".wz-body").append(s.el); });
  box.append(frame); decorate(frame);
  $(".wz-top").append(Focus.button());
  let pos = 0;
  if (!wide) Focus.setup({});
  function save() { store.set("cs", { pos: pos || resume, marks, can }); }
  function paintMarks() {
    const all = topics.filter(s => marks[s.id]).length;
    open.el.querySelector(".wz-total").innerHTML = `<div class="bar"><span style="width:${all / topics.length * 100}%"></span></div><div class="bar-label">${all} of ${topics.length} topics known</div>`;
    parts.forEach(p => { const t = topics.filter(s => s.part === p), ok = t.filter(s => marks[s.id]).length; open.el.querySelector(`[data-known="${p.id}"]`).textContent = t.length ? `${ok} of ${t.length} known` : `${p.n} screens`; });
    topics.forEach(s => { open.el.querySelector(`[data-mark="${s.id}"]`).textContent = marks[s.id] === true ? "Known" : marks[s.id] === false ? "Review again" : ""; });
  }
  const links = el => el.querySelectorAll("[data-to]").forEach(b => b.onclick = () => wide ? steps[+b.dataset.to].el.scrollIntoView() : show(+b.dataset.to));
  links(open.el); paintMarks();
  if (wide) { end.el.remove(); $(".wz-top").remove(); $(".wz-foot").remove(); return; }

  function renderEnd() {
    const ok = topics.filter(s => marks[s.id]).length, again = topics.filter(s => marks[s.id] === false), left = topics.length - ok - again.length;
    end.el.innerHTML = `${head("flag", "That’s the whole sheet")}<p class="lede">You knew ${ok} of ${topics.length} topics${left ? `, and ${left} ${left === 1 ? "isn’t" : "aren’t"} marked yet` : ""}.</p>
      ${again.length ? `<p>You marked ${again.length === 1 ? "this one" : "these"} to review again:</p><ul class="wz-miss">${again.map(s => `<li><button type="button" class="wz-link" data-to="${steps.indexOf(s)}">${s.title}</button></li>`).join("")}</ul>` : ""}
      <div class="actions-row"><a class="btn" href="exam.html">Practice exam</a><a class="btn ghost" href="flashcards.html">Flashcards</a><button class="btn ghost" type="button" data-again>Clear my marks and start again</button></div>`;
    links(end.el); decorate(end.el);
    end.el.querySelector("[data-again]").onclick = () => { store.del("cs"); location.hash = ""; location.reload(); };
  }
  function show(n, dir = 1, focus = true) {
    pos = n = Math.max(0, Math.min(steps.length - 1, n)); const s = steps[n];
    if (s === end) renderEnd(); if (s === open) paintMarks();
    steps.forEach(x => x.el.hidden = x !== s);
    if (!icCalm.matches) s.el.animate([{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
    s.el.querySelectorAll(".ic").forEach(playIcon);
    parts.forEach((p, i) => {
      const b = frame.querySelectorAll("[data-part]")[i], done = Math.max(0, Math.min(p.n, n - p.first + 1));
      b.classList.toggle("now", s.part === p); b.querySelector("i b").style.width = done / p.n * 100 + "%";
      if (s.part === p) { b.setAttribute("aria-current", "step"); b.scrollIntoView({ block: "nearest", inline: "center" }); } else b.removeAttribute("aria-current");
    });
    $(".wz-count").textContent = s === open ? (back() ? `You’re on screen ${back()} of ${total}` : `${total} short screens`) : s === end ? "Finished" : `${n - s.part.first + 1} of ${s.part.n} in ${s.part.short.toLowerCase()}`;
    $("[data-prev]").style.visibility = n ? "" : "hidden";
    $("[data-next]").textContent = s === open ? (back() ? "Continue" : "Start") : s === end ? "Back to the start" : n === total ? "Finish" : "Next";
    if (n) save();
    Focus.update({ title: s.part?.title || "Cheat sheet", text: `${topics.filter(t => marks[t.id]).length} of ${topics.length} known`, pct: Math.min(n, total) / total * 100 });
    history.replaceState(null, "", n ? "#" + s.id : location.pathname);
    scrollTo({ top: 0, behavior: "instant" });
    if (focus) { const h = s.el.querySelector("h1, h2"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  // where to pick up again; nothing once the sheet is finished
  function back() { const p = store.get("cs", {}).pos || 0; return p > 0 && p <= total ? p : 0; }
  function go(d) {
    if (d > 0 && steps[pos] === end) return show(0, -1);
    show(d > 0 && !pos ? back() || 1 : pos + d, d);
    if (d > 0 && steps[pos] === end) confetti(end.el);
  }
  $("[data-prev]").onclick = () => go(-1); $("[data-next]").onclick = () => go(1);
  frame.querySelectorAll("[data-part]").forEach(b => b.onclick = () => { const t = parts[+b.dataset.part].first; show(t, t < pos ? -1 : 1); });
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.("input, textarea, select")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (pos) go(-1); }
    else if (e.key === " " && !e.target.closest?.("button, a, summary") && steps[pos].reveal) { e.preventDefault(); steps[pos].reveal(); }
  });
  // #rag opens that topic, #d2 opens that part
  const from = () => { const h = location.hash.slice(1), p = parts.find(x => x.id === h); return p ? p.first : Math.max(0, steps.findIndex(s => s.id === h)); };
  window.addEventListener("hashchange", () => show(from()));
  show(from(), 1, false);
})();
