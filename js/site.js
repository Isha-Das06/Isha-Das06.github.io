/* ============================================================
   Isha Das — portfolio behaviour
   All copy lives in the data blocks below.
   ============================================================ */

const GH  = 'https://github.com/Isha-Das06';
const GH2 = 'https://github.com/Isha-Das-06';

/* ---------- projects ---------- */
const PROJECTS = [
  {
    name: 'wasmjit', cat: 'systems',
    sub: 'WebAssembly engine · Rust',
    blurb: 'A WebAssembly engine written from scratch in Rust: a conformant interpreter plus a baseline compiler that emits x86-64 at run time. About 10,000 lines, no dependencies — decoder, validator, register allocator and instruction encoder are all mine.',
    tags: ['Rust', 'JIT', 'x86-64', 'WebAssembly'],
    stat: '99.36', statLabel: '% on the official conformance suite',
    url: GH + '/WASM-Interpreter',
    term: ['$ cargo run --release -- spec/*.wast',
           'i running official conformance suite …',
           'em  passed 20,847 / 20,981   (99.36%)',
           '',
           'b baseline JIT  vs  interpreter',
           's   fib(32)      20.9× faster',
           'i decoder · validator · regalloc · encoder — all mine',
           'i ~10,000 lines · 0 dependencies']
  },
  {
    name: 'Replicated Matching Engine', cat: 'systems',
    sub: 'Order matching + Raft failover · C++',
    blurb: 'A single-threaded C++ order-matching engine using object pooling and intrusive linked lists to eliminate heap allocation entirely, replicated with Raft. A chaos harness kills the leader mid-flight at 50% completion and the cluster has to prove exact state-hash parity on the way back.',
    tags: ['C++', 'Raft consensus', 'CMake', 'Multithreading'],
    stat: '1.55M', statLabel: 'orders/sec at 1.8µs p99',
    url: GH2 + '/Replicated-matching-engine-with-chaos-tested-failover',
    term: ['$ ./bench --orders 10000000 --chaos leader-kill',
           'em  steady state   1,550,000 orders/sec',
           'em                 p99 latency  1.8µs',
           'i  0 heap allocations on the hot path',
           '',
           'b  ! leader killed at 50% completion',
           's    failover complete … 39.2 ms',
           'em    state-hash parity  EXACT ✓',
           'em    end-to-end         1.38M orders/sec']
  },
  {
    name: 'LeadPilot AI', cat: 'design',
    sub: 'Animated landing page · Canvas + vanilla JS',
    blurb: 'A 31-second animated design walkthrough rebuilt frame by frame into a working single-file page — zero dependencies, no framework, no build step. The background is a procedural canvas field of ~2,000 wind-animated grass blades across 4 parallax layers, with a scroll-driven dawn-to-night palette.',
    tags: ['Canvas', 'Vanilla JS', 'Motion', 'Single file'],
    stat: '112 KB', statLabel: 'one file, zero dependencies',
    url: GH2 + '/leadpilot-ai-landing',
    demo: 'https://isha-das-06.github.io/leadpilot-ai-landing/',
    shot: 'assets/work-leadpilot.jpg',
    shotAlt: 'LeadPilot AI landing page: a procedural grass field under a dawn sky with a product dashboard'
  },
  {
    name: 'Halcyon', cat: 'design',
    sub: 'SaaS marketing site · Tailwind + vanilla JS',
    blurb: 'Two static design concepts turned into a live 14-section marketing site with a dozen interactive components, built with no animation library and no build step. Working in-page models, not screenshots: a 4-input risk gauge that recomputes arc, score and copy every frame, a 3-input ROI calculator and a 3-tab dashboard mock.',
    tags: ['Tailwind CSS', 'Vanilla JS', 'Motion', 'Interaction'],
    stat: '14', statLabel: 'sections, hand-built, no libraries',
    url: GH2 + '/Halcyon',
    demo: 'https://isha-das-06.github.io/Halcyon/',
    shot: 'assets/work-halcyon.jpg',
    shotAlt: 'Halcyon marketing site hero: Burnout Ends Before It Starts, with a retention panel'
  },
  {
    name: 'Agentic Filings Analyst', cat: 'ai',
    sub: 'Agentic RAG over SEC EDGAR · Python',
    blurb: 'An agentic RAG system over SEC EDGAR filings for 8 companies, pairing a structured XBRL fact store with hybrid BM25 + dense retrieval. A plan-execute-synthesize-verify loop runs 5 typed tools behind a grounding checker that re-verifies every single numeric claim before it reaches the answer.',
    tags: ['Python', 'FastAPI', 'pgvector', 'React', 'Docker'],
    stat: '47/47', statLabel: 'eval questions passed, gated in CI',
    url: GH2 + '/an-agentic-financial-filings-analyst',
    term: ['$ pytest evals/ --tier all',
           'i  9,459 XBRL metric rows · 2,555 passages',
           'i  hybrid BM25 + dense retrieval (RRF)',
           '',
           'em  tier 1 lookup      12/12 ✓',
           'em  tier 2 comparison  15/15 ✓',
           'em  tier 3 multi-hop   12/12 ✓',
           'em  tier 4 adversarial  8/8  ✓',
           '',
           'em  grounding pass rate   100%',
           's  p50 1 ms · p95 14 ms']
  },
  {
    name: 'io_uring vs. epoll', cat: 'systems',
    sub: 'Network server study · C',
    blurb: 'Three TCP servers — a fast epoll baseline, a drop-in io_uring port, and a rewrite built around the ring — to isolate how much of io_uring\u2019s advantage actually requires rearchitecting.',
    tags: ['C', 'io_uring', 'epoll', 'Linux'],
    stat: '24×', statLabel: 'fewer kernel entries per request',
    url: GH + '/network-server',
    term: ['$ ./bench --servers epoll,uring-naive,uring-native',
           'i kernel entries per request',
           '',
           's   epoll baseline        1.00×',
           'b   io_uring (drop-in)    0.34× of the win',
           'em   io_uring (rewritten)  24× fewer',
           '',
           'i the naive port only manages a third of it']
  },
  {
    name: 'Geo-Replicated CRDT Store', cat: 'systems',
    sub: 'Multi-region key-value store · Python',
    blurb: 'A multi-region key-value store built on 4 CRDT types — G-Counter, PN-Counter, LWW-Register and OR-Set — with gossip-based replication across 3 simulated regions. Partition it however you like; the replicas have to agree again on their own, with nothing lost.',
    tags: ['Python', 'CRDTs', 'Gossip protocol', 'Multithreading'],
    stat: '0.24s', statLabel: 'average convergence after a heal',
    url: GH2 + '/Geo-replicated-CRDT-key-value-store',
    term: ['$ python sim.py --regions us-east,eu-west,ap-south',
           'i partitioning … 20 partition/CRDT combinations',
           '',
           'em  G-Counter    converged   0.19s',
           'em  PN-Counter   converged   0.22s',
           'em  LWW-Register converged   0.26s',
           'em  OR-Set       converged   0.31s',
           '',
           's  avg 0.24s · max 0.71s',
           'em  data loss across all 20 runs: none']
  },
  {
    name: 'Canary', cat: 'ai',
    sub: 'Incident remediation · Python',
    blurb: 'Autonomous incident remediation where the model is allowed to be wrong. Every fix an LLM proposes is applied to a disposable clone and validated against replayed traffic twice — once unfixed to prove the failure reproduces, once fixed to prove it clears — before anything touches production.',
    tags: ['Python', 'Docker', 'LLM agents'],
    stat: '2', statLabel: 'replays before a fix is trusted',
    url: GH + '/canary',
    term: ['$ canary watch --service checkout',
           'b ! 502s on /checkout — incident opened',
           'i   proposing fix … clone spun up',
           '',
           's   replay A (unfixed)  → reproduces ✓',
           'em   replay B (fixed)    → clears ✓',
           '',
           'em   promoted to production',
           'i unverified fixes that reached prod: 0']
  },
  {
    name: 'datafusion-multi-distinct', cat: 'systems',
    sub: 'Query planning · Rust',
    blurb: 'A logical optimizer rule for Apache DataFusion that makes multi-distinct global aggregates parallelizable, implementing apache/datafusion#20942. Rewrites one aggregate node into n cross-joined branches so the physical planner can hash-repartition each one across cores.',
    tags: ['Rust', 'DataFusion', 'Query planning'],
    stat: 'n', statLabel: 'parallel branches per aggregate',
    url: GH + '/Apache-DataFusion',
    term: ['i -- before: one node, one core',
           's SELECT count(DISTINCT a), count(DISTINCT b) FROM t;',
           '',
           'i -- after: n cross-joined branches',
           'em   Aggregate[a] ⋈ Aggregate[b] ⋈ … ⋈ Aggregate[n]',
           'b   → hash-repartitioned across cores',
           '',
           'i implements apache/datafusion#20942']
  },
  {
    name: 'Anchor', cat: 'systems',
    sub: 'Durable execution · Python',
    blurb: 'A durable execution runtime for long-running agent workflows. Every step is journalled to SQLite before the workflow moves on, so a run killed by a deploy or an OOM resumes from where it stopped — and idempotency keys mean a retry never charges the card twice.',
    tags: ['Python', 'SQLite', 'asyncio'],
    stat: '0', statLabel: 'steps replayed after a crash',
    url: GH + '/anchor',
    term: ['$ anchor run onboarding --id 8f21',
           'em  ✓ step 1  verify_email      journalled',
           'em  ✓ step 2  charge_card       journalled',
           'b  ✗ OOM — process killed at step 3',
           '',
           '$ anchor run onboarding --id 8f21',
           's  → resuming at step 3',
           'i    idempotency key: card not charged twice']
  },
  {
    name: 'peek', cat: 'ai',
    sub: 'Static analysis · Python',
    blurb: 'A static analyser that finds look-ahead bias in Python backtests — the reason a strategy returns 40% on paper and bleeds live. It tracks where every value sits on the time index as it moves through pandas, and never imports your modules or needs your data.',
    tags: ['Python', 'AST', 'pandas'],
    stat: '0', statLabel: 'imports of your code, ever',
    url: GH + '/peek',
    term: ['$ peek strategy.py',
           'b  ! line 41  look-ahead bias',
           's      signal = df.close.shift(-1) > df.close',
           'i      value read from t+1, used at t',
           '',
           'b  ! line 58  look-ahead bias',
           's      df[\u2019mean\u2019] = df.close.rolling(20).mean()',
           'i      full-series mean leaks the future',
           '',
           'i no imports · no data required']
  },
  {
    name: 'typolens', cat: 'ai',
    sub: 'Supply-chain security · Python',
    blurb: 'A supply-chain scanner for agent skill and plugin registries, where a short string resolves to code that runs with the agent\u2019s permissions. Flags typosquats — including homoglyphs and borrowed scopes — and private package names left claimable on the public registry.',
    tags: ['Python', 'Security', 'Supply chain'],
    stat: '2', statLabel: 'classes of attack caught',
    url: GH + '/typolens',
    term: ['$ typolens scan ./skills',
           'b  ! typosquat   requeusts',
           'i      homoglyph of \u2019requests\u2019',
           'b  ! typosquat   @acme-corp/sdk',
           'i      borrowed scope, unrelated publisher',
           '',
           'b  ! claimable   @internal/billing-tools',
           'i      private name, free on the public registry',
           '',
           'em  a short string becomes code with your permissions']
  }
];

