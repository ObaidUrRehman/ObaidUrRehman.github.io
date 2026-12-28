/* Animated diagrams for the lessons and quick reviews.
   Each diagram is split into "beats", one idea each, in the order you'd explain it.
   - When it scrolls into view, the beats play once.
   - Replay plays them again. Step through blurs every part so you can recall it before revealing it.
   With reduced motion on, nothing moves by itself, but Step through still works. */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.2,.8,.2,1)", POP = "cubic-bezier(.3,1.5,.5,1)";
  const phone = matchMedia("(max-width: 640px)");

  // ---------- motions: [starting frame, duration, easing] ----------
  // They use the separate translate/scale properties so they never fight a diagram's own transform.
  const FADE = [{ opacity: 0 }, 400, "ease-out"];
  const RISE = [{ opacity: 0, translate: "0 14px" }, 460, EASE];
  const POPIN = [{ opacity: 0, scale: .8 }, 480, POP];
  const LEFT = [{ opacity: 0, translate: "-26px 0" }, 480, EASE];
  const RIGHT = [{ opacity: 0, translate: "26px 0" }, 480, EASE];
  const ARROW = () => [{ opacity: 0, translate: phone.matches ? "0 -14px" : "-14px 0" }, 320, EASE];
  const WIPE = [{ clipPath: "inset(0 100% 0 0)" }, 620, EASE];
  const GROW_UP = [{ clipPath: "inset(100% 0 0 0)" }, 620, EASE];

  // part(element, motion, wait) is one moving piece; a beat is a list of parts.
  const part = (el, motion = RISE, wait = 0) => ({ el, motion, wait });
  const all = (root, sel) => [...root.querySelectorAll(sel)];
  const kids = el => [...el.children];

  const TYPES = {
    "dg-flow": el => {
      const beats = []; let arrow = null;
      kids(el).forEach(k => {
        if (k.classList.contains("dg-arr")) { arrow = part(k, ARROW()); return; }
        beats.push(arrow ? [arrow, part(k, LEFT, 130)] : [part(k, POPIN)]); arrow = null;
      });
      return beats;
    },
    "dg-loop": el => [[part(el, WIPE)]],
    "dg-ring": el => {
      const ch = all(el, ".dg-ch");
      return [[part(el.querySelector(".dg-rc"), POPIN)],
        ...all(el, ".dg-rn").map((n, i) => [part(n, POPIN), ...(ch[i] ? [part(ch[i], FADE, 200)] : [])])];
    },
    "dg-orbs": el => all(el, ".dg-orb").map(o => [part(o, POPIN)]),
    "dg-mx": el => {   // the highlighted cell lands last
      const cells = all(el, ".cell"), hi = c => c.classList.contains("hi");
      return [...cells.filter(c => !hi(c)), ...cells.filter(hi)].map(c => [part(c, POPIN)]);
    },
    "dg-bars": el => all(el, ".dg-bar").map(b => [part(b, FADE), ...all(b, ".dg-fill").map(f => part(f, [{ width: "0%" }, 900, EASE])), ...all(b, "em").map(e => part(e, FADE, 550))]),
    "dg-scale": el => kids(el).map(k => [part(k, k.classList.contains("pick") ? POPIN : RISE)]),
    "dg-dec": el => {
      const beats = []; let no = null;
      kids(el).forEach(k => {
        if (k.classList.contains("dg-dno")) { no = part(k, [{ opacity: 0, translate: "0 -12px" }, 320, EASE]); return; }
        const lead = no ? [no] : []; no = null;
        if (k.classList.contains("dg-dq")) {
          const [q, yes, out] = kids(k);
          beats.push([...lead, part(q, RISE, lead.length ? 130 : 0)], [part(yes, ARROW()), part(out, LEFT, 130)]);
        } else beats.push([...lead, part(k, POPIN, 130)]);
      });
      return beats;
    },
    "dg-org": el => {
      const top = [...el.children].filter(k => k.classList.contains("dg-node")).map(k => [part(k, POPIN)]);
      const row = all(el, ".dg-kids > div").map(k => [part(k, [{ opacity: 0, translate: "0 -18px" }, 480, EASE])]);
      return [...top, ...row, ...all(el, ".dg-strip").map(k => [part(k, WIPE)])];
    },
    "dg-stairs": el => kids(el).map(k => [part(k, phone.matches ? WIPE : GROW_UP)]),
    "dg-tl": el => kids(el).map(k => [part(k, LEFT)]),
    "dg-sbar": el => kids(el).map(k => [part(k, WIPE)]),
    "dg-pyr": el => kids(el).reverse().map(k => [part(k, FADE), part(k.firstElementChild, [{ scale: ".3 1" }, 560, EASE])]),   // built from the base up
    "dg-vs": el => { const [a, mid, b] = kids(el); return [[part(a, LEFT)], [part(mid, POPIN), part(b, RIGHT, 80)]]; },
    "dg-prompt": el => kids(el).map(k => [part(k, LEFT)]),
    "dg-strip": el => [[part(el, WIPE)]],
    "dg-cols": el => {
      const bars = kids(el).filter(k => k.querySelector("i"));
      return [bars.map((k, i) => part(k, FADE, i * 90)), ...all(el, ".pay").map(p => [part(p, FADE)])];
    },
    "dg-svg": el => [[part(el.querySelector("svg"), [{ clipPath: "inset(0 100% 0 0)" }, 2400, "cubic-bezier(.45,.1,.55,.9)"])]],
    "dg-dots": el => all(el, "tr").slice(1).map(r => [part(r, FADE), ...all(r, "i.on").map((d, i) => part(d, [{ opacity: 0, scale: 0 }, 360, POP], 80 + i * 55))]),
  };

  function beatsFor(box) {
    const beats = []; let lead = [];
    const blocks = box.matches("figure") ? kids(box).filter(k => k.tagName !== "FIGCAPTION") : [box];
    blocks.forEach(b => {
      const target = b.classList.contains("table-wrap") ? b.querySelector("table") : b;
      const type = Object.keys(TYPES).find(t => target?.classList.contains(t));
      if (b.classList.contains("dg-lane")) { lead.push(part(b, FADE)); return; }   // a row label arrives with its row
      if (!type) return;
      const own = TYPES[type](target).map(parts => parts.filter(p => p.el));
      if (own.length) { own[0].unshift(...lead); lead = []; beats.push(...own); }
    });
    return beats;
  }

  // ---------- one controller per diagram ----------
  function setup(box) {
    const beats = beatsFor(box);
    if (!beats.length) return;
    const parts = beats.flat(), els = [...new Set(parts.map(p => p.el))];
    const caption = box.querySelector("figcaption");
    let running = [], step = -1, timer = null;

    if (box.querySelector(".dg-ring.cycle")) box.querySelector(".dg-ring.cycle").insertAdjacentHTML("beforeend", `<i class="dg-orbit" aria-hidden="true"></i>`);
    all(box, ".dg-arr").forEach((a, i) => a.style.setProperty("--i", i));

    const stop = () => { running.forEach(a => a.cancel()); running = []; clearTimeout(timer); box.classList.remove("dg-live"); };
    const run = (p, at) => {
      const [from, ms, easing] = p.motion;
      const to = from.clipPath ? { clipPath: "inset(0 0 0 0)" } : {};
      const ic = p.el.querySelector?.(".ic-d"); if (ic) setTimeout(() => playIcon(ic), at + p.wait + ms / 2);
      running.push(p.el.animate([from, to], { duration: ms, easing, delay: at + p.wait, fill: "backwards" }));
    };
    const settle = () => { void box.offsetWidth; box.classList.add("dg-live"); };

    function play() {
      stop(); els.forEach(e => e.classList.remove("dg-off", "dg-blur"));
      if (calm.matches || !box.animate) return;
      const gap = Math.max(150, Math.min(430, 2800 / beats.length));
      beats.forEach((b, i) => b.forEach(p => run(p, i * gap)));
      const end = Math.max(...beats.map((b, i) => i * gap + Math.max(...b.map(p => p.wait + p.motion[1]))));
      timer = setTimeout(settle, end);
    }

    // ---- step through ----
    const bar = document.createElement("div");
    bar.className = "dg-tools";
    const button = (label, fn) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.onclick = e => { e.stopPropagation(); fn(); }; bar.appendChild(b); return b; };
    function tools() {
      const focus = bar.contains(document.activeElement);
      bar.innerHTML = "";
      if (step >= 0) {
        const next = button(step < beats.length ? `Reveal next (${step} of ${beats.length})` : "Show the takeaway", advance);
        next.className = "on"; button("Show all", leave);
        if (focus) next.focus({ preventScroll: true });
      } else {
        if (!calm.matches) button("Replay", play);
        if (beats.length > 1) button("Step through", enter);
        if (focus) bar.lastElementChild?.focus({ preventScroll: true });
      }
    }
    function enter() {
      stop(); step = 0; box.classList.add("dg-stepping");
      els.forEach(e => { e.classList.remove("dg-off"); e.classList.add("dg-blur"); });
      caption?.classList.add("dg-blur"); tools();
    }
    function advance() {
      if (step < 0) return;
      if (step >= beats.length) return leave();
      beats[step].forEach(p => { playIcon(p.el.querySelector(".ic-d")); p.el.classList.remove("dg-blur"); if (!calm.matches && p.el.animate) p.el.animate([{ scale: 1 }, { scale: 1.04 }, { scale: 1 }], { duration: 380, easing: EASE }); });
      step++; tools();
    }
    function leave() {
      step = -1; box.classList.remove("dg-stepping");
      els.forEach(e => e.classList.remove("dg-blur")); caption?.classList.remove("dg-blur"); tools();
      if (!calm.matches) settle();
    }
    if (box.matches("figure")) {
      tools(); box.appendChild(bar);
      box.addEventListener("click", e => {
        if (e.target.closest("a, button")) return;
        if (step >= 0) advance();
        else running.forEach(a => { try { a.finish(); } catch {} });   // a click skips to the end
      });
    }

    // Wait hidden until it scrolls into view. Anything already on screen just plays.
    if (calm.matches || !("IntersectionObserver" in window)) return;
    els.forEach(e => e.classList.add("dg-off"));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (step < 0) play(); } }, { rootMargin: "0px 0px -12% 0px" });
    io.observe(box);
  }

  const boxes = [...document.querySelectorAll("figure.dg"), ...[...document.querySelectorAll("table.dg-dots")].map(t => t.closest(".table-wrap") || t).filter(t => !t.closest("figure"))];
  boxes.forEach(setup);
  window.animateDiagram = setup;   // for diagrams added later (frameworks.html)
})();
