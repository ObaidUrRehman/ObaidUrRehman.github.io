/* AIB-C01 exam simulator: exam mode (timed, no feedback until the end, test-center layout)
   and study mode (instant feedback with explanations). Question sets are listed in sets.js.
   Storage (all under "aib:"):
     qb:<id>        { n: attempts, ok: last result, flag: marked for study }
     exam:current   the session in progress, so a refresh resumes it
     exams          history of finished exams */

(function () {
  const start = document.querySelector("#sim-start");
  if (!start || typeof SETS === "undefined") return;

  const BY_ID = Object.fromEntries(SETS.flatMap(x => x.questions).map(q => [q.id, q]));
  const DOMAINS = { 1: "AI fundamentals and literacy", 2: "AI strategy and business value", 3: "AI governance and responsible AI", 4: "Readiness, leadership and transformation" };
  const LESSONS = Object.fromEntries(NAV.filter(n => /^\d\.\d$/.test(n.id) && n.href).map(n => [n.id, n]));
  const WORD = { 1: "ONE", 2: "TWO", 3: "THREE", 4: "FOUR" };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // shuffle, but keep the questions of one case study together and in order
  const shuffleIds = ids => {
    const groups = {};
    ids.forEach(id => { const c = BY_ID[id].caseOf; (groups[c ? c.id : id] ||= []).push(id); });
    return shuffle(Object.values(groups)).flat();
  };
  const same = (a, b) => a.length === b.length && a.slice().sort().join() === b.slice().sort().join();
  // ordering and matching answers are one letter per box, so position matters
  const slots = q => !!q.prompts;
  const isRight = (a, q) => slots(q) ? (a || []).join() === q.answer.join() : same(a || [], q.answer);
  const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); };
  const qstat = id => store.get("qb:" + id, {});
  const setQstat = (id, patch) => store.set("qb:" + id, { ...qstat(id), ...patch });

  // two looks for the same exam: "modern" matches this site, "vue" copies the AWS Exam Demo
  const LOOKS = [
    ["modern", "Modern", "Matches this site. Cross out answers you’ve ruled out, and jump to any question."],
    ["vue", "Test center", "Copies AWS’s own exam demo, for getting used to the real screen."]
  ];
  const modern = () => store.get("exam:look", "modern") !== "vue";
  let S = null;          // current session
  let layer = null;      // full-screen overlay
  let tick = null;

  // Beta exam: 85 questions in 170 minutes (aws.amazon.com/certification), so two minutes each.
  const EXAM_SIZE = 85, SEC_PER_Q = 120, WEIGHTS = { 1: .24, 2: .28, 3: .24, 4: .24 };

  function buildLooks() {
    const box = document.querySelector("#look");
    box.innerHTML = LOOKS.map(([k, t, d]) => `<label class="look"><input type="radio" name="look" value="${k}" ${modern() === (k === "modern") ? "checked" : ""}>
        <span class="look-pic pic-${k}" aria-hidden="true"><i class="t"></i><i class="q"></i><i class="o"></i><i class="o x"></i><i class="o"></i><i class="b"></i></span>
        <span><b>${t}</b><small>${d}</small></span></label>`).join("");
    box.querySelectorAll("input").forEach(i => i.onchange = () => store.set("exam:look", i.value));
  }

  // ---------- start screen: one section per question set ----------
  function buildSets() {
    const mins = q => Math.round(q * SEC_PER_Q / 60);
    const pick = (label, attr, opts) => `<label class="field-label">${label}<select class="field" ${attr}>${opts.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select></label>`;
    // one panel per set, one open at a time, so the sets never run together
    document.querySelector("#sets").innerHTML = SETS.map(set => {
      const n = set.questions.length, full = Math.min(EXAM_SIZE, n);
      const sizes = set.mix ? [[n, "Full set"]] : [[full, "Full exam"], [40, "Half exam"], [20, "Quick check"]].filter(([q], k) => !k || q < full);
      return `<details class="qset" id="set-${set.id}" data-set="${set.id}">
        <summary>
          ${icon(set.icon, "qset-ic")}
          <span class="qset-name"><h2>${set.name}</h2><span>${set.tagline}</span></span>
          <span class="qset-stat"><b data-tried></b><span data-best></span></span>
          <svg class="qset-chev" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          <span class="qset-bar" aria-hidden="true"><i data-bar></i></span>
        </summary>
        <div class="qset-body">
          <p class="qset-intro">${set.intro}</p>
          <div class="qset-modes">
            <section>
              <h3>${icon("clock", "ic-m")}Take an exam</h3>
              <p>Timed. You see the score and every explanation at the end.</p>
              ${pick("Length", "data-size", sizes.map(([q, l]) => [q, `${l}: ${q} questions, ${mins(q)} min`]))}
              ${set.mix ? "" : `<label class="mix"><input type="checkbox" data-mix><span>Swap in 6 ordering, matching and case study questions</span></label>`}
              <button class="btn" data-start-exam>Start exam</button>
            </section>
            <section data-study>
              <h3>${icon("book", "ic-m")}Study</h3>
              <p>No timer. You see the explanation after each answer.</p>
              <fieldset class="doms"><legend>Domains</legend>
                ${[[1, "Fundamentals"], [2, "Strategy and value"], [3, "Governance"], [4, "Transformation"]].map(([d, l]) => `<label><input type="checkbox" data-domain value="${d}" checked> ${d} ${l}</label>`).join("")}
              </fieldset>
              ${set.mix ? pick("Type", "data-type", [["", "Every type"], ["order", "Ordering"], ["match", "Matching"], ["case", "Case study"]]) : ""}
              <div class="qset-two">
                ${pick("Questions", "data-which", [["all", "All of them"], ["new", "Not tried yet"], ["wrong", "Wrong last time"], ["flagged", "Saved for later"]])}
                ${pick("Order", "data-order", [["order", "In order"], ["shuffle", "Shuffled"]])}
              </div>
              <p class="small fail-text" data-msg role="status"></p>
              <button class="btn" data-start-study>Start studying</button>
            </section>
          </div>
          <div class="qset-results">
            <h3>Your results</h3>
            <div class="qset-doms" data-stats></div>
            <div class="table-wrap"><table data-history></table></div>
          </div>
          <p class="qset-about">${set.about}</p>
        </div>
      </details>`;
    }).join("");
    const panels = [...document.querySelectorAll(".qset")];
    // links such as exam.html?domain=2#study go to the study half of whichever set is open
    const opened = d => {
      panels.forEach(x => { if (x !== d) x.open = false; x.querySelector("[data-study]").removeAttribute("id"); });
      d.querySelector("[data-study]").id = "study"; store.set("exam:set", d.dataset.set);
    };
    panels.forEach(d => {
      d.addEventListener("toggle", () => { if (d.open) opened(d); });
      d.querySelector("summary").addEventListener("click", () => playIcon(d.querySelector(".qset-ic")));
    });
    const wanted = () => document.getElementById(location.hash.slice(1))?.closest?.(".qset");
    const first = wanted() || document.querySelector("#set-" + store.get("exam:set", SETS[0].id)) || panels[0];
    first.open = true; opened(first);
    const jump = () => { const d = wanted(); if (d) { d.open = true; document.getElementById(location.hash.slice(1)).scrollIntoView(); } };
    if (/^#(study|set-)/.test(location.hash)) requestAnimationFrame(jump);
    window.addEventListener("hashchange", jump);
    SETS.forEach(set => {
      const el = document.querySelector("#set-" + set.id), $ = q => el.querySelector(q);
      $("[data-start-exam]").onclick = () => {
        const size = +$("[data-size]").value, full = size >= Math.min(EXAM_SIZE, set.questions.length);
        let ids = pickExamIds(set, size);
        if ($("[data-mix]")?.checked) ids = mixIn(ids);
        begin({ mode: "exam", set: set.id, label: `${full ? "Full" : "Short"} exam, ${ids.length} questions`, ids, duration: ids.length * SEC_PER_Q, intro: true });
      };
      $("[data-start-study]").onclick = () => {
        const doms = [...el.querySelectorAll("[data-domain]:checked")].map(i => +i.value), which = $("[data-which]").value;
        let qs = set.questions.filter(q => doms.includes(q.domain));
        const type = $("[data-type]")?.value;
        if (type) qs = qs.filter(q => (q.caseOf ? "case" : q.type) === type);
        if (which === "new") qs = qs.filter(q => !qstat(q.id).n);
        if (which === "wrong") qs = qs.filter(q => qstat(q.id).n && !qstat(q.id).ok);
        if (which === "flagged") qs = qs.filter(q => qstat(q.id).flag);
        let ids = qs.map(q => q.id);
        if ($("[data-order]").value === "shuffle") ids = shuffleIds(ids);
        $("[data-msg]").textContent = ids.length ? "" : "No questions match. Pick more domains or another filter.";
        if (ids.length) begin({ mode: "study", set: set.id, label: "Study session", ids, duration: 0 });
      };
    });
  }
  const setName = id => (SETS.find(x => x.id === (id || SETS[0].id)) || SETS[0]).name;

  function renderStart() {
    const hist = store.get("exams", []);
    SETS.forEach(set => {
      const el = document.querySelector("#set-" + set.id);
      const tried = set.questions.filter(q => qstat(q.id).n).length;
      el.querySelector("[data-tried]").textContent = tried ? `${tried} of ${set.questions.length} tried` : `${set.questions.length} questions`;
      el.querySelector("[data-bar]").style.width = tried / set.questions.length * 100 + "%";
      el.querySelector("[data-stats]").innerHTML = [1, 2, 3, 4].map(d => {
        const qs = set.questions.filter(q => q.domain === d), t = qs.filter(q => qstat(q.id).n), right = t.filter(q => qstat(q.id).ok);
        return `<div><b>Domain ${d}</b><span>${DOMAINS[d]}</span><span class="bar"><span style="width:${t.length / qs.length * 100}%"></span></span><small>${t.length} of ${qs.length} tried${t.length ? `, ${Math.round(right.length / t.length * 100)}% right` : ""}</small></div>`;
      }).join("");
      // exams saved before sets existed have no set id and belong to the first set
      const mine = hist.filter(h => (h.set || SETS[0].id) === set.id);
      const best = mine.length ? Math.max(...mine.map(h => h.pct)) : null;
      el.querySelector("[data-best]").textContent = best === null ? "No exam yet" : `Best exam ${best}%`;
      el.querySelector("[data-history]").innerHTML = mine.length
        ? `<tr><th>Date</th><th>Exam</th><th class="right">Score</th><th class="right">Result</th></tr>` + mine.map(h => `<tr><td>${esc(h.date)}</td><td>${esc(h.label)}</td><td class="right">${h.pct}% · about ${h.scaled}</td><td class="right">${h.pass ? "<b>Pass</b>" : `<span class="fail">Not yet</span>`}</td></tr>`).join("")
        : `<tr><td class="muted">No exams taken with this set yet.</td></tr>`;
    });

    const cur = store.get("exam:current");
    const resume = document.querySelector("#sim-resume");
    resume.hidden = !cur;
    if (cur) resume.querySelector("span").textContent = `${setName(cur.set)}: ` + (cur.mode === "exam"
      ? `exam in progress, question ${cur.pos + 1} of ${cur.ids.length}, ${fmt(cur.duration - cur.elapsed)} left.`
      : `study session in progress, question ${cur.pos + 1} of ${cur.ids.length}.`);
  }

  // questions you haven't tried come first, so repeat exams stay new for as long as possible
  const freshFirst = qs => shuffle(qs).sort((a, b) => !!qstat(a.id).n - !!qstat(b.id).n);
  function pickExamIds(set, size) {
    if (size >= set.questions.length) return shuffleIds(set.questions.map(q => q.id));
    // exam guide weights, largest-remainder split so the total is exactly `size`
    const share = [1, 2, 3, 4].map(d => { const exact = size * WEIGHTS[d]; return { d, n: Math.floor(exact), r: exact % 1 }; });
    let left = size - share.reduce((t, x) => t + x.n, 0);
    share.slice().sort((a, b) => b.r - a.r).forEach(x => { if (left > 0) { x.n++; left--; } });
    return shuffle(share.flatMap(({ d, n }) => freshFirst(set.questions.filter(q => q.domain === d)).slice(0, n).map(q => q.id)));
  }

  // swap six questions for two ordering, two matching and one two-part case study, keeping the domain split
  function mixIn(ids) {
    const pool = SETS.find(x => x.mix).questions, d = shuffle([1, 2, 3, 4]);
    const take = (dom, type) => freshFirst(pool.filter(q => q.domain === dom && q.type === type)).slice(0, 1);
    const extra = [...pool.filter(q => q.caseOf && q.domain === d[0]), ...take(d[1], "order"), ...take(d[2], "order"), ...take(d[3], "match"), ...take(d[1], "match")];
    const keep = ids.slice();
    extra.forEach(x => { const i = keep.findIndex(id => BY_ID[id].domain === x.domain); keep.splice(i < 0 ? 0 : i, 1); });
    return shuffleIds([...keep, ...extra.map(q => q.id)]);
  }

  document.querySelector("#sim-resume-btn").onclick = () => { S = store.get("exam:current"); open(); };
  document.querySelector("#sim-discard").onclick = () => {
    if (!confirm("Discard the session in progress? Its answers will be lost.")) return;
    store.del("exam:current"); renderStart();
  };

  function begin(opts) {
    S = { ...opts, pos: 0, answers: {}, flags: {}, struck: {}, checked: {}, seen: {}, comments: {}, survey: {}, elapsed: 0, side: 300, view: opts.intro ? "intro" : "q", reviewFilter: "all", started: new Date().toISOString() };
    save(); open();
  }
  const save = () => { if (S && !S.done) store.set("exam:current", S); };

  // ---------- test-center layer ----------
  // Layout follows the official AWS Exam Demo (pearsonvue.com/us/en/aws.html, checked December 26, 2026)
  // and AWS's "During testing" page. Leave, Skip and everything in study mode are additions for practice.
  const ICON = {
    clock: `<circle cx="8" cy="8" r="6.3"/><path d="M8 4.2V8l2.6 1.6"/>`,
    stack: `<path d="M3 4.5h10M1.5 8h10M4.5 11.5h10"/>`,
    note: `<path d="M12.5 7V2.5h-10v11h5"/><path d="M5 5.5h5M5 8h3.5M9.5 13.8l.6-2.3 3.4-3.3 1.6 1.6-3.4 3.4z"/>`,
    flag: `<path class="fl" d="M4 2.8c2.7-1.5 4.8 1.4 8.6 0L11.8 9c-3.6 1.3-5.6-1.4-8.4 0z"/><path d="M4.2 2.4 2.6 14"/>`,
    help: `<circle cx="8" cy="8" r="6.3"/><path d="M6.2 6.4c0-2.3 3.7-2.2 3.7 0 0 1.5-1.9 1.4-1.9 3"/><path d="M8 11.6v.2"/>`,
    left: `<path d="M14 8H3M7 3.8 2.8 8 7 12.2" stroke-width="2.2"/>`,
    right: `<path d="M2 8h11M9 3.8 13.2 8 9 12.2" stroke-width="2.2"/>`,
    nav: `<circle cx="8" cy="8" r="6" stroke-dasharray="2.6 2"/><path d="m8 4.4 1.2 2.4L11.6 8l-2.4 1.2L8 11.6 6.8 9.2 4.4 8l2.4-1.2z" fill="currentColor"/>`,
    enter: `<path d="M2 8h7M6 4.6 9.4 8 6 11.4" stroke-width="2"/><path d="M13 3v10" stroke-width="2"/>`,
    end: `<path d="M1.5 8h7M5.6 4.8 8.8 8l-3.2 3.2" stroke-width="2"/><path d="M8 2.5h5.5v11H8"/>`,
    leave: `<path d="M5 3.5v9M10.5 3.5v9" stroke-width="2.4"/>`,
    strike: `<path d="M2 8h12"/><path d="M11.300 5C10.800 3.700 9.600 3 8 3 6.200 3 4.900 3.900 4.900 5.300c0 1 .600 1.700 1.700 2.100M4.600 10.800C5 12.200 6.300 13 8 13c1.900 0 3.200-.900 3.200-2.400 0-.300 0-.500-.100-.700"/>`,
    copy: `<rect x="5.500" y="5.500" width="8" height="8.500" rx="1.500"/><path d="M10.500 3.200c0-.700-.500-1.200-1.200-1.200H3.700C3 2 2.500 2.500 2.500 3.200v6.100c0 .700.500 1.200 1.200 1.200"/>`,
    grid: `<rect x="2.500" y="2.500" width="4.500" height="4.500" rx="1"/><rect x="9" y="2.500" width="4.500" height="4.500" rx="1"/><rect x="2.500" y="9" width="4.500" height="4.500" rx="1"/><rect x="9" y="9" width="4.500" height="4.500" rx="1"/>`,
    look: `<rect x="1.800" y="2.800" width="12.400" height="8.400" rx="1.500"/><path d="M5.500 13.800h5"/>`,
    close: `<path d="m4 4 8 8M12 4l-8 8" stroke-width="1.700"/>`,
    tick: `<path d="m3.200 8.400 3.200 3.200 6.400-7" stroke-width="2"/>`,
    full: `<path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" stroke-width="1.8"/>`
  };
  const ico = n => `<svg class="pi pi-${n}" viewBox="0 0 16 16" aria-hidden="true">${ICON[n]}</svg>`;
  // underline the access key, as the real buttons do
  const key = (t, k) => { const i = k ? t.indexOf(k) : -1; return i < 0 ? t : `${t.slice(0, i)}<u>${k}</u>${t.slice(i + 1)}`; };
  const tool = (act, icon, text, k, o = {}) => `<button class="pbtn ${o.cls || ""}" data-act="${act}"${k ? ` data-key="${k.toUpperCase()}"` : ""}${o.attr || ""}>${o.after ? "" : ico(icon)}<span>${key(text, k)}</span>${o.after ? ico(icon) : ""}</button>`;
  const flagBtn = (on, text) => tool("flag", "flag", text, "F", { cls: "pflag" + (on ? " on" : ""), attr: ` aria-pressed="${on}"` });
  // the real software has no cross-out tool, so the test center look only shows it in study mode
  const strikes = id => modern() || S.mode === "study" ? S.struck[id] || [] : [];
  const answered = id => (S.answers[id] || []).some(Boolean);
  // a choose-two question with one box ticked is still incomplete
  const complete = id => (S.answers[id] || []).filter(Boolean).length === BY_ID[id].pick;
  const status = id => complete(id) ? "Complete" : S.seen[id] || answered(id) ? "Incomplete" : "Unseen";

  function open() {
    ["seen", "comments", "survey"].forEach(k => S[k] = S[k] || {});   // sessions saved by the earlier version
    S.side = S.side || 300;
    layer = document.createElement("div");
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-label", S.mode === "exam" ? "Practice exam" : "Study session");
    document.body.appendChild(layer);
    document.body.classList.add("vue-open");
    clearInterval(tick);
    tick = setInterval(onTick, 1000);
    render();
  }
  function closeDialogs() { document.querySelectorAll("dialog.pdlg").forEach(d => d.remove()); }
  function close() {
    clearInterval(tick); closeDialogs(); layer?.remove(); layer = null; document.body.classList.remove("vue-open"); if (canFull) setFull(false); S = null; renderStart();
  }

  // navy message box. buttons: [label, access key, action]
  function dialog({ title, icon = "i", html, buttons, wide, note, light, onOpen }) {
    const d = document.createElement("dialog");
    d.className = "pdlg" + (wide ? " wide" : note ? " wide note" : light ? " wide light" : "");
    if (modern()) { d.classList.add("mod"); if (!title.includes("<")) title = title[0] + title.slice(1).toLowerCase(); }
    d.innerHTML = `<h2>${title}</h2><div class="pdlg-body">${icon ? `<span class="pdlg-ico ${icon === "!" ? "warn" : icon === "?" ? "ask" : ""}" aria-hidden="true">${icon}</span>` : ""}<div>${html}</div></div>
      <div class="pdlg-btns">${buttons.map(([l, k], i) => `<button data-i="${i}" data-key="${k}">${key(l, k)}</button>`).join("")}</div>`;
    document.body.appendChild(d);
    const press = i => { const fn = buttons[i][2]; const r = fn && fn(d); if (r !== false) d.remove(); };
    d.querySelectorAll(".pdlg-btns button").forEach(b => b.onclick = () => press(+b.dataset.i));
    d.addEventListener("cancel", e => { e.preventDefault(); press(buttons.length - 1); });
    d.addEventListener("keydown", e => {
      e.stopPropagation();
      if (e.metaKey || e.ctrlKey || (e.target.matches("textarea") && !e.altKey)) return;
      const i = buttons.findIndex(([, k]) => e.code === "Key" + k.toUpperCase());
      if (i >= 0) { e.preventDefault(); press(i); }
    });
    d.showModal();
    onOpen && onOpen(d);
    return d;
  }

  const timed = () => S.mode === "exam" ? S.duration - S.elapsed : S.elapsed;
  function onTick() {
    if (!S) return;
    const t = layer.querySelector("[data-timer]");
    if (S.view === "conduct" || S.view === "survey") {
      S.side--;
      if (t) t.textContent = fmt(S.side);
      if (S.side <= 0) {
        if (S.view === "survey") { S.view = "exit"; closeDialogs(); return render(); }
        S.side = 300; S.view = "intro"; closeDialogs(); save(); render();
        dialog({ title: "Time Expired", icon: "!", html: `<p>The five minutes for the code of conduct ran out. On exam day that ends the exam and you lose the fee. Here you're back at the start.</p>`, buttons: [["OK", "O"]] });
      }
      return;
    }
    if (S.view !== "q" && S.view !== "review") return;
    S.elapsed++;
    if (S.elapsed % 5 === 0) save();
    if (t) t.textContent = fmt(timed());
    if (S.mode !== "exam") return;
    const left = S.duration - S.elapsed;
    layer.querySelector(".ptime")?.classList.toggle("low", left <= 300);
    if (left <= 0) return finish(true);
    if (left <= 300 && !S.warned) {
      S.warned = true; save();
      dialog({ title: "Time Remaining", icon: "!", html: `<p>You have 5 minutes left in this exam.</p>`, buttons: [["OK", "O"]] });
    }
  }

  // modern header: leave on the left, "Question 3 of 20" in the middle, time on the right
  const mini = (act, icon, text, cls = "") => `<button class="mini ${cls}" data-act="${act}" title="${text}">${ico(icon)}<span class="vh">${text}</span></button>`;
  function modernBar(o) {
    const low = S.mode === "exam" && timed() <= 300;
    const [, n, of] = /(\d+) of (\d+)/.exec(o.count || "") || [];
    const place = n ? `<b>Question ${n}</b> of ${of}` : S.view === "results" ? "<b>Your results</b>" : S.view === "review" ? "<b>Review your answers</b>" : S.mode === "exam" ? "<b>Practice exam</b>" : "<b>Study session</b>";
    return `<header class="mbar">
      <div>${mini("quit", "close", S.view === "results" ? "Close" : "Leave and keep your place")}${mini("look", "look", "Switch to the test center look")}${canFull ? mini("full", "full", fullText(), "pfull") : ""}</div>
      <div class="mplace" aria-live="polite">${place}</div>
      <div>${o.time ? `<button type="button" data-hide="time" title="Hide or show the time" class="mtime ptime ${low ? "low" : ""} ${S.hideTime ? "off" : ""}">${ico("clock")}<span><b data-timer>${fmt(timed())}</b><small>${S.mode === "exam" ? " left" : ""}</small></span></button>` : ""}</div>
    </header>${n ? `<div class="mprog" aria-hidden="true"><i style="width:${n / of * 100}%"></i></div>` : ""}`;
  }
  function bar(o = {}) {
    if (modern()) return modernBar(o);
    const title = `${S.mode === "exam" ? "Practice Exam" : "Study Mode"} - AI Business Strategist (AIB-C01)`;
    const label = o.side || S.mode === "exam" ? "Time Remaining" : "Time Spent";
    return `<header class="pbar">
      <div class="ptitle">${title}<span> - Candidate Name</span></div>
      <div class="pmeta">
        ${o.time || o.side ? `<button type="button" data-hide="time" title="Hide or show the time" class="ptime ${!o.side && S.mode === "exam" && timed() <= 300 ? "low" : ""} ${S.hideTime ? "off" : ""}">${ico("clock")}<span>${label} <b data-timer>${fmt(o.side ? S.side : timed())}</b></span></button>` : ""}
        ${o.count ? `<button type="button" data-hide="count" title="Hide or show the question number" class="pcount ${S.hideCount ? "off" : ""}">${ico("stack")}<span>${o.count}</span></button>` : ""}
      </div>
    </header>`;
  }
  const SCHEMES = ["Black on Light Yellow", "Black on Salmon", "Black on White", "Black on Yellow", "Blue on White", "Blue on Yellow", "Light Yellow on Black", "White on Black", "White on Blue"];
  const scheme = () => store.get("vue:scheme", "");
  const paint = () => { layer.dataset.scheme = modern() ? "" : scheme().toLowerCase().replaceAll(" ", "-"); };
  const tools = (left = "", right = "") => modern() ? "" : `<div class="ptools"><div>${left}</div><div>${right}<select class="pscheme" aria-label="Color scheme"><option value="">Color Scheme</option>${SCHEMES.map(x => `<option ${x === scheme() ? "selected" : ""}>${x}</option>`).join("")}</select></div></div>`;
  // practice extra: the real exam always fills the screen (some phones don't support this, so the button hides there)
  const inFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const canFull = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  const fullText = () => inFull() ? "Exit Full Screen" : "Full Screen";
  const fullBtn = () => canFull ? tool("full", "full", fullText(), "u", { cls: "pfull" }) : "";
  function setFull(on) {
    if (on === inFull()) return;
    const el = document.documentElement;
    const p = on ? (el.requestFullscreen || el.webkitRequestFullscreen).call(el) : (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    p?.catch?.(() => { if (on && S) dialog({ title: "Full Screen", html: `<p>Your browser didn't allow full screen here. Use its own full screen command instead: F11 on Windows, or Control + Command + F on a Mac.</p>`, buttons: [["OK", "O"]] }); });
  }
  ["fullscreenchange", "webkitfullscreenchange"].forEach(n => document.addEventListener(n, () => {
    const t = layer?.querySelector(".pfull span"); if (t) t.innerHTML = key(fullText(), "u");
  }));
  const foot = (left = "", right = "") => modern() ? `<footer class="mfoot"><div>${left}</div><div>${right}</div></footer>` : `<footer class="pfoot"><div>${left}${fullBtn()}${tool("look", "look", "Modern Look", "", { cls: "plook" })}</div><div>${right}</div></footer>`;

  // change the look in the middle of an exam without losing your place
  function switchLook() {
    store.set("exam:look", modern() ? "vue" : "modern");
    document.querySelectorAll('[name="look"]').forEach(i => i.checked = modern() === (i.value === "modern"));
    save(); render();
  }
  function render() {
    if (!layer) return;
    layer.className = modern() ? "mex" : "vue";
    // the modern look leaves out the test center's opening and closing formalities
    if (modern() && (S.view === "conduct" || S.view === "ready")) S.view = "intro";
    if (modern() && (S.view === "survey" || S.view === "exit")) S.view = "results";
    const f = { intro: renderIntro, conduct: renderConduct, ready: renderReady, review: renderReview, survey: renderSurvey, exit: renderExit, results: renderResults }[S.view];
    (f || renderQuestion)();
  }

  // ---------- before the exam ----------
  function renderIntro() {
    const m = Math.round(S.duration / 60);
    if (modern()) {
      layer.innerHTML = bar() + `<main class="pbody"><div class="mcol mintro">
          <h1>${S.ids.length} questions, ${m} minutes</h1>
          <p class="lede">${esc(setName(S.set))}. The clock starts when you select Start.</p>
          <ul>
            <li>${ico("flag")}<span><b>Flag</b> a question to come back to it before you finish.</span></li>
            <li>${ico("strike")}<span><b>Cross out</b> answers you’ve ruled out. It doesn’t change your score.</span></li>
            <li>${ico("grid")}<span><b>All questions</b> shows what’s left and lets you jump anywhere.</span></li>
          </ul>
          <p>If a question has several answers, all of them must be right. Wrong answers cost nothing, so answer everything.</p>
        </div></main>` + foot("", tool("begin", "right", "Start", "", { after: 1, cls: "main" }));
      return wire();
    }
    layer.innerHTML = bar() + tools() + `<main class="pbody"><div class="ptext">
        <h1>Welcome</h1>
        <table class="pinfo">
          <tr><th>Candidate</th><td>Candidate Name</td></tr>
          <tr><th>Exam</th><td>AI Business Strategist (AIB-C01), practice</td></tr>
          <tr><th>Question set</th><td>${esc(setName(S.set))}</td></tr>
          <tr><th>Questions</th><td>${S.ids.length}</td></tr>
          <tr><th>Exam time</th><td>${m} minutes</td></tr>
        </table>
        <p>Each question has one correct answer unless it tells you to choose more. A question with several answers, steps or matches only scores when all of them are right. Wrong answers cost nothing, so answer every question.</p>
        <p>Your exam time does not start until you have accepted the code of conduct and confirmed that you are ready.</p>
        <p>Select <b>Next</b> to continue.</p>
      </div></main>` + foot(tool("quit", "leave", "Leave", "L"), tool("skip", "enter", "Skip to Question 1", "S") + tool("conduct", "right", "Next", "N", { after: 1 }));
    wire();
  }
  function renderConduct() {
    layer.innerHTML = bar({ side: 1 }) + tools() + `<main class="pbody"><div class="ptext">
        <h1>Candidate Code of Conduct</h1>
        <p>On exam day you have five minutes to read the real agreement. If you decline it, or the time runs out, the exam ends and the fee is not refunded. This is a short practice version in our own words.</p>
        <ul>
          <li>I will take this exam alone, without notes, phones or help from anyone.</li>
          <li>I will not copy, photograph or share any question or answer, now or afterwards.</li>
          <li>I will stay in view of the camera and will not leave my seat until the exam is over.</li>
          <li>I understand that breaking these rules can cancel my result.</li>
        </ul>
        <p><b>Do you accept these terms?</b></p>
        <label class="popt"><input type="radio" name="agree" value="y"><span></span><span>Yes, I accept</span></label>
        <label class="popt"><input type="radio" name="agree" value="n"><span></span><span>No, I do not accept</span></label>
      </div></main>` + foot("", tool("intro", "left", "Previous", "P") + tool("agree", "right", "Next", "N", { after: 1 }));
    wire();
  }
  function agree() {
    const v = layer.querySelector("[name=agree]:checked")?.value;
    if (!v) return dialog({ title: "Answer Required", html: `<p>Select an answer before you continue.</p>`, buttons: [["OK", "O"]] });
    if (v === "n") return dialog({ title: "Terms Declined", icon: "!", html: `<p>On exam day this ends the exam with no refund.</p><p>Leave the practice exam?</p>`, buttons: [["Yes", "Y", () => { store.del("exam:current"); S.done = true; close(); return false; }], ["No", "N"]] });
S.view = "ready"; save(); render();
  }
  function renderReady() {
    layer.innerHTML = bar() + tools() + `<main class="pbody"><div class="ptext">
        <h1>You are about to begin the exam</h1>
        <p>You have ${Math.round(S.duration / 60)} minutes for ${S.ids.length} questions. The clock starts with the first question.</p>
        <p>Select <b>Next</b> to see the first question.</p>
      </div></main>` + foot("", tool("begin", "right", "Next", "N", { after: 1 }));
    wire();
  }
  function startQuestions() { S.view = "q"; save(); render(); }

  // ---------- questions ----------
  function stemHtml(q) {
    const c = q.caseOf;
    return (c ? `<p><b>Case Study - ${c.of} Questions</b></p>${c.text.map(t => `<p>${esc(t)}</p>`).join("")}<p class="vcase"><b>Question ${c.n} of ${c.of}</b></p>` : "") + q.stem.map(b => b.p ? `<p>${esc(b.p)}</p>` : `<ul>${b.ul.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`).join("");
  }

  // ordering and matching: a bulleted list of options, then one drop-down per box
  function slotsHtml(q, chosen, showKey) {
    const list = Object.entries(q.options);
    return `<ul class="vlist">${list.map(([L, t]) => { const out = !showKey && (S.struck[q.id] || []).includes(L); return modern() ? `<li data-letter="${L}"${out ? ` class="struck"` : ""}><span class="vtext">${esc(t)}</span>${showKey ? "" : strikeBtn(L, out, t)}</li>` : `<li>${esc(t)}</li>`; }).join("")}</ul><div class="vslots">` + q.prompts.map((p, i) => {
      const a = chosen[i] || "", right = a === q.answer[i];
      const sel = `<select data-slot="${i}" aria-label="${esc(p || "Position " + (i + 1))}" ${showKey ? "disabled" : ""}><option value="">Select...</option>${list.map(([L, t]) => `<option value="${L}" ${L === a ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
      const label = p ? `<span>${esc(p)}</span>` : "";
      const note = showKey ? `<div class="vnote">${right ? "<b>Correct.</b>" : `<b>Correct answer: ${esc(q.options[q.answer[i]])}.</b>`} ${esc(q.slotWhy[i])}</div>` : "";
      return `<div class="vslot${showKey ? right ? " right" : " wrong" : ""}">${q.after ? sel + label : label + sel}${note}</div>`;
    }).join("") + `</div>`;
  }

  const strikeBtn = (L, on, t) => `<button type="button" class="mstrike" data-strike="${L}" aria-pressed="${on}" title="${on ? "Bring back" : "Cross out"}" aria-label="Cross out ${esc(t)}">${ico("strike")}</button>`;
  function modernQuestion(q, { chosen, struck, showKey, past, study, multi, explain, prev, last }) {
    const id = q.id;
    const flagged = study ? !!qstat(id).flag : !!S.flags[id];
    const opts = slots(q) ? slotsHtml(q, chosen, showKey) : `<div class="vopts" role="${multi ? "group" : "radiogroup"}" aria-label="Answers">` + Object.entries(q.options).map(([L, t]) => {
      const sel = chosen.includes(L), right = q.answer.includes(L), out = struck.includes(L) && !showKey;
      const note = showKey ? `<div class="vnote">${right ? `<b>Correct answer${sel ? ", and yours" : ""}.</b>` : `${sel ? "<b>Your answer.</b> " : ""}${esc(q.whyNot[L] || "")}`}</div>` : "";
      return `<div class="vopt mopt${out ? " struck" : ""}${showKey ? right ? " right" : sel ? " wrong" : "" : ""}" data-letter="${L}">
          <label><input type="${multi ? "checkbox" : "radio"}" name="opt" value="${L}" ${sel ? "checked" : ""} ${showKey ? "disabled" : ""}><span class="vletter">${L}</span><span class="vtext">${esc(t)}${note}</span></label>
          ${showKey ? "" : strikeBtn(L, out, t)}</div>`;
    }).join("") + `</div>`;
    const waiting = study && !past && !S.checked[id];
    const next = waiting ? tool("check", "tick", "Check answer", "", { cls: "main", attr: complete(id) ? "" : " disabled" })
      : past ? last ? "" : tool("next", "right", "Next", "", { after: 1, cls: "main" })
      : tool("next", "right", last ? study ? "See summary" : "Review answers" : "Next", "", { after: 1, cls: "main" });
    const middle = past ? tool("results", "left", "Results", "") : tool("nav", "grid", "All questions", "", { cls: "mall" });
    const fresh = layer._last !== id; layer._last = id;
    layer.innerHTML = bar({ time: !past, count: `Question ${S.pos + 1} of ${S.ids.length}` }) + `<main class="pbody" tabindex="-1"><div class="mcol mq${fresh ? " in" : ""}">
        <div class="mhead"><span>${past || study ? `Domain ${q.domain}: ${DOMAINS[q.domain]}` : ""}${study && !past ? ` · <span data-tally>${tally()}</span>` : ""}</span>${past ? `<div>${promptBtn()}</div>` : `<div>
          ${promptBtn()}
          ${tool("comment", "note", S.comments[id] ? "Edit note" : "Add note", "", { cls: S.comments[id] ? "on" : "" })}
          ${tool("flag", "flag", flagged ? "Flagged" : "Flag", "", { cls: "pflag" + (flagged ? " on" : ""), attr: ` aria-pressed="${flagged}"` })}</div>`}</div>
        <div class="vstem">${stemHtml(q)}</div>
        ${multi ? `<p class="mpick">Choose ${(WORD[q.pick] || q.pick).toString().toLowerCase()}.</p>` : ""}
        ${opts}
        ${explain}
      </div></main><footer class="mfoot"><div>${prev}</div><div>${middle}</div><div>${next}</div></footer>`;
    wire();
  }

  // sets with a Skill Builder reference (Summit Test Bank, Matthew Purcell's set) add a diagram, what the course says, and links
  const newTab = (url, t) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(t)}</a>`;
  function groundHtml(q) {
    if (!q.says) return "";
    const task = q.src || q.task, c = SUMMIT_COURSES[task];
    return `<figure class="dg">${q.diagram}<figcaption><b>${esc(q.takeaway)}</b></figcaption></figure>
        <div class="vsource"><p><b>What Skill Builder teaches.</b> ${esc(q.says)}</p>
        <p>Course ${task}: ${newTab(c.url, c.title)}, section “${esc(q.section)}”.</p>
        ${q.docs ? `<p>More from AWS: ${q.docs.map(([t, u]) => newTab(u, t)).join(", ")}.</p>` : ""}</div>`;
  }

  function renderQuestion() {
    if (layer.className !== (modern() ? "mex" : "vue")) return render();
    const id = S.ids[S.pos], q = BY_ID[id];
    const past = S.view === "answers", study = S.mode === "study";
    if (!past && !S.seen[id]) { S.seen[id] = 1; save(); }
    const chosen = S.answers[id] || [], struck = strikes(id);
    const showKey = (study && S.checked[id]) || past;
    const multi = q.type === "multi";
    const opts = slots(q) ? "" : Object.entries(q.options).map(([L, t]) => {
      const sel = chosen.includes(L), right = q.answer.includes(L);
      let cls = "popt vopt" + (struck.includes(L) && !showKey ? " struck" : "");
      if (showKey) cls += right ? " right" : sel ? " wrong" : "";
      const note = showKey ? `<div class="vnote">${right ? `<b>Correct answer.</b>` : `${sel ? "<b>Your answer.</b> " : ""}${esc(q.whyNot[L] || "")}`}</div>` : "";
      return `<label class="${cls}" data-letter="${L}">
        <input type="${multi ? "checkbox" : "radio"}" name="opt" value="${L}" ${sel ? "checked" : ""} ${showKey ? "disabled" : ""}>
        <span class="vletter">${L}.</span><span class="vtext">${esc(t)}${note}</span></label>`;
    }).join("");
    const ok = isRight(chosen, q);
    const lesson = LESSONS[q.task];
    const explain = showKey ? `<div class="vexplain">
        <p class="vverdict ${ok ? "good" : "bad"}">${!answered(id) ? "Not answered." : ok ? "Correct." : "Not quite."} ${slots(q) ? (ok ? "" : "The right choices are shown beside each box.") : `The answer is ${q.answer.join(", ")}.`}</p>
        ${slots(q) && Object.keys(q.whyNot).length ? Object.entries(q.whyNot).map(([L, t]) => `<p><b>Not used: ${esc(q.options[L])}.</b> ${esc(t)}</p>`).join("") : ""}
        <p>${esc(q.why)}</p>
        ${q.plain ? `<details class="vext" open><summary>Extended explanation</summary><p>${esc(q.plain)}</p>${groundHtml(q)}</details>` : groundHtml(q)}
        ${S.comments[id] ? `<p><b>Your comment:</b> ${esc(S.comments[id])}</p>` : ""}
        <p>Exam guide task ${q.task}${q.skill ? `, skill ${q.skill}` : ""}.${lesson ? ` <a href="${root}${lesson.href}" target="_blank" rel="noopener">Open lesson ${q.task}</a>` : ""}</p>
      </div>` : "";

    const list = past ? answerList() : S.walk || S.ids, idx = past ? list.indexOf(id) : S.walk ? S.walk.indexOf(id) : S.pos;
    const more = idx < list.length - 1;
    if (modern()) return modernQuestion(q, { chosen, struck, showKey, past, study, multi, explain, prev: idx > 0 ? tool("prev", "left", "Previous", "") : "", last: !more });
    let top, bottom;
    const info = t => `<span class="pinfo-text">${t}</span>`;
    const prev = idx > 0 ? tool("prev", "left", "Previous", "P") : "";
    const next = tool("next", "right", "Next", "N", { after: 1 });
    if (past) {
      top = tools(promptBtn() + info(`Domain ${q.domain}: ${DOMAINS[q.domain]}`), info(S.reviewFilter === "wrong" ? "Questions you missed" : "All questions"));
      bottom = foot(tool("results", "enter", "Score Report", "S"), prev + (idx < list.length - 1 ? next : ""));
    } else {
      const comment = tool("comment", "note", "Comment", "m", { cls: S.comments[id] ? "on" : "" });
      top = study
        ? tools(comment + promptBtn() + info(`Domain ${q.domain} · <span data-tally>${tally()}</span>`), flagBtn(!!qstat(id).flag, qstat(id).flag ? "Saved for Later" : "Flag to Study Later"))
        : tools(comment + promptBtn(), flagBtn(!!S.flags[id], "Flag for Review"));
      const left = (study ? tool("help", "help", "Help", "H") + tool("end", "end", "End Session", "E") : S.reviewed ? tool("review", "enter", "Review Screen", "S") : "") + tool("quit", "leave", "Leave", "L");
      bottom = foot(left, prev + (study ? tool("nav", "nav", "Navigator", "v") : "") + (study && !S.checked[id] ? tool("check", "enter", "Check Answer", "k", { attr: !complete(id) ? " disabled" : "" }) : next));
    }
    layer.innerHTML = bar({ time: !past, count: `Question ${S.pos + 1} of ${S.ids.length}` }) + top + `<main class="pbody" tabindex="-1"><div class="pq">
        <div class="vstem">${stemHtml(q)}</div>
        ${multi && !/\((Choose|Select) /.test(JSON.stringify(q.stem)) ? `<p>(Select ${WORD[q.pick] || q.pick}.)</p>` : ""}
        ${slots(q) ? slotsHtml(q, chosen, showKey) : `<div class="vopts" role="${multi ? "group" : "radiogroup"}">${opts}</div>`}
        ${explain}
      </div></main>` + bottom;
    wire();
  }

  function tally() {
    const done = S.ids.filter(i => S.checked[i]);
    const right = done.filter(i => isRight(S.answers[i], BY_ID[i]));
    return `${right.length} of ${done.length} right`;
  }

  // ---------- "Copy prompt": a ready-made prompt that asks Claude Code to explain the question ----------
  function promptFor(q) {
    const chosen = S.answers[q.id] || [], num = (WORD[q.pick] || String(q.pick)).toLowerCase(), box = slots(q);
    const blocks = q.stem.map(b => b.p || b.ul.map(x => "- " + x).join("\n"));
    const c = q.caseOf;
    const question = (c ? [`(Case study, question ${c.n} of ${c.of})`, ...c.text] : []).concat(blocks).join("\n\n");
    const label = i => q.type === "match" ? q.prompts[i] : q.after ? `Position ${i + 1}${q.prompts[i] ? ` (${q.prompts[i].toLowerCase()})` : ""}` : `Step ${i + 1}`;
    const lines = a => q.prompts.map((_, i) => `- ${label(i)}: ${a[i] ? q.options[a[i]] : "not answered"}`).join("\n");
    const kind = box ? q.type === "order" ? `choose ${num} and put them in order` : "match one to each item" : `choose ${num}`;
    const mine = !answered(q.id) ? "MY ANSWER: not answered" : box ? `MY ANSWER\n${lines(chosen)}` : `MY ANSWER: ${chosen.slice().sort().join(", ")}`;
    const key = box ? `ANSWER KEY\n${lines(q.answer)}` : `ANSWER KEY: ${q.answer.join(", ")}`;
    const first = q.type === "order" ? "Correct answer: the steps in the right order, and one sentence on what decides the order."
      : q.type === "match" ? "Correct answer: each item with its match, and one sentence on the idea that separates them."
      : q.pick > 1 ? "Correct answer: the letters and one sentence on why they win together." : "Correct answer: the letter and one sentence on why it wins.";
    const each = q.type === "order" ? "Every option: a table with the option, what it means in plain words, where it belongs, and why it comes there. If an option isn't used, say why and when it WOULD be the right choice."
      : q.type === "match" ? "Every item and option: a table with the item, its correct match, what that match means in plain words, and why it fits better than the others. If an option isn't used, say why and when it WOULD be the right choice."
      : "Every option: a table with the option, what it means in plain words, right or wrong, and why. For each wrong one, say when it WOULD be the right choice.";
    return `I'm studying for the AWS Certified AI Business Strategist exam (AIB-C01).
Explain this practice question to me. Just answer here: don't create or change any files.

QUESTION
${question}
${q.type === "match" ? `\nITEMS TO MATCH\n${q.prompts.map(p => "- " + p).join("\n")}\n` : ""}
OPTIONS (${kind})
${Object.entries(q.options).map(([L, t]) => (box ? "- " : L + ". ") + t).join("\n")}

${mine}${box ? "\n" : ""}
${key}${box ? "\n" : ""}
EXAM TOPIC: Domain ${q.domain}, ${DOMAINS[q.domain]}, task ${q.task}
${q.says ? `AWS SKILL BUILDER COURSE: ${SUMMIT_COURSES[q.src || q.task].title}, section "${q.section}"
` : ""}
Work out the answer yourself before you rely on the answer key. If you disagree with the key, say so clearly and explain why.

Then reply in this order, in plain language:
1. ${first}
2. What the question is really asking: the situation in one or two sentences, and the words in it that point to the answer.
3. ${each}
4. My mistake: why my answer was tempting and what I missed. Skip this if I was right or haven't answered.
5. Remember this: one short rule I can use on similar questions, plus a small text diagram if it makes the idea clearer.

Explain any technical term the first time you use it. Keep it under 400 words.
`;
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
    // older browsers, or a page that isn't on a secure address
    const t = document.createElement("textarea");
    t.value = text; t.style.cssText = "position:fixed;top:0;opacity:0"; t.readOnly = true;
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch {}
    t.remove(); return ok;
  }
  const promptBtn = () => tool("prompt", "copy", modern() ? "Copy prompt" : "Copy Prompt", "", { cls: "pcopy", attr: ` title="Copy a prompt that asks Claude Code to explain this question. It includes the answer."` });
  async function copyPrompt(b) {
    const text = promptFor(BY_ID[S.ids[S.pos]]);
    if (await copyText(text)) {
      const span = b.querySelector("span"), was = modern() ? "Copy prompt" : "Copy Prompt";
      span.textContent = "Copied"; b.classList.add("copied"); span.setAttribute("role", "status");
      clearTimeout(b._t); b._t = setTimeout(() => { span.textContent = was; b.classList.remove("copied"); span.removeAttribute("role"); }, 2000);
      return;
    }
    dialog({ title: "Copy Prompt", icon: "", wide: true, html: `<p>Your browser didn't allow copying. Select the text and copy it yourself.</p><textarea rows="10" readonly aria-label="Prompt">${esc(text)}</textarea>`, buttons: [["Close", "C"]], onOpen: d => d.querySelector("textarea").select() });
  }

  function comment() {
    const id = S.ids[S.pos];
    dialog({
      title: `${ico("note")} Comment`, icon: "", note: true,
      html: `<textarea rows="6" aria-label="Comment on question ${S.pos + 1}" placeholder="${S.mode === "exam" ? "The clock keeps running while you type." : "A note to yourself about this question."}">${esc(S.comments[id] || "")}</textarea>`,
      buttons: [["Save", "S", d => { const v = d.querySelector("textarea").value.trim(); if (v) S.comments[id] = v; else delete S.comments[id]; save(); layer.querySelector('[data-act="comment"]')?.classList.toggle("on", !!v); if (modern()) renderQuestion(); }], ["Cancel", "C"]],
      onOpen: d => d.querySelector("textarea").focus()
    });
  }
  function help() {
    const study = S.mode === "study";
    dialog({
      title: "Help", icon: "", wide: true,
      html: `<ul>
          <li>Select an answer with the mouse, or press its letter.</li>
          <li><b>Next</b> and <b>Previous</b> move one question at a time (N and P, or the arrow keys).</li>
          <li><b>Flag</b> marks a question to come back to (G). <b>Comment</b> saves a note about it.</li>
          <li><b>Navigator</b> lists every question with its status (V).</li>
          ${study ? `<li><b>Check Answer</b> shows the explanation (K or Enter). Right-click or long-press an answer to cross it out.</li>` : `<li>After the last question the review screen opens. End the exam from there.</li>`}
          <li><b>Full Screen</b> hides the rest of your screen, as in the real exam. Press Esc to come back.</li>
          <li><b>Leave</b> closes this window and keeps your place. It's only here for practice: the real exam can't be paused.</li>
        </ul>`,
      buttons: [["Close", "C"]]
    });
  }
  // numbered tiles, used by "All questions" and by the modern review screen
  const tile = (id, i, attr) => {
    const done = complete(id), fl = S.mode === "study" ? qstat(id).flag : S.flags[id];
    return `<button class="mtile${done ? " done" : ""}${i === S.pos && S.view === "q" ? " cur" : ""}" ${attr}="${i}" aria-label="Question ${i + 1}, ${done ? "answered" : "not answered"}${fl ? ", flagged" : ""}">${i + 1}${fl ? ico("flag") : ""}</button>`;
  };
  const legend = `<p class="mlegend"><span><i class="done"></i>Answered</span><span><i></i>Not answered</span><span>${ico("flag")}Flagged</span></p>`;
  function modernNavigator() {
    dialog({
      title: "All questions", icon: "", wide: true,
      html: `${legend}<div class="mtiles">${S.ids.map((id, i) => tile(id, i, "data-n")).join("")}</div>`,
      buttons: [S.mode === "exam" ? ["Review and finish", "R", () => toReview()] : ["End session", "E", () => { setTimeout(() => ACT.end()); }], ["Close", "C"]],
      onOpen: d => {
        d.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { d.remove(); S.walk = null; S.pos = +b.dataset.n; save(); renderQuestion(); });
        d.querySelector(".cur")?.focus();
      }
    });
  }
  function navigator_() {
    if (modern()) return modernNavigator();
    const open_ = S.ids.filter(id => !complete(id)).length;
    dialog({
      title: `Navigator <small>- select a question to go to it</small>`, icon: "", wide: true,
      html: `<div class="pnav" tabindex="0"><table><thead><tr><th>Question #</th><th>Status</th><th>Flagged for Review</th><th>Comment</th></tr></thead><tbody>
          ${S.ids.map((id, i) => { const s = status(id), fl = S.mode === "study" ? qstat(id).flag : S.flags[id]; return `<tr class="${i === S.pos ? "cur" : ""}" data-n="${i}"><td><button>Question ${i + 1}</button></td><td class="st">${s === "Complete" ? "" : s}</td><td>${fl ? ico("flag") : ""}</td><td>${S.comments[id] ? ico("note") : ""}</td></tr>`; }).join("")}
        </tbody></table></div><p>${open_} Unseen/Incomplete</p>`,
      buttons: [["Close", "C"]],
      onOpen: d => {
        d.querySelectorAll("[data-n]").forEach(r => r.onclick = () => { d.remove(); S.walk = null; S.pos = +r.dataset.n; save(); renderQuestion(); });
        const box = d.querySelector(".pnav"), cur = d.querySelector(".cur"); box.scrollTop = cur.offsetTop - 90; cur.querySelector("button").focus({ preventScroll: true });
      }
    });
  }

  // ---------- item review screen ----------
  function renderReview() {
    S.reviewed = true; save();
    const f = S.reviewFilter;
    const all = S.ids.map((id, i) => ({ id, i, st: complete(id) ? "Complete" : "Incomplete", flag: !!S.flags[id] }));
    const pick = { all: () => true, incomplete: x => x.st === "Incomplete", flagged: x => x.flag };
    const show = all.filter(pick[f]), n = k => all.filter(pick[k]).length;
    const tabs = [["all", "All", "", "A"], ["incomplete", "Incomplete", "Questions without a full answer", "I"], ["flagged", "Flagged", "Questions you flagged for review", "F"]];
    const cur = tabs.find(t => t[0] === f);
    if (modern()) {
      const un = n("incomplete"), fl = n("flagged");
      layer.innerHTML = bar({ time: 1 }) + `<main class="pbody"><div class="mcol mreview">
          <h1>${un ? `${un} question${un === 1 ? "" : "s"} still to answer` : "Every question is answered"}</h1>
          <p class="lede">${fl ? `You flagged ${fl}. ` : ""}Select a number to go back to it, or finish the exam to see your score.</p>
          <div class="mfilter" role="tablist" aria-label="Show">${[["all", "All"], ["incomplete", "Not answered"], ["flagged", "Flagged"]].map(([k, l]) => `<button role="tab" aria-selected="${k === f}" data-filter="${k}">${l} <span>${n(k)}</span></button>`).join("")}</div>
          <div class="mtiles">${show.map(x => tile(x.id, x.i, "data-go")).join("") || `<p>${f === "flagged" ? "You haven’t flagged any questions." : "Nothing left to answer."}</p>`}</div>
          ${legend}
        </div></main>` + foot(show.length ? tool("walk", "right", { all: "Go through all", incomplete: "Go through unanswered", flagged: "Go through flagged" }[f], "") : "", tool("end", "tick", "Finish exam", "", { cls: "main" }));
      layer._show = show.map(x => x.id);
      return wire();
    }
    layer.innerHTML = bar({ time: 1 }) + tools(tool("instructions", "note", "Instructions", "t")) + `<main class="pbody prev-screen"><div>
        <div class="prev-head"><h1>Review</h1><button class="pteal" data-act="walk" data-key="${cur[3]}" ${show.length ? "" : "disabled"}>Review ${key(cur[1], cur[3])}</button></div>
        <div class="ptabs" role="tablist">${tabs.map(([k, l, tip]) => `<button role="tab" aria-selected="${k === f}" data-filter="${k}" ${tip ? `title="${tip}"` : ""}>${l} (${n(k)})${tip ? ` <span class="inf" aria-hidden="true">i</span>` : ""}</button>`).join("")}</div>
        <div class="ptable"><table><thead><tr><th>Question</th><th>Title</th><th>Status</th><th>Flagged</th><th><span class="vh">Open</span></th></tr></thead><tbody>
          ${show.map(x => `<tr><td>${x.i + 1}</td><td>Question</td><td><span class="pill ${x.st.toLowerCase()}">${x.st}</span></td><td>${x.flag ? `Yes ${ico("flag")}` : "No"}</td><td><button class="plink" data-go="${x.i}" aria-label="Review question ${x.i + 1}">Review</button></td></tr>`).join("") || `<tr><td colspan="5">No questions here.</td></tr>`}
        </tbody></table></div>
      </div></main>` + foot(tool("end", "end", "End Review", "E") + tool("quit", "leave", "Leave", "L"));
    layer.dataset.show = "";
    layer._show = show.map(x => x.id);
    wire();
  }
  const instructions = () => dialog({ title: "Instructions", icon: "", light: true, html: `<p>This screen sums up your answers. Use the tabs to see:</p><ol><li>every question</li><li>questions that are incomplete</li><li>questions you flagged for review</li></ol><p>The button at the top right goes through the questions in the open tab. <b>Review</b> beside a question opens just that one.</p>`, buttons: [["Close", "C"]] });

  function score() {
    const per = {};
    let right = 0;
    S.ids.forEach(id => {
      const q = BY_ID[id], ok = isRight(S.answers[id], q);
      per[q.domain] = per[q.domain] || { n: 0, ok: 0 }; per[q.domain].n++; if (ok) { per[q.domain].ok++; right++; }
    });
    const pct = Math.round(right / S.ids.length * 100);
    const scaled = Math.round(100 + 900 * right / S.ids.length);
    return { right, pct, scaled, pass: scaled >= 700, per };
  }

  function askEnd() {
    const un = S.ids.filter(id => !complete(id)).length;
    if (modern()) return dialog({ title: "Finish the exam?", icon: "", html: `<p>${un ? `${un} question${un === 1 ? " is" : "s are"} not answered and will count as wrong. ` : ""}You can’t change your answers after this.</p>`, buttons: [["Finish exam", "F", () => finish(false)], ["Keep going", "K"]] });
    dialog({ title: "End Review", icon: "!", html: `<p>You have chosen to end this review${un ? `, but have ${un} incomplete question${un === 1 ? "" : "s"}` : ""}. If you select Yes, you will NOT be able to return to it.</p><p>Are you sure you want to end this review?</p>`, buttons: [["Yes", "Y", () => un ? confirmEnd(un) : finish(false)], ["No", "N"]] });
  }
  // the real software asks twice when questions are unanswered
  function confirmEnd(un) {
    dialog({ title: "End Review Confirmation", icon: "!", html: `<p>Please confirm. If you select Yes, you will NOT be able to come back and answer the ${un} question${un === 1 ? "" : "s"} you have not completed.</p><p>Are you sure you want to end this review?</p>`, buttons: [["Yes", "Y", () => finish(false)], ["No", "N"]] });
  }

  function finish(timeUp) {
    if (S.done) return;
    closeDialogs();
    S.done = true;   // stops the session being saved again
    S.ids.forEach(id => {
      if (S.mode === "exam" || S.checked[id]) setQstat(id, { n: (qstat(id).n || 0) + 1, ok: isRight(S.answers[id], BY_ID[id]) });
    });
    if (S.mode === "exam") {
      const r = score();
      const date = new Date().toISOString().slice(0, 10);
      const hist = store.get("exams", []);
      hist.unshift({ date, set: S.set || SETS[0].id, label: S.label, pct: r.pct, scaled: r.scaled, pass: r.pass });
      store.set("exams", hist.slice(0, 50));
      const weak = Object.entries(r.per).filter(([, v]) => v.ok / v.n < 0.7).map(([d]) => "Domain " + d).join(", ");
      const log = store.get("practice", []);
      log.unshift({ date, set: `${setName(S.set)}: ${S.label}`, score: `${r.pct}% (about ${r.scaled})`, weak: weak || "None below 70%" });
      store.set("practice", log);
    }
    store.del("exam:current");
    S.timeUp = !!timeUp; S.side = 300; S.view = S.mode === "exam" ? "survey" : "results"; render();
    if (timeUp) dialog({ title: "Time Expired", icon: "!", html: `<p>Your exam time has run out. Your answers have been submitted, and anything unanswered counts as wrong.</p>`, buttons: [["OK", "O"]] });
  }

  // ---------- after the exam ----------
  const SURVEY = [
    ["ready", "How ready did you feel for this exam?", ["Not ready", "Somewhat ready", "Ready", "Very ready"]],
    ["hard", "Which domain felt hardest?", [1, 2, 3, 4].map(d => `Domain ${d}: ${DOMAINS[d]}`)],
    ["time", "How was the time?", ["Too short", "About right", "More than I needed"]]
  ];
  function renderSurvey() {
    layer.innerHTML = bar({ side: 1 }) + tools() + `<main class="pbody"><div class="ptext">
        <h1>Survey</h1>
        <p>The exam is over. As on exam day, you have five minutes for a few optional questions. They don't affect your score, and your answers here stay in this browser.</p>
        ${SURVEY.map(([k, t, o]) => `<fieldset class="psurvey"><legend>${t}</legend>${o.map((x, i) => `<label class="popt"><input type="radio" name="${k}" value="${i}" ${S.survey[k] === i ? "checked" : ""}><span></span><span>${x}</span></label>`).join("")}</fieldset>`).join("")}
      </div></main>` + foot("", tool("exit", "right", "Next", "N", { after: 1 }));
    layer.querySelectorAll(".psurvey input").forEach(i => i.onchange = () => { S.survey[i.name] = +i.value; });
    wire();
  }
  function renderExit() {
    layer.innerHTML = bar() + tools() + `<main class="pbody"><div class="ptext">
        <h1>Thank you</h1>
        <p>You have finished the exam and your answers have been submitted.</p>
        <p>On exam day you may not see a result here. AWS posts it to your certification account, normally within five business days, and beta exams can take much longer.</p>
        <p>In practice you don't have to wait. Select <b>End Exam</b> to see your score report.</p>
      </div></main>` + foot(tool("results", "end", "End Exam", "E"));
    wire();
  }

  function renderResults() {
    const r = score();
    if (S.mode === "study") {
      const done = S.ids.filter(i => S.checked[i]);
      const right = done.filter(i => isRight(S.answers[i], BY_ID[i])).length;
      layer.innerHTML = bar() + tools() + `<main class="pbody"><div class="ptext">
          <h1>${right} of ${done.length} right</h1>
          <p>You answered ${done.length} of the ${S.ids.length} questions in this session, in ${fmt(S.elapsed)}. Missed questions are kept, so you can study just those next time with “Only ones I got wrong”.</p>
        </div></main>` + foot("", tool("quit", "end", "Close", "C"));
      return wire();
    }
    const share = d => r.per[d].ok / r.per[d].n;
    const rows = Object.keys(r.per).sort().map(d => {
      const v = r.per[d], p = Math.round(share(d) * 100);
      return `<div class="vdom"><div><b>Domain ${d}</b> ${DOMAINS[d]}</div><div class="vdom-res">${p >= 70 ? "Meets competencies" : `<span class="fail">Needs improvement</span>`} · ${v.ok} of ${v.n}</div>
        <div class="bar"><span style="width:${p}%"></span></div></div>`;
    }).join("");
    const low = Object.keys(r.per).sort((a, b) => share(a) - share(b))[0], hard = S.survey.hard === undefined ? 0 : S.survey.hard + 1;
    const felt = hard ? `<p>${hard === +low ? `Domain ${hard} felt hardest to you, and it was your lowest score. Start there.` : `Domain ${hard} felt hardest to you, but Domain ${low} was your lowest score. Start with Domain ${low}.`}</p>` : "";
    layer.innerHTML = bar() + tools(`<span class="pinfo-text">Score report${S.timeUp ? ", time ran out" : ""}</span>`) + `<main class="pbody plain"><div class="preport">
        <div class="vresult ${r.pass ? "pass" : "fail"}">
          <div><span>Result</span><b>${r.pass ? "Pass" : "Not yet"}</b></div>
          <div><span>Estimated score</span><b>${r.scaled}</b><small>Pass mark 700</small></div>
          <div><span>Correct</span><b>${r.right} of ${S.ids.length}</b><small>${r.pct}%</small></div>
          <div><span>Time used</span><b>${fmt(S.elapsed)}</b><small>of ${fmt(S.duration)}</small></div>
        </div>
        ${felt}
        <h3>By domain</h3>
        ${rows}
        <p class="muted small">The real exam is scaled, and some questions are unscored, so treat this as a guide. A domain below 70% is marked “Needs improvement”. This result was added to your practice log.</p>
        <div class="vtabs">
          ${r.right < S.ids.length ? `<button class="pteal" data-act="answers" data-f="wrong">Review questions I missed</button>` : ""}
          <button class="pteal line" data-act="answers" data-f="all">Review all answers</button>
        </div>
      </div></main>` + foot("", tool("quit", "end", "Close", "C"));
    wire();
  }

  function answerList() {
    return S.reviewFilter === "wrong" ? S.ids.filter(id => !isRight(S.answers[id], BY_ID[id])) : S.ids;
  }

  // ---------- actions ----------
  const locked = () => S.view !== "q" || (S.mode === "study" && S.checked[S.ids[S.pos]]);
  // update the options in place so the page doesn't jump and focus stays on the option
  function sync() {
    const id = S.ids[S.pos], a = S.answers[id] || [], s = strikes(id);
    layer.querySelectorAll(".vopt").forEach(l => { l.querySelector("input").checked = a.includes(l.dataset.letter); l.classList.toggle("struck", s.includes(l.dataset.letter)); });
    layer.querySelectorAll(".vlist [data-letter]").forEach(l => l.classList.toggle("struck", s.includes(l.dataset.letter)));
    layer.querySelectorAll("[data-strike]").forEach(b => { const on = s.includes(b.dataset.strike); b.setAttribute("aria-pressed", on); b.title = on ? "Bring back" : "Cross out"; });
    const c = layer.querySelector('[data-act="check"]'); if (c) c.disabled = !complete(id);
  }
  function choose(L) {
    if (locked()) return;
    const id = S.ids[S.pos], q = BY_ID[id];
    let a = (S.answers[id] || []).slice();
    if (q.type === "multi") {
      if (!a.includes(L) && a.length >= q.pick) {
        sync();
        return dialog({ title: "Maximum Selections", html: `<p>You have already selected ${(WORD[q.pick] || q.pick).toString().toLowerCase()} answers, the most this question allows.</p>`, buttons: [["OK", "O"]] });
      }
      a = a.includes(L) ? a.filter(x => x !== L) : [...a, L];
    } else a = [L];
    S.answers[id] = a;
    S.struck[id] = (S.struck[id] || []).filter(x => x !== L);
    save(); sync();
  }
  function strike(L) {
    if (locked() || (S.mode !== "study" && !modern())) return;
    const id = S.ids[S.pos], s = S.struck[id] || [];
    // crossing out the answer you picked also unpicks it
    if (!s.includes(L) && !slots(BY_ID[id])) S.answers[id] = (S.answers[id] || []).filter(x => x !== L);
    S.struck[id] = s.includes(L) ? s.filter(x => x !== L) : [...s, L];
    save(); sync();
  }
  function toReview() { S.walk = null; S.view = "review"; S.reviewFilter = "all"; save(); render(); }
  function go(d) {
    if (S.view === "answers") {
      const list = answerList(), i = list.indexOf(S.ids[S.pos]) + d;
      if (i >= 0 && i < list.length) { S.pos = S.ids.indexOf(list[i]); renderQuestion(); }
      return;
    }
    const id = S.ids[S.pos];
    const list = S.walk || S.ids, n = list.indexOf(id) + d;
    if (n < 0) return;
    if (n >= list.length) return S.mode === "exam" ? toReview() : finish();
    S.pos = S.ids.indexOf(list[n]); save(); renderQuestion();
  }

  const ACT = {
    help, comment, prompt: copyPrompt, instructions, agree, nav: navigator_, full: () => setFull(!inFull()), look: switchLook,
    intro() { S.view = "intro"; save(); render(); },
    conduct() { S.side = 300; S.view = "conduct"; save(); render(); },
    skip: () => startQuestions(),
    begin: () => startQuestions(),
    quit() { save(); close(); },
    prev: () => go(-1), next: () => go(1),
    review: toReview,
    walk() { S.walk = layer._show.length === S.ids.length ? null : layer._show.slice(); S.pos = S.ids.indexOf(layer._show[0]); S.view = "q"; save(); render(); },
    end() {
      if (S.mode === "exam") return askEnd();
      dialog({ title: "End Session", icon: "?", html: `<p>End this study session and see your summary?</p>`, buttons: [["Yes", "Y", () => finish()], ["No", "N"]] });
    },
    flag(b) {
      const id = S.ids[S.pos];
      if (S.mode === "study") setQstat(id, { flag: !qstat(id).flag }); else { S.flags[id] = !S.flags[id]; save(); }
      const on = S.mode === "study" ? !!qstat(id).flag : !!S.flags[id];
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      if (S.mode === "study") b.querySelector("span").innerHTML = key(on ? "Saved for Later" : "Flag to Study Later", "F");
      if (modern()) b.querySelector("span").textContent = on ? "Flagged" : "Flag";
    },
    check() {
      S.checked[S.ids[S.pos]] = true; save(); renderQuestion();
      layer.querySelector(".vexplain")?.scrollIntoView({ block: "nearest" });
    },
    exit() { S.view = "exit"; render(); },
    results() { S.view = "results"; render(); },
    answers(b) { S.reviewFilter = b.dataset.f; S.pos = S.ids.indexOf(answerList()[0]); S.view = "answers"; render(); }
  };

  function wire() {
    paint();
    layer.querySelectorAll(".vexplain figure.dg").forEach(f => window.animateDiagram?.(f));
    layer.querySelector(".pscheme")?.addEventListener("change", e => { store.set("vue:scheme", e.target.value); paint(); e.target.blur(); });
    layer.querySelectorAll("[data-hide]").forEach(b => b.onclick = () => { const k = b.dataset.hide === "time" ? "hideTime" : "hideCount"; S[k] = !S[k]; b.classList.toggle("off", S[k]); save(); });
    layer.querySelectorAll("[data-act]").forEach(b => b.onclick = () => ACT[b.dataset.act](b));
    layer.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { S.reviewFilter = b.dataset.filter; save(); renderReview(); layer.querySelector(`[data-filter="${S.reviewFilter}"]`).focus(); });
    layer.querySelectorAll("[data-go]").forEach(b => b.onclick = () => { S.walk = null; S.pos = +b.dataset.go; S.view = "q"; save(); render(); });
    layer.querySelectorAll("[data-strike]").forEach(b => b.onclick = () => strike(b.dataset.strike));
    layer.querySelectorAll("[data-slot]").forEach(x => x.onchange = () => {
      const id = S.ids[S.pos], a = BY_ID[id].prompts.map((_, i) => (S.answers[id] || [])[i] || "");
      a[+x.dataset.slot] = x.value; S.answers[id] = a; save(); sync();
    });
    layer.querySelectorAll(".vopt").forEach(l => {
      const L = l.dataset.letter;
      l.querySelector("input").onchange = () => choose(L);
      if (S.mode !== "study" && !modern()) return;
      l.oncontextmenu = e => { e.preventDefault(); strike(L); };
      let t; // long-press to strike on touch screens
      l.ontouchstart = () => { t = setTimeout(() => { t = "done"; strike(L); }, 550); };
      l.ontouchend = e => { if (t === "done") e.preventDefault(); else clearTimeout(t); t = null; };
    });
  }

  document.addEventListener("keydown", e => {
    if (!layer || e.metaKey || e.ctrlKey || document.querySelector("dialog.pdlg")) return;
    // Alt + the underlined letter, as in the test software (e.code, because Option changes the character on a Mac)
    if (e.altKey) {
      const b = [...layer.querySelectorAll("[data-key]:not(:disabled)")].find(x => e.code === "Key" + x.dataset.key);
      if (b) { e.preventDefault(); b.click(); }
      return;
    }
    if ((S.view !== "q" && S.view !== "answers") || e.target.matches?.("select")) return;
    const k = e.key.toUpperCase(), q = BY_ID[S.ids[S.pos]], click = a => layer.querySelector(`[data-act="${a}"]:not(:disabled)`)?.click();
    if (S.view === "q" && e.shiftKey && k.length === 1 && q.options[k]) { e.preventDefault(); return strike(k); }
    if (S.view === "q" && k.length === 1 && !slots(q) && q.options[k]) { e.preventDefault(); return choose(k); }
    const waiting = S.mode === "study" && S.view === "q" && !S.checked[q.id];
    if (k === "N" || e.key === "ArrowRight") { e.preventDefault(); click(waiting ? "check" : "next"); }
    else if (k === "P" || e.key === "ArrowLeft") { e.preventDefault(); click("prev"); }
    else if (k === "G") click("flag");
    else if (k === "V") click("nav");
    else if (k === "K") click("check");
    else if (e.key === "Enter" && S.mode === "study" && !e.target.closest("button, a")) { e.preventDefault(); click(waiting ? "check" : "next"); }
  });

  buildLooks();
  buildSets();

  // ?domain=3 preselects that domain for study mode (used by the lesson pages)
  const dq = new URLSearchParams(location.search).get("domain");
  if (/^[1-4]$/.test(dq || "")) document.querySelectorAll("[data-domain]").forEach(c => c.checked = c.value === dq);

  window.addEventListener("beforeunload", save);
  renderStart();
  // sections are built here, so jump to #study or #set-… after they exist
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