const FILTERS = [
  ['all', 'All'], ['systems', 'Systems'], ['ai', 'AI & data'], ['design', 'Design & front-end']
];

/* ---------- hackathons ---------- */
const AWARDS = [
  { event: 'Hack Western', year: '2026', prize: 'QNX Track Winner', tone: 'sand',
    note: 'Built a pointing-controlled robot arm on QNX with a team of 4 — you point, it follows.',
    tags: ['QNX', 'Robotics', 'Python'], url: GH2 + '/hackwestern-qnx-arm', link: 'View code' },
  { event: 'HerHacks', year: '2026', prize: 'Best Solo Hacker', tone: 'peach',
    note: 'Shipped a complete project alone, judged against team submissions and still took the category.',
    tags: ['Solo build', 'Full stack'] },
  { event: 'Qiskit Fall Fest', year: '2026', prize: 'Top 6 finish', tone: 'sky',
    note: 'Quantum computing hackathon run on IBM\u2019s Qiskit stack — placed in the top six.',
    tags: ['Qiskit', 'Quantum'] }
];

/* ---------- ambassadorships & teams ---------- */
const ROLES = [
  { org: 'IBM Z', role: 'Student Ambassador', when: 'Nov 2026 — Present', kind: 'amb' },
  { org: 'Adobe', role: 'Campus Ambassador', when: 'Sep 2026 — Present', kind: 'amb',
    note: 'Representing Creative Cloud to the student creative community at Waterloo and Laurier.' },
  { org: 'Velocity', role: 'Student Ambassador', when: 'Aug 2026 — Present', kind: 'amb',
    note: 'Canada\u2019s largest university-run startup incubator. Chosen as an incoming first-year with no prior involvement.' },
  { org: 'Women in Data Science (WiDS)', role: 'Ambassador · Québec', when: 'Sep 2026 — Present', kind: 'amb',
    note: 'Part of the Stanford-founded global ambassador network spanning dozens of countries.' },
  { org: 'GenAI Genesis', role: 'Engineering Organizer', when: 'Oct 2026 — Present', kind: 'amb' },
  { org: 'Kollegio', role: 'Campus Ambassador', when: 'Oct 2026 — Present', kind: 'amb' },
  { org: 'Intern Insider', role: 'Campus Ambassador', when: 'Oct 2026 — Present', kind: 'amb' },
  { org: 'UW Formula Electric', role: 'Member', when: 'Sep 2026 — Present', kind: 'team' },
  { org: 'Midnight Sun Solar Rayce', role: 'Member', when: 'Sep 2026 — Present', kind: 'team' },
  { org: 'Waterloo Rocketry', role: 'Member', when: 'Sep 2026 — Present', kind: 'team' }
];

