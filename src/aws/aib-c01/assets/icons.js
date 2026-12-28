/* Animated concept icons. Each icon acts out its idea once (drift bends away, a RAG lens sweeps
   the page) when it scrolls into view, and again when you point at the thing it belongs to.
   Nothing loops, and with reduced motion on the icons stay still.
   Part classes: draw, pop, up, side, grow, wag, spin, blink, bob, nudge = motion · a / af = accent stroke / fill · f = ink fill */

const ICONS = {
  home: `<path class="draw" d="M4 11 12 4l8 7v9H4z"/><path class="a up" d="M10 20v-5h4v5"/>`,
  checklist: `<path d="M11 6h9M11 12h9M11 18h9"/><path class="a draw" d="m3.5 6 1.5 1.5L8 4.5"/><path class="a draw d2" d="m3.5 12 1.5 1.5 3-3"/><path class="a draw d4" d="m3.5 18 1.5 1.5 3-3"/>`,
  layers: `<path class="up d4" d="m4 16 8 4 8-4"/><path class="up d2" d="m4 12 8 4 8-4"/><path class="a up" d="m12 4 8 4-8 4-8-4z"/>`,
  cards: `<rect class="wag" x="7" y="4" width="12" height="15" rx="2" transform="rotate(8 13 12)"/><rect class="a pop d2 bgd" x="4.5" y="5.5" width="11" height="14" rx="2"/>`,
  quiz: `<circle class="draw" cx="12" cy="12" r="8.5"/><path class="a draw d3" d="M9.4 9.6c0-3.3 5.2-3.2 5.2 0 0 2-2.6 2-2.6 4"/><circle class="af pop d6" cx="12" cy="16.6" r="1.1"/>`,
  exam: `<rect x="3" y="4.5" width="18" height="12" rx="1.6"/><path d="M9 20.5h6M12 16.5v4"/><path class="a draw d2" d="m8.5 10.5 2.4 2.4 4.8-4.8"/>`,
  bolt: `<path class="a draw" d="M13 3 5 13.5h6L10.5 21 19 10.5h-6z"/>`,
  pencil: `<path class="wag" d="m4 20 1-4L16 5l3 3L8 19z"/><path class="a draw d3" d="M12 20h8"/>`,
  log: `<path d="M4 4v16h16"/><path class="a draw" d="m7 15 4-4 3 2.5L19.5 7"/>`,
  book: `<path class="draw" d="M12 6.5C9.500 4.700 6.500 4.500 4 5v13c2.500-.5 5.500-.3 8 1.500 2.500-1.800 5.500-2 8-1.500V5c-2.500-.5-5.500-.3-8 1.500z"/><path class="a grow" d="M12 6.500v13"/>`,
  course: `<path class="bob" d="m12 5 10 4.500-10 4.500L2 9.500z"/><path d="M6.500 12v4.500c3 2.400 8 2.400 11 0V12"/><path class="a wag top" d="M20.500 10.500V16"/>`,
  data: `<ellipse class="a up d4" cx="12" cy="6" rx="7" ry="2.800"/><path class="up d2" d="M5 6v6c0 1.500 3.100 2.800 7 2.800s7-1.300 7-2.800V6"/><path class="up" d="M5 12v6c0 1.500 3.100 2.800 7 2.800s7-1.300 7-2.800v-6"/>`,
  table: `<rect x="4" y="5" width="16" height="14" rx="1.500"/><path class="draw" d="M4 10h16M4 14.500h16"/><path class="a draw d3" d="M10 5v14"/>`,
  brain: `<path class="draw" d="M6 7l6 5 6-5M6 17l6-5 6 5"/><circle class="pop bgd" cx="6" cy="7" r="2"/><circle class="pop bgd d1" cx="6" cy="17" r="2"/><circle class="a pop bgd d3" cx="12" cy="12" r="2.600"/><circle class="pop bgd d5" cx="18" cy="7" r="2"/><circle class="pop bgd d6" cx="18" cy="17" r="2"/>`,
  gear: `<g class="spin"><circle cx="12" cy="12" r="6"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/></g><circle class="a" cx="12" cy="12" r="2"/>`,
  predict: `<path d="M4 19h16"/><path d="M6 19v-5M10 19v-7"/><path class="a grow d2" d="M14 19V9.500" /><path class="a grow d4" d="M18 19V6" stroke-dasharray="2 2.200"/>`,
  spark: `<path class="a pop" d="M11 4c.8 4.700 2.300 6.200 7 7-4.700.8-6.200 2.300-7 7-.8-4.700-2.300-6.200-7-7 4.700-.8 6.200-2.300 7-7z"/><path class="pop d4" d="M18.500 15.500v5M16 18h5"/>`,
  branch: `<path class="draw" d="M12 3.500 16 7.500l-4 4-4-4z"/><path class="draw d2" d="M8 7.500H5V16M16 7.500h3V16"/><circle class="pop d5" cx="5" cy="18.300" r="2.200"/><circle class="a pop d6" cx="19" cy="18.300" r="2.200"/>`,
  doc: `<path class="up" d="M6 3.500h8l4 4v13H6z"/><path class="a draw d2" d="M9 11h6M9 14h6M9 17h4"/>`,
  rag: `<path d="M5 3.500h8l3 3V11M5 3.500v17h7"/><path d="M8 8h4M8 11.500h3"/><g class="a sweep"><circle cx="15.500" cy="15.500" r="3.600"/><path d="m18.200 18.200 2.800 2.800"/></g>`,
  search: `<g class="sweep"><circle class="a" cx="10.500" cy="10.500" r="6"/><path d="m15 15 5.500 5.500"/></g>`,
  sliders: `<path d="M4 7h16M4 12h16M4 17h16"/><circle class="bgd nudge" cx="9" cy="7" r="2.100"/><circle class="a bgd nudge rev d1" cx="15" cy="12" r="2.100"/><circle class="bgd nudge d2" cx="8" cy="17" r="2.100"/>`,
  tokens: `<rect class="pop" x="3" y="8" width="5" height="8" rx="1"/><rect class="pop d2" x="9.500" y="8" width="5" height="8" rx="1"/><rect class="a pop d4" x="16" y="8" width="5" height="8" rx="1"/>`,
  prompt: `<path d="M4 5h16v11h-8l-4.500 4v-4H4z"/><path class="draw" d="m8 8.500 2.200 2L8 12.500"/><path class="a blink" d="M12.500 12.500h3.500"/>`,
  ghost: `<g class="bob"><path d="M5.500 20V11a6.500 6.500 0 0 1 13 0v9l-2.200-1.800L14.200 20 12 18.200 9.800 20l-2.100-1.800z"/><circle class="af blink" cx="9.700" cy="11" r="1.200"/><circle class="af blink" cx="14.300" cy="11" r="1.200"/></g>`,
  robot: `<rect x="5" y="8" width="14" height="11" rx="2.500"/><path class="wag bottom" d="M12 8V4.500"/><circle class="af pop d2" cx="12" cy="4" r="1.300"/><circle class="f blink" cx="9.300" cy="12.800" r="1.200"/><circle class="f blink" cx="14.700" cy="12.800" r="1.200"/><path class="a draw d4" d="M9.500 16h5"/>`,
  drift: `<path d="M3.500 12h17" stroke-dasharray="2 2.500"/><path class="a draw slow" d="M3.500 12c5 0 7.500-.3 10 2s4 4.500 7 5"/>`,
  shadow: `<path class="draw" d="M3 12c4.500-7.300 13.500-7.300 18 0-4.500 7.300-13.500 7.300-18 0z"/><circle cx="12" cy="12" r="2.500"/><path class="a draw d4" d="M5 20 19 4"/>`,
  bell: `<g class="wag top"><path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15z"/><path class="a" d="M10 20.500c1 1 3 1 4 0"/></g>`,
  pulse: `<path class="a draw slow" d="M2.500 12H7l2.500-6 4.500 12 2.500-6h5"/>`,
  balance: `<path d="M12 4v16M8 20h8"/><g class="wag top"><path d="M5 7h14"/><path class="a" d="M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/></g>`,
  shield: `<path class="draw" d="M12 3.500 19 6v6c0 4.500-3 7.300-7 8.500-4-1.200-7-4-7-8.500V6z"/><path class="a draw d4" d="m8.800 12 2.300 2.300 4.200-4.300"/>`,
  lock: `<rect x="5" y="11" width="14" height="9.500" rx="2"/><path class="a up" d="M8 11V8a4 4 0 0 1 8 0v3"/><path d="M12 14.500v2.500"/>`,
  eye: `<path class="draw" d="M3 12c4.500-7.300 13.500-7.300 18 0-4.500 7.300-13.500 7.300-18 0z"/><circle class="a blink" cx="12" cy="12" r="2.800"/>`,
  person: `<circle class="up" cx="12" cy="8" r="3.800"/><path class="a draw d2" d="M5 20c.8-8 13.200-8 14 0"/>`,
  people: `<circle class="a pop" cx="12" cy="8.500" r="3"/><path class="a draw" d="M6.500 19c.6-6.500 10.400-6.500 11 0"/><circle class="pop d3" cx="5" cy="9.500" r="2"/><circle class="pop d3" cx="19" cy="9.500" r="2"/><path class="draw d4" d="M2 17c.1-2 1-3.500 2.800-3.800M22 17c-.1-2-1-3.500-2.800-3.800"/>`,
  star: `<path class="a pop" d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>`,
  horn: `<path class="wag" d="M4 10v4h3l9 4.500v-13L7 10z"/><path class="a draw d2" d="M19 9.500c1.300 1.500 1.300 3.500 0 5"/><path d="M7.500 14.500 9 20"/>`,
  heart: `<path class="a pop" d="M12 20C5 15.500 3.500 12 3.500 9A4.300 4.300 0 0 1 12 7.600 4.300 4.300 0 0 1 20.500 9c0 3-1.500 6.500-8.500 11z"/>`,
  coin: `<g class="flip"><circle cx="12" cy="12" r="8.500"/><path class="a" d="M14.800 9.200c-1.200-1.700-5.300-1.500-5.300.8 0 2.700 5.300 1.300 5.300 4 0 2.300-4.300 2.500-5.500.6M12 6.300v11.400"/></g>`,
  growth: `<path d="M4 4v16h16"/><path class="a draw slow" d="M7 16c5-.5 7.500-3.500 11-9"/><path class="a pop d6" d="M14 6.500 18.300 6l.9 4.200"/>`,
  gauge: `<path class="draw" d="M4 17a8.500 8.500 0 1 1 16 0"/><path class="a needle" d="m12 15.500 4-5"/><circle class="f" cx="12" cy="15.500" r="1.400"/>`,
  flag: `<path d="M5.500 3.500v17"/><path class="a side" d="M5.500 5c4-2 7 2 13 0v8c-6 2-9-2-13 0z"/>`,
  summit: `<path class="up d2" d="M3 20 10 8l3.500 6L16 10.500 21 20z"/><path class="a pop d3" d="M10 8V3.500l4 1.500-4 1.500"/>`,
  target: `<circle class="pop d3" cx="12" cy="12" r="8.500"/><circle class="pop d1" cx="12" cy="12" r="5"/><circle class="af pop" cx="12" cy="12" r="1.800"/>`,
  puzzle: `<path d="M4 9h4.500c-1.500-4.500 5-4.500 3.500 0H16v4c4.500-1.500 4.500 5 0 3.500V20H4z"/><path class="a pop d2" d="M17.500 4h3v3"/>`,
  rocket: `<g class="launch"><path d="M12 3c4 2.500 5 7 4 12H8C7 10 8 5.500 12 3z"/><circle class="a" cx="12" cy="9.500" r="1.700"/><path d="M8 11.500 5 15v3l3-2M16 11.500l3 3.500v3l-3-2"/></g><path class="a grow top d2" d="M10.500 18v2M13.500 18v3"/>`,
  signal: `<rect x="7.500" y="2.500" width="9" height="19" rx="3"/><circle class="blink" cx="12" cy="7" r="1.800"/><circle class="blink d2" cx="12" cy="12" r="1.800"/><circle class="a blink d4" cx="12" cy="17" r="1.800"/>`,
  stairs: `<path class="draw slow" d="M3 20h4.500v-4.500H12V11h4.500V6.500H21"/><path class="a pop d6" d="M17 3.500 21 6.500"/>`,
  building: `<path class="up" d="M5 20.500V4h9v16.500"/><path class="up d2" d="M14 9.500h5v11"/><path d="M3 20.500h18"/><path class="a blink" d="M8 8h3M8 12h3M8 16h3"/>`,
  loop: `<g class="spin"><path d="M19.500 12a7.500 7.500 0 0 1-13 5.100M4.500 12a7.500 7.500 0 0 1 13-5.100"/><path class="a" d="M17.800 3v4.200h-4.200M6.200 21v-4.200h4.200"/></g>`,
  gavel: `<g class="gavel"><path d="m9 6.500 5.500 5.500M7 9l3.500-4.500 6.500 6-3.500 4.500z"/><path d="M10 12l-6.500 7"/></g><path class="a draw d5" d="M12.500 20.500H21"/>`,
  medal: `<path d="M8.500 13 7 21l5-2.500L17 21l-1.500-8"/><circle class="pop bgd" cx="12" cy="8.500" r="5.500"/><path class="a draw d3" d="m9.700 8.600 1.700 1.700 3-3.200"/>`,
  warn: `<path class="draw" d="M12 4 21.500 20h-19z"/><path class="a grow" d="M12 10v4.500"/><circle class="af pop d4" cx="12" cy="17.200" r="1"/>`,
  server: `<rect class="up d2" x="4" y="4" width="16" height="7" rx="1.500"/><rect class="up" x="4" y="13" width="16" height="7" rx="1.500"/><path class="a blink" d="M7.500 7.500h2"/><path class="a blink d3" d="M7.500 16.500h2"/>`,
  bias: `<path d="M12 5v15M8 20h8"/><g class="tilt"><path d="M4.500 10 19.500 5"/><circle class="af" cx="5" cy="13.500" r="2.600"/><circle cx="19" cy="8.500" r="1.800"/></g>`,
  bug: `<g class="wag"><ellipse cx="12" cy="13" rx="4.500" ry="6"/><path class="a" d="M12 7v12"/><path d="m8.500 9-3.500-2.500M15.500 9 19 6.500M7.500 13H3.500M16.500 13h4M8.500 17 5 19.500M15.500 17l3.500 2.500M10 7l-1-2.500M14 7l1-2.500"/></g>`,
  filter: `<path class="draw" d="M3.500 5h17L14 12.500V19l-4 1.500v-8z"/><circle class="af drop" cx="12" cy="8.500" r="1.300"/>`,
  key: `<g class="wag"><circle class="a" cx="8" cy="8.500" r="4"/><path d="m11 11.500 8.500 8.500M16 16.500l2.500-2.500M18.500 19l2-2"/></g>`,
  swap: `<path class="nudge" d="M4 8.500h15l-3.500-3.500"/><path class="a nudge rev" d="M20 15.500H5L8.500 19"/>`,
  clock: `<circle class="draw" cx="12" cy="12" r="8.500"/><path class="a spin" d="M12 12V7" style="transform-origin:0 100%"/><path d="M12 12h3.500"/>`,
  trophy: `<path class="up" d="M7.500 4h9v5.500a4.500 4.500 0 0 1-9 0zM12 14v4M8.500 20.500h7"/><path class="a draw d3" d="M7.500 5.500H4c0 3 1 4.500 3.700 5M16.500 5.500H20c0 3-1 4.500-3.700 5"/>`,
  bulb: `<path class="draw" d="M9 16.500c0-2-3-3.500-3-7a6 6 0 0 1 12 0c0 3.500-3 5-3 7z"/><path class="a blink" d="M9.500 19.500h5M10.800 22h2.400"/>`,
  chat: `<path class="pop" d="M4 4.500h16v11h-8.500L7 19.500v-4H4z"/><path class="a draw d3" d="M8 8.500h8M8 11.500h5"/>`,
  hand: `<path class="wag bottom" d="M8 12.500V6.300c0-1.700 2.200-1.700 2.200 0V4.700c0-1.700 2.300-1.700 2.300 0v1.500c0-1.700 2.300-1.700 2.300 0v2c0-1.500 2.200-1.500 2.200 0V15c0 3.500-2 5.500-5 5.500-3.500 0-4.500-2-7.500-6.500-.9-1.500 1-2.500 2-1.500z"/>`,
  share: `<path class="draw d2" d="M8 11l8-4.500M8 13l8 4.500"/><circle class="a pop" cx="6" cy="12" r="2.500"/><circle class="pop d4" cx="18" cy="5.500" r="2.500"/><circle class="pop d5" cx="18" cy="18.500" r="2.500"/>`,
  split: `<path class="draw" d="M3 12h5l5-6h6M8 12l5 6h6M8 12h11"/><circle class="af pop d5" cx="20" cy="6" r="1.500"/><circle class="af pop d5" cx="20" cy="12" r="1.500"/><circle class="af pop d5" cx="20" cy="18" r="1.500"/>`,
  handshake: `<path class="side" d="M2.500 7 7 6l5 3-3.500 3c1.500 1.500 3 1 4.500-.5l5.500 5"/><path class="a side rev" d="M21.500 7 17 6l-5 3M7 14.500l4.500 4c1 .8 2 .5 2.500-.5M18.500 16.500l3-2"/>`,
  tick: `<path class="a draw" d="m5 12.500 4.500 4.500L19 7"/>`,
  cross: `<path class="a draw" d="M6.500 6.500l11 11"/><path class="a draw d3" d="m17.500 6.500-11 11"/>`,
  factory: `<path class="up" d="M3.500 20.500v-10l5 3.500v-3.500l5 3.500V5h6v15.500z"/><path class="a blink" d="M7.500 17.500h2M13 17.500h2"/>`,
};

