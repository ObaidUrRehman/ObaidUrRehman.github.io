/* Quick review wizard. Turns a review/domain-N.html page into one idea per screen with Previous and Next.
   The page itself stays plain HTML: every figure, list, table and recall question becomes a step.
   Runs before diagrams.js, so each diagram plays when its step first appears.
   Storage: aib:rv:<page> { pos, recall: { i: true|false } } and aib:rv:view ("page" = show it all at once) */

(function () {
  const box = document.querySelector(".content.review");
  if (!box) return;
  const KEY = "rv:" + page, dom = page.slice(1);
  const actions = box.querySelector(".actions-row");

  if (store.get("rv:view") === "page") {
    actions.insertAdjacentHTML("afterbegin", `<button class="btn" type="button">${icon("bolt", "ic-b")}Walk me through it</button>`);
    actions.firstElementChild.classList.add("has-ic");
    actions.querySelector("a.btn:not(.ghost)")?.classList.add("ghost");
    actions.firstElementChild.onclick = () => { store.del("rv:view"); location.hash = ""; location.reload(); };
    return;
  }

  const make = (tag, cls, html = "") => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
  const saved = store.get(KEY, {}), recall = saved.recall || {};
  const sections = [], steps = [];
  const addStep = (sec, kind, nodes, extra = {}) => {
    const el = make("section", "wz-step " + kind); el.append(...nodes); el.hidden = true;
    const st = { el, sec, kind, ...extra }; steps.push(st); return st;
  };

  // ---------- opening screen ----------
  const pager = box.querySelector(".pager"), toc = box.querySelector(".toc");
  const nextHref = pager.querySelector(".next")?.getAttribute("href"), nextLabel = pager.querySelector(".next")?.lastChild.textContent;
  const h1 = box.querySelector("h1"), lede = box.querySelector(".lede"), meta = box.querySelector(".meta");
  const h2s = [...box.querySelectorAll(":scope > h2")];

  // ---------- each h2 becomes a section, each block in it a step ----------
  h2s.forEach(h => {
    const sec = { id: h.id, title: h.textContent.trim(), short: toc.querySelector(`a[href="#${h.id}"]`)?.textContent || h.textContent, icon: h.querySelector(".ic")?.dataset.ic, first: 0, n: 0 };
    sections.push(sec); sec.first = steps.length + 1;   // step 0 is the opening screen
    const nodes = []; for (let n = h.nextElementSibling; n && n.tagName !== "H2" && n !== pager; n = n.nextElementSibling) nodes.push(n);
    const link = nodes.find(n => n.matches("p.small") && n.querySelector('a[href*="lessons/"]'));
    let lead = [], last = null;
    nodes.filter(n => n !== link).forEach(n => {
      if (n.matches("figure, ul, ol, .table-wrap, .note-block")) { last = { nodes: [...lead, n], main: n }; lead = []; sec.list = [...(sec.list || []), last]; }
      else if (n.matches(".recall")) [...n.children].forEach((d, i) => { sec.list = [...(sec.list || []), { recall: d, i }]; });
      else lead.push(n);
    });
    if (lead.length && last) last.nodes.push(...lead);
    sec.link = link; sec.node = h;
  });

  const first = addStep(null, "wz-open", [h1, meta, lede]);
  const outline = make("ol", "wz-outline");
  first.el.append(outline);

  sections.forEach(sec => {
    (sec.list || []).forEach((item, i) => {
      const head = make("h2", "has-ic", `${icon(sec.icon, "ic-h")}${esc(sec.title)}`);
      if (item.recall) {
        const q = item.recall.querySelector("summary").textContent, a = item.recall.querySelector("p").innerHTML;
        const card = make("div", "wz-q", `<p class="wz-ask">${esc(q)}</p><div class="wz-ans" hidden><p>${a}</p></div>
          <div class="wz-mark"><button class="btn" type="button" data-show>Show the answer</button></div>`);
        addStep(sec, "wz-recall", [head, make("p", "muted", "Say it aloud first, then check."), card], { recall: item.i, q });
        const st = steps.at(-1);
        st.reveal = () => {
          const ans = card.querySelector(".wz-ans"); if (!ans.hidden) return false;
          ans.hidden = false;
          card.querySelector(".wz-mark").innerHTML = `<button class="btn" type="button" data-ok="1">${icon("tick", "ic-b quiet")}I knew it</button><button class="btn ghost" type="button" data-ok="0">${icon("loop", "ic-b quiet")}Not yet</button>`;
          card.querySelectorAll("[data-ok]").forEach(b => { b.classList.add("has-ic"); b.onclick = () => { recall[item.i] = b.dataset.ok === "1"; save(); go(1); }; });
          card.querySelector("[data-ok]").focus({ preventScroll: true });
          return true;
        };
        card.querySelector("[data-show]").onclick = st.reveal;
        return;
      }
      const extra = [];
      if (sec.id === "cues" && item.main.matches(".table-wrap")) {
        // guess first: answers stay covered until you click them
        const rows = [...item.main.querySelectorAll("tr")].slice(1);
        const show = td => { if (td.classList.contains("wz-cover")) { td.classList.remove("wz-cover"); td.innerHTML = td._html; td.classList.add("wz-shown"); } };
        rows.forEach(r => { const td = r.lastElementChild; td._html = td.innerHTML; td.innerHTML = `<button type="button">Show answer</button>`; td.classList.add("wz-cover"); r.addEventListener("click", () => show(td)); });
        const all = make("button", "btn ghost small", "Show all answers"); all.type = "button"; all.onclick = () => rows.forEach(r => show(r.lastElementChild));
        extra.push(make("p", "muted", "Cover test: what would you answer for each clue? Click a row to check."));
        item.nodes = [...item.nodes, all];
      }
      addStep(sec, item.main.matches("ul, ol") ? "wz-list" : "wz-show", [head, ...extra, ...item.nodes, ...(sec.link ? [sec.link.cloneNode(true)] : [])]);
    });
    sec.first = steps.findIndex(s => s.sec === sec); sec.n = steps.filter(s => s.sec === sec).length;
    sec.node.remove(); sec.link?.remove();
  });
  const end = addStep(null, "wz-end", []);

  // ---------- frame ----------
  const frame = make("div", "wz"), top = make("div", "wz-top"), body = make("div", "wz-body"), foot = make("div", "wz-foot");
  top.innerHTML = `<div class="wz-segs">${sections.map((s, i) => `<button type="button" data-sec="${i}" title="${esc(s.title)}">${icon(s.icon, "quiet")}<span>${esc(s.short)}</span><i><b></b></i></button>`).join("")}</div>`;
  foot.innerHTML = `<button class="btn ghost" type="button" data-prev>Previous</button><span class="wz-count" aria-live="polite"></span><button class="btn" type="button" data-next>Next</button>`;
  steps.forEach(s => body.append(s.el));
  box.innerHTML = ""; box.append(frame); frame.append(top, body, foot);
  box.classList.add("wizard");
  outline.innerHTML = sections.map((s, i) => `<li><button type="button" data-sec="${i}">${icon(s.icon)}<span><b>${esc(s.title)}</b><small>${s.n} ${s.n === 1 ? "screen" : "screens"}</small></span></button></li>`).join("");
  first.el.insertAdjacentHTML("beforeend", `<p class="wz-alt"><button type="button" class="wz-link" data-page>Show everything on one page</button><span> · Keys: ← and → move, Space shows an answer, F full screen.</span></p>`);
  first.el.querySelector("[data-page]").onclick = () => { store.set("rv:view", "page"); location.hash = ""; location.reload(); };

  top.append(Focus.button());
  let pos = 0;
  const qs = steps.filter(s => s.kind === "wz-recall"), known = () => qs.filter(s => recall[s.recall]).length;
  Focus.setup({}); Focus.update({ title: `Domain ${dom} quick review` });
  const far = Math.min(saved.pos || 0, steps.length - 2);
  outline.insertAdjacentHTML("beforebegin", `<div class="wz-total"><div class="bar"><span style="width:${far / (steps.length - 2) * 100}%"></span></div><div class="bar-label">${far ? `Up to screen ${far} of ${steps.length - 2}` : "Not started"} · ${known()} of ${qs.length} recall questions known</div></div>`);
  const save = () => store.set(KEY, { pos, recall });
  const $ = q => frame.querySelector(q);

  function renderEnd() {
    const qs = steps.filter(s => s.kind === "wz-recall"), ok = qs.filter(s => recall[s.recall]).length, miss = qs.filter(s => !recall[s.recall]);
    end.el.innerHTML = `<h2 class="has-ic">${icon("flag", "ic-h")}That's Domain ${dom}</h2>
      <p class="lede">${ok === qs.length ? `You knew all ${qs.length} recall questions.` : `You knew ${ok} of ${qs.length} recall questions.`}</p>
      ${miss.length ? `<p>Go back over ${miss.length === 1 ? "this one" : "these"}:</p><ul class="wz-miss">${miss.map(s => `<li><button type="button" class="wz-link" data-to="${steps.indexOf(s)}">${esc(s.q)}</button></li>`).join("")}</ul>` : ""}
      <div class="actions-row">
        ${nextHref ? `<a class="btn" href="${nextHref}">${esc(nextLabel)}</a>` : ""}
        <a class="btn ghost" href="../flashcards.html?deck=d${dom}">Flashcards</a>
        <a class="btn ghost" href="../exam.html?domain=${dom}#study">Practice questions</a>
        <button class="btn ghost" type="button" data-again>Start again</button>
      </div>`;
    end.el.querySelectorAll("[data-to]").forEach(b => b.onclick = () => show(+b.dataset.to));
    end.el.querySelector("[data-again]").onclick = () => { Object.keys(recall).forEach(k => delete recall[k]); store.del(KEY); location.hash = ""; location.reload(); };
    decorate(end.el);
  }

  function show(n, dir = 1, focus = true) {
    n = Math.max(0, Math.min(steps.length - 1, n));
    pos = n; const s = steps[n];
    if (s === end) renderEnd();
    steps.forEach(x => x.el.hidden = x !== s);
    if (!icCalm.matches) s.el.animate([{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
    s.el.querySelectorAll(".ic").forEach(playIcon);
    sections.forEach((sec, i) => {
      const b = top.querySelectorAll("button")[i], done = Math.max(0, Math.min(sec.n, n - sec.first + 1));
      b.classList.toggle("now", s.sec === sec); b.querySelector("i b").style.width = done / sec.n * 100 + "%";
      if (s.sec === sec) { b.setAttribute("aria-current", "step"); b.scrollIntoView({ block: "nearest", inline: "center" }); playIcon(b.querySelector(".ic")); } else b.removeAttribute("aria-current");
    });
    $(".wz-count").textContent = n === 0 ? `${steps.length - 2} short screens` : s === end ? "Finished" : `${n} of ${steps.length - 2}`;
    $("[data-prev]").style.visibility = n ? "" : "hidden";
    $("[data-next]").textContent = n === 0 ? (saved.pos > 0 && saved.pos < steps.length - 1 ? `Continue from screen ${saved.pos}` : "Start") : s === end ? "Overview" : n === steps.length - 2 ? "Finish" : "Next";
    if (n) save();
    Focus.update({ text: `${known()} of ${qs.length} known`, pct: Math.min(n, steps.length - 2) / (steps.length - 2) * 100 });
    history.replaceState(null, "", n ? "#s" + n : location.pathname + location.search);
    scrollTo({ top: 0, behavior: "instant" });
    if (focus) { const h = s.el.querySelector("h1, h2"); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function go(d) {
    if (d > 0 && steps[pos] === end) { location.href = root + "index.html"; return; }
    if (d > 0 && pos === 0 && saved.pos > 0 && saved.pos < steps.length - 1) { const p = saved.pos; saved.pos = 0; return show(p); }
    show(pos + d, d);
    if (d > 0 && steps[pos] === end) confetti(end.el);
  }
  $("[data-prev]").onclick = () => go(-1);
  $("[data-next]").onclick = () => go(1);
  frame.querySelectorAll("[data-sec]").forEach(b => b.onclick = () => { const t = sections[+b.dataset.sec].first; show(t, t < pos ? -1 : 1); });
  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); if (pos) go(-1); }
    else if (e.key === " " && !e.target.closest("button, a") && steps[pos].reveal) { e.preventDefault(); steps[pos].reveal(); }
  });

  // #s7 reopens a screen, #recall and the other section names open that section
  const hash = location.hash.slice(1), sec = sections.find(s => s.id === hash);
  show(sec ? sec.first : /^s\d+$/.test(hash) ? +hash.slice(1) : 0, 1, false);
})();