const TECH = [
  ['Python', '5 projects'], ['Rust', '2 projects'], ['C++', 'matching engine'], ['C', 'io_uring · epoll'],
  ['Canvas', 'procedural motion'], ['Tailwind CSS', 'marketing sites'], ['x86-64', 'hand-encoded'],
  ['Raft', 'consensus + chaos'], ['CRDTs', '4 types'], ['Docker', 'sandboxed clones'],
  ['pgvector', 'hybrid retrieval'], ['LangGraph', 'agent loops'], ['n8n', 'client automation'],
  ['Power BI', 'factory dashboards'], ['After Effects', 'motion graphics']
];

const FAQ = [
  ['What are you looking for right now?',
   'Software engineering internships and co-op terms, ideally somewhere close to the metal or close to the data — runtimes, infrastructure, query engines, performance work. I am based in Waterloo, Canada, and happy to relocate for a term.'],
  ['What do you actually like building?',
   'Things that are usually treated as given. A WebAssembly engine instead of using one. A matching engine with zero heap allocation on the hot path. The appeal is the same every time: at the end I understand something I previously only used.'],
  ['Systems work and design work — which one are you?',
   'Both, and they are the same instinct. The landing pages here have no framework and no build step for the same reason the WebAssembly engine has no dependencies: I want to know what every line is doing. A procedural grass field held at 60fps is a performance problem wearing a nicer outfit.'],
  ['Why a BCS and a BBA at the same time?',
   'The Waterloo–Laurier Double Degree runs both concurrently over five years. The CS half is why I can write a register allocator; the business half is why I keep asking who is going to use it — and why I run a small automation consultancy on the side.'],
  ['Is there a résumé?',
   'One page, online. It covers experience, education and tools in the short version — the long version is the repositories above, where the benchmark methodology is in the README so you can disagree with me using your own machine.'],
  ['Do you have another portfolio?',
   'Yes — an isometric room you can click around in, with no game engine and no asset pack: every object is SVG drawn in code. This site is the version for people in a hurry.']
];