const icon = (name, cls = "") => ICONS[name] ? `<svg class="ic ${cls}" data-ic="${name}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name].replace(/class="((?:[^"]* )?(?:draw)(?: [^"]*)?)"/g, `pathLength="1" class="$1"`)}</svg>` : "";

// Words to icons, most specific first. Shared by headings, diagrams, flashcards and the review wizard.
const ICON_WORDS = [
  [/isn.t the answer/i, "cross"], [/cost control/i, "coin"], [/capability gap/i, "puzzle"], [/data ready/i, "data"], [/data strategy/i, "key"], [/teams that own/i, "people"], [/responsible ai dimensions/i, "balance"], [/^reliab/i, "pulse"], [/^inference/i, "bolt"], [/^sponsor|executive sponsor/i, "star"], [/^data drift/i, "data"], [/^workforce/i, "people"], [/^(define|baseline)/i, "flag"], [/fine-tuning changes/i, "sliders"], [/^pause/i, "signal"], [/^stop/i, "cross"], [/^more users|^users/i, "people"], [/^question$/i, "quiz"], [/^new input|^data ingestion|^historical/i, "data"], [/^algorithm/i, "gear"], [/ai review board/i, "building"], [/^supervisor/i, "star"], [/^quality$/i, "medal"], [/^action$|response$|^corrective/i, "target"], [/^detective/i, "search"], [/^accessib/i, "key"], [/^augment/i, "puzzle"], [/^business kpi|^business outcome|^monthly/i, "growth"], [/^operational/i, "gear"], [/^plan$/i, "checklist"], [/^legal/i, "gavel"], [/^symptom/i, "warn"], [/^leadership/i, "star"], [/^collect/i, "data"], [/^deploy/i, "rocket"], [/^monitor and/i, "pulse"], [/^technical/i, "server"], [/^financ/i, "coin"],
  [/course notes/i, "course"], [/wrong answers|flaw|something goes wrong|blocking gap/i, "warn"], [/question says|clue/i, "search"], [/recall|check yourself/i, "quiz"],
  [/shadow ai/i, "shadow"], [/drift|slowly worse/i, "drift"], [/hallucinat|confident guess/i, "ghost"],
  [/\brag\b|retriev|knowledge base|answer from the source|search only|search every/i, "rag"], [/embedding|vector|split into passages/i, "tokens"],
  [/fine-tun|adapting|which technique|hyperparam|temperature|adjusted/i, "sliders"], [/token|context window|room is full/i, "tokens"], [/prompt/i, "prompt"],
  [/multi-agent|three agents|orchestrat|workstreams/i, "split"], [/agent|supervisor$/i, "robot"], [/generative|genai|foundation model|generate\b/i, "spark"],
  [/bias/i, "bias"], [/fairness|conflict|ethic|responsible ai$|principles|vs\b/i, "balance"], [/transparen|visib/i, "eye"], [/explainab/i, "search"],
  [/harmful|guardrail|filter/i, "filter"], [/threat|attack|injection|hidden instruction/i, "bug"], [/access|privacy|allowed|user may see|encrypt/i, "lock"],
  [/regulat|complian|legal|\blaw|\bact\b|audit/i, "gavel"], [/iso|standard|certif/i, "medal"], [/human|oversight|safeguard|override|controllab/i, "hand"],
  [/risk|security|control|safe|preventive|corrective|governance/i, "shield"], [/reliab|observab|monitor|detective|robust/i, "pulse"], [/alert/i, "bell"],
  [/feedback|run side|retrain|lifecycle/i, "loop"], [/data quality|quality/i, "medal"], [/structured/i, "table"], [/silo|integrat|join up/i, "puzzle"],
  [/capability gap|build, buy|puzzle/i, "puzzle"], [/share|sharing/i, "share"], [/data|corpus/i, "data"],
  [/train the|literacy|vocabulary|learns?\b/i, "book"], [/algorithm|training|^train$|^process$|process change|process$/i, "gear"], [/inference|predict/i, "predict"],
  [/rule|which |choosing|picking|options|classif/i, "branch"], [/competitive|landscape|enterprise|center|central|unit \w lead|engineering/i, "building"], [/advantage|better product|win/i, "trophy"],
  [/baseline|milestone/i, "flag"], [/indicator|kpi|metric|threshold/i, "gauge"], [/roi|value|return|lagging|outcome|adoption/i, "growth"], [/cost|price|pric|invest|financ|budget|cfo/i, "coin"],
  [/scale, pause|pause or stop/i, "signal"], [/use case|choosing the work|priorit|define the problem|decided response|^action$|decide/i, "target"], [/maturity|readiness|ready|phases|enabling/i, "stairs"],
  [/transform|moving process|what changes|switch|parallel|platform|move in/i, "swap"], [/scal|launch|production|deploy|pilot|rollout/i, "rocket"], [/infrastructure|technolog|compute|capacity/i, "server"],
  [/communicat|champion|honest|reassur/i, "horn"], [/sponsor|leader|board$/i, "star"], [/cultur|barrier/i, "heart"], [/people|team|workforce|cross-functional|customer|users\b|hr /i, "people"],
  [/owner/i, "key"], [/partner|supplier/i, "handshake"], [/overseeing/i, "eye"], [/network|deep learning|neural|ml\b|machine learning|model|ai\b/i, "brain"],
  [/insight|evaluat|test|compar/i, "search"], [/question|asks/i, "quiz"], [/document|answer|response|result/i, "doc"], [/pilot/i, "flag"],
];
const iconFor = text => { const hit = ICON_WORDS.find(([re]) => re.test(text)); return hit ? hit[1] : ""; };

