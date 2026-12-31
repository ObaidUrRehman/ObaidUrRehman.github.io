/* Offline support. V must match the ?v= number on the pages: change both together, or phones keep the old files.
   Pages: newest from the network, saved copy when offline or slow. Everything else: saved copy first. */
const V = "20261231124117";
const CACHE = "aibc01-" + V, FONTS = "aibc01-fonts";
const PAGES = ["cheat-sheet.html", "exam-guide.html", "exam.html", "flashcards.html", "frameworks.html", "index.html", "lessons/1.1-core-ai-concepts.html", "lessons/1.2-choosing-ai-solutions.html", "lessons/1.3-genai-concepts.html", "lessons/2.1-ai-strategy.html", "lessons/2.2-measuring-value.html", "lessons/2.3-competitive-advantage.html", "lessons/3.1-responsible-ai.html", "lessons/3.2-governance-compliance.html", "lessons/3.3-enterprise-risks.html", "lessons/4.1-readiness-maturity.html", "lessons/4.2-data-infrastructure.html", "lessons/4.3-change-workforce.html", "lessons/4.4-scaling-pilots.html", "notes.html", "practice.html", "quizzes.html", "quizzes/1.1.html", "quizzes/1.2.html", "quizzes/1.3.html", "quizzes/2.1.html", "quizzes/2.2.html", "quizzes/2.3.html", "quizzes/3.1.html", "quizzes/3.2.html", "quizzes/3.3.html", "quizzes/4.1.html", "quizzes/4.2.html", "quizzes/4.3.html", "quizzes/4.4.html", "resources.html", "review/domain-1.html", "review/domain-2.html", "review/domain-3.html", "review/domain-4.html"];
const ASSETS = ["assets/app.js", "assets/cards.js", "assets/cheat-data.js", "assets/cheat-doc.js", "assets/cheat.js", "assets/diagrams.js", "assets/exam.js", "assets/focus.js", "assets/frameworks-page.js", "assets/frameworks.js", "assets/icons.js", "assets/questions-notes.js", "assets/questions-summit.js", "assets/questions-types.js", "assets/questions-zghanw.js", "assets/questions.js", "assets/sets.js", "assets/style.css", "assets/wizard.js"];
const OTHER = ["manifest.webmanifest", "icons/icon.svg", "icons/icon-192.png", "icons/favicon-32.png"];
const HOME = new URL("index.html", registration.scope).href;

const FILES = [...PAGES, ...ASSETS.map(a => a + "?v=" + V), ...OTHER];
// Saves whatever is missing. Also run on page loads: other apps on this domain can clear these files.
async function fill() {
  const c = await caches.open(CACHE), have = new Set((await c.keys()).map(r => r.url));
  const miss = FILES.filter(u => !have.has(new URL(u, registration.scope).href));
  if (miss.length) await c.addAll(miss.map(u => new Request(u, { cache: "reload" })));
}

self.addEventListener("install", e => e.waitUntil((async () => {
  await fill();
  await skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("aibc01-") && k !== CACHE && k !== FONTS) await caches.delete(k);
  await clients.claim();
})()));

const slow = ms => new Promise((_, no) => setTimeout(() => no(new Error("slow")), ms));
async function pageFor(req) {
  const c = await caches.open(CACHE), url = new URL(req.url);
  const key = url.pathname.endsWith("/") ? HOME : url.origin + url.pathname, saved = await c.match(key);
  const net = fetch(req).then(r => { if (r.ok) c.put(key, r.clone()).catch(() => {}); return r; });
  net.catch(() => {});
  try { return await (saved ? Promise.race([net, slow(3000)]) : net); } catch (err) { return saved || (await c.match(HOME)) || Promise.reject(err); }
}
async function savedFirst(req, name) {
  const c = await caches.open(name), hit = await c.match(req);
  if (hit) return hit;
  const r = await fetch(req);
  if (r.ok || r.type === "opaque") c.put(req, r.clone()).catch(() => {});
  return r;
}
self.addEventListener("fetch", e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) e.respondWith(savedFirst(req, FONTS));
  else if (url.href.startsWith(registration.scope)) {
    e.respondWith(req.mode === "navigate" ? pageFor(req) : savedFirst(req, CACHE));
    if (req.mode === "navigate") e.waitUntil(fill().catch(() => {}));
  }
});