const MEOWS = [
  'mrrp. you are the 1st person to click me today',
  'i sat on the keyboard and shipped to prod',
  'nap: 18h. standup: 0h. impact: immeasurable',
  'the bug is in the file you have not opened yet',
  'purrrr... ok that is enough attention'
];

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function termLine(l) {
  const m = l.match(/^(i|b|em|s) (.*)$/);
  return m ? '<' + m[1] + '>' + esc(m[2]) + '</' + m[1] + '>' : esc(l);
}

/* ---------- render: work ---------- */
function projCard(p, i, total) {
  const vis = p.shot
    ? `<div class="proj-vis shot">
         <figure class="browser">
           <div class="browser-bar"><u></u><u></u><u></u><p>${esc(p.demo.replace('https://', ''))}</p></div>
           <img src="${esc(p.shot)}" alt="${esc(p.shotAlt)}" loading="lazy" width="1280" height="810">
         </figure>
       </div>`
    : `<div class="proj-vis">
         <div class="term">
           <div class="term-bar"><u></u><u></u><u></u><p>${esc(p.name)}</p></div>
           <pre>${p.term.map(termLine).join('\n')}</pre>
         </div>
       </div>`;

  const links = (p.demo
      ? `<a class="pill" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo <i>↗</i></a>
         <a class="pill line" href="${esc(p.url)}" target="_blank" rel="noopener">Code</a>`
      : `<a class="pill ghost" href="${esc(p.url)}" target="_blank" rel="noopener">View code <i>↗</i></a>`);

  return `<article class="proj" data-cat="${p.cat}">
    <div class="proj-text">
      <div class="proj-top">
        <span class="mono">${String(i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span>
        <span class="mono">${esc(p.tags[0])}</span>
      </div>
      <div>
        <h3>${esc(p.name)}</h3>
        <p class="proj-sub">${esc(p.sub)}</p>
      </div>
      <p>${esc(p.blurb)}</p>
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <div class="proj-foot">
        <div class="stat"><b>${esc(p.stat)}</b><span>${esc(p.statLabel)}</span></div>
        <div class="proj-links">${links}</div>
      </div>
    </div>
    ${vis}
  </article>`;
}