// Diagram boxes whose wording needs a hand-picked icon.
const NODE_ICONS = {
  "Flawed data": "data", "The model learns the flaw": "brain", "Repeated at scale": "warn", "Algorithm": "branch",
  "Research agent": "search", "Drafting agent": "pencil", "Legal review agent": "gavel", "Publishing agent": "horn",
  "Verify identity": "person", "Set up account": "key", "Send welcome": "chat",
  "Split the request": "share", "Combine the results": "puzzle", "Specialist": "robot", "Reply or action": "chat", "Plan the response now": "checklist",
  "Retrieve a trusted source": "rag", "Answer from the source": "chat", "Grounding check": "tick",
  "Split into passages": "table", "Turn into embeddings": "tokens", "Vector database": "data",
  "New text arrives": "chat", "Earliest text leaves": "cross", "Output carries on": "loop", "A number someone cares about": "coin",
  "Requests per user": "chat", "Price per token": "coin", "Monthly inference cost": "log", "Same vision QC results": "gauge", "Plant managers": "factory",
  "Name the harm": "warn", "Check the hard limits": "shield", "Find options that meet both": "balance", "Decide in proportion": "gavel",
  "Surface it early": "bell", "Weigh and document": "balance", "Look for a creative path": "bulb", "Escalate if stuck": "stairs",
  "Drafting marketing copy": "pencil", "Screening loan applicants": "person", "Product and business": "growth", "Answer quotes HR salary files": "warn",
  "Threshold": "flag", "Decided response": "target", "Other features still carry it": "share", "Test outcomes by group": "people",
  "Input guardrail": "filter", "Output guardrail": "shield", "Response": "chat", "It tries to override the rules": "warn", "Application": "exam", "Output delivery": "share",
  "Copy AI to other plants": "factory", "Production volume": "growth", "Stale data": "clock", "Wrong predictions": "warn", "Operations": "gear",
  "Reassuring but vague": "ghost", "Does the task": "pencil", "Oversees the system": "eye", "Handles exceptions": "hand",
  "Leading, checked weekly": "pulse", "Intervention": "hand", "Pilot": "flag", "Successful pilot": "flag",
  "Region 1: on track": "tick", "Compare": "search", "Run in parallel": "loop", "Move in stages": "stairs", "Retire the old one": "cross", "Lagging results": "log", "Setting": "gear"
};
// ---------- playing ----------
const icCalm = matchMedia("(prefers-reduced-motion: reduce)");
function playIcon(svg) {
  if (icCalm.matches || !svg || svg.classList.contains("go")) return;
  svg.classList.add("go");
  setTimeout(() => svg.classList.remove("go"), 1700);
}
const icSeen = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { icSeen.unobserve(e.target); playIcon(e.target); } }), { rootMargin: "0px 0px -10% 0px" }) : null;
const watchIcons = (box = document) => icSeen && box.querySelectorAll(".ic:not(.quiet, .ic-d)").forEach(i => icSeen.observe(i));
const IC_HOST = "a, button, summary, h1, h2, h3, .note-block, .dg-node, .facts > div, .domain-row, tr, .steps li, .ic";
document.addEventListener("pointerover", e => {
  const host = e.target.closest?.(IC_HOST);
  if (host && !host.contains(e.relatedTarget)) playIcon(host.matches(".ic") ? host : host.querySelector(".ic"));
});