function renderWork(cat) {
  const list = cat === 'all' ? PROJECTS : PROJECTS.filter(p => p.cat === cat);
  $('#work-list').innerHTML = list.map((p, i) => projCard(p, i, list.length)).join('');
  $('#work-count').textContent = '(' + String(list.length).padStart(2, '0') + ')';
  $$('#work-list .proj').forEach(el => { el.setAttribute('data-rv', ''); io.observe(el); });
}

/* ---------- render: filters ---------- */
$('#filters').innerHTML = FILTERS.map(([k, label], i) =>
  `<button type="button" class="chip-btn${i === 0 ? ' on' : ''}" data-cat="${k}">${esc(label)}
     <span>${k === 'all' ? PROJECTS.length : PROJECTS.filter(p => p.cat === k).length}</span>
   </button>`).join('');

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.chip-btn');
  if (!b) return;
  $$('#filters .chip-btn').forEach(x => x.classList.toggle('on', x === b));
  renderWork(b.dataset.cat);
});

/* ---------- render: awards ---------- */
$('#awards').innerHTML = AWARDS.map(a => `
  <article class="award tone-${a.tone}" data-rv>
    <div class="award-top">
      <span class="mono">${esc(a.year)}</span>
      <span class="trophy">🏆</span>
    </div>
    <h3>${esc(a.event)}</h3>
    <p class="prize">${esc(a.prize)}</p>
    <p class="note">${esc(a.note)}</p>
    <ul class="tags">${a.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    ${a.url ? `<a class="pill ghost" href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.link)} <i>↗</i></a>` : ''}
  </article>`).join('');

/* ---------- render: roles ---------- */
const roleRow = r => `
  <div class="role">
    <span class="badge">${esc(r.org.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase())}</span>
    <div>
      <b>${esc(r.org)}</b>
      <span class="r-role">${esc(r.role)}</span>
      ${r.note ? `<p class="r-note">${esc(r.note)}</p>` : ''}
    </div>
    <span class="mono r-when">${esc(r.when)}</span>
  </div>`;
$('#roles-amb').innerHTML  = ROLES.filter(r => r.kind === 'amb').map(roleRow).join('');
$('#roles-team').innerHTML = ROLES.filter(r => r.kind === 'team').map(roleRow).join('');

/* ---------- render: marquee ---------- */
const chips = TECH.map(([n, c]) =>
  `<span class="tech"><u></u><b>${esc(n)}</b><span>${esc(c)}</span></span>`).join('');
$('#marq').innerHTML = chips + chips;

/* ---------- render: faq ---------- */
$('#faq').innerHTML = FAQ.map(([q, a]) => `
  <div class="q">
    <button type="button" aria-expanded="false">${esc(q)}<u>+</u></button>
    <div class="a"><p>${esc(a)}</p></div>
  </div>`).join('');

$('#faq').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const q = btn.parentElement, panel = q.querySelector('.a');
  const open = q.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  panel.style.maxHeight = open ? panel.scrollHeight + 'px' : 0;
});

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.08, rootMargin: '0px 0px -40px' });
$$('[data-rv]').forEach(el => io.observe(el));

renderWork('all');

/* ---------- loader ---------- */
addEventListener('load', () => {
  setTimeout(() => {
    const l = $('#loader');
    l.classList.add('done');
    setTimeout(() => l.remove(), 1200);
  }, 1300);
});

/* ---------- sticky bar ---------- */
const bar = $('#bar');
addEventListener('scroll', () => {
  bar.classList.toggle('show', scrollY > innerHeight * 0.8);
}, { passive: true });

/* ---------- parallax ---------- */
const bigname = $('.bigname'), portrait = $('.portrait');
addEventListener('scroll', () => {
  const y = Math.min(scrollY, innerHeight);
  if (bigname)  bigname.style.transform  = `translateY(${y * 0.22}px)`;
  if (portrait) portrait.style.transform = `translateX(-50%) translateY(${y * 0.08}px)`;
}, { passive: true });

/* ---------- mochi ---------- */
let mi = 0, mt;
const say = $('#mochi .say');
$('#mochi button').addEventListener('click', () => {
  say.textContent = MEOWS[mi++ % MEOWS.length];
  say.classList.add('on');
  clearTimeout(mt);
  mt = setTimeout(() => say.classList.remove('on'), 3600);
});

/* ---------- year ---------- */
$('#yr').textContent = new Date().getFullYear();