// ---------- placing icons on the pages ----------
function decorate(box = document) {
  const addTo = (el, name, cls) => { if (el && name && !el.querySelector(":scope > .ic")) { el.insertAdjacentHTML("afterbegin", icon(name, cls)); el.classList.add("has-ic"); } };
  const DOM = { d1: "brain", d2: "growth", d3: "balance", d4: "rocket" };
  const PAGE = { "Quick review": "bolt", "Your progress": "log", "How to study each topic": "book", "Six-week plan": "clock", "Lessons": "course", "Official AWS sets": "medal", "Sets on other sites": "share", "General": "pencil", "Out of scope": "cross", "AWS services in scope": "server", "Frameworks the exam quotes": "layers", "Services, at strategy level": "server", "Standards and law": "gavel", "Skill Builder learning plan": "course" };
  const byDomain = t => (t.match(/^Domain (\d)/) || [])[1];
  box.querySelectorAll(".content h2").forEach(h => {
    if (h.closest(".fw, dialog, .panel")) return;
    const t = h.textContent.trim(), d = byDomain(t);
    addTo(h, h.closest(".qset") ? "exam" : PAGE[t] || DOM[h.id] || (d && DOM["d" + d]) || iconFor(t) || "bulb", "ic-h");
  });
  box.querySelectorAll(".note-block").forEach(n => addTo(n, n.classList.contains("trap") ? "warn" : n.classList.contains("key") ? "bulb" : "chat", "ic-n"));
  // diagram boxes: only when every box in the row has a fitting icon, so no row looks half finished
  box.querySelectorAll(".dg-flow, .dg-vs, .dg-org, .dg-kids").forEach(row => {
    const nodes = [...row.querySelectorAll(":scope > .dg-node, :scope > div > .dg-node:first-child")].filter(n => n.querySelector(":scope > b"));
    const names = nodes.map(n => { const t = n.querySelector("b").textContent.trim(); return NODE_ICONS[t] || iconFor(t); });
    if (nodes.length > 1 && names.every(Boolean) && new Set(names).size === names.length) nodes.forEach((n, i) => addTo(n, names[i], "ic-d"));
  });
  // home page
  const facts = ["clock", "target", "branch", "bulb"];
  box.querySelectorAll(".facts > div").forEach((f, i) => addTo(f, facts[i], "ic-f"));
  box.querySelectorAll(".domain-row .domain-name").forEach((r, i) => addTo(r, DOM["d" + (i + 1)], "ic-r"));
  const BTN = { "flashcards.html": "cards", "frameworks.html": "layers", "exam.html": "exam", "exam-guide.html": "checklist", "#recall": "quiz", "quizzes": "quiz" };
  box.querySelectorAll(".actions-row a.btn").forEach(b => { const h = b.getAttribute("href") || "", k = Object.keys(BTN).find(k => h.includes(k)); addTo(b, k ? BTN[k] : b.hasAttribute("data-continue") ? "book" : "", "ic-b"); });
  watchIcons(box);
}
