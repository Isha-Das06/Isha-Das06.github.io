/* ============================================================
   Isha Das — portfolio behaviour
   ============================================================ */

/* ---------- data ---------- */
const PROJECTS = [
  {
    name: 'wasmjit',
    sub: 'WebAssembly engine · Rust',
    blurb: 'A WebAssembly engine written from scratch in Rust: a conformant interpreter plus a baseline compiler that emits x86-64 at run time. About 10,000 lines, no dependencies — decoder, validator, register allocator and instruction encoder are all mine.',
    tags: ['Rust', 'JIT', 'x86-64', 'WebAssembly'],
    stat: '99.36', statLabel: '% on the official conformance suite',
    url: 'https://github.com/Isha-Das06/WASM-Interpreter',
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
    name: 'io_uring vs. epoll',
    sub: 'Network server study · C',
    blurb: 'Three TCP servers — a fast epoll baseline, a drop-in io_uring port, and a rewrite built around the ring — to isolate how much of io_uring\u2019s advantage actually requires rearchitecting.',
    tags: ['C', 'io_uring', 'epoll', 'Linux'],
    stat: '24×', statLabel: 'fewer kernel entries per request',
    url: 'https://github.com/Isha-Das06/network-server',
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
    name: 'Canary',
    sub: 'Incident remediation · Python',
    blurb: 'Autonomous incident remediation where the model is allowed to be wrong. Every fix an LLM proposes is applied to a disposable clone and validated against replayed traffic twice — once unfixed to prove the failure reproduces, once fixed to prove it clears — before anything touches production.',
    tags: ['Python', 'Docker', 'LLM agents'],
    stat: '2', statLabel: 'replays before a fix is trusted',
    url: 'https://github.com/Isha-Das06/canary',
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
    name: 'datafusion-multi-distinct',
    sub: 'Query planning · Rust',
    blurb: 'A logical optimizer rule for Apache DataFusion that makes multi-distinct global aggregates parallelizable, implementing apache/datafusion#20942. Rewrites one aggregate node into n cross-joined branches so the physical planner can hash-repartition each one across cores.',
    tags: ['Rust', 'DataFusion', 'Query planning'],
    stat: 'n', statLabel: 'parallel branches per aggregate',
    url: 'https://github.com/Isha-Das06/Apache-DataFusion',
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
    name: 'Anchor',
    sub: 'Durable execution · Python',
    blurb: 'A durable execution runtime for long-running agent workflows. Every step is journalled to SQLite before the workflow moves on, so a run killed by a deploy or an OOM resumes from where it stopped — and idempotency keys mean a retry never charges the card twice.',
    tags: ['Python', 'SQLite', 'asyncio'],
    stat: '0', statLabel: 'steps replayed after a crash',
    url: 'https://github.com/Isha-Das06/anchor',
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
    name: 'peek',
    sub: 'Static analysis · Python',
    blurb: 'A static analyser that finds look-ahead bias in Python backtests — the reason a strategy returns 40% on paper and bleeds live. It tracks where every value sits on the time index as it moves through pandas, and never imports your modules or needs your data.',
    tags: ['Python', 'AST', 'pandas'],
    stat: '0', statLabel: 'imports of your code, ever',
    url: 'https://github.com/Isha-Das06/peek',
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
    name: 'typolens',
    sub: 'Supply-chain security · Python',
    blurb: 'A supply-chain scanner for agent skill and plugin registries, where a short string resolves to code that runs with the agent\u2019s permissions. Flags typosquats — including homoglyphs and borrowed scopes — and private package names left claimable on the public registry.',
    tags: ['Python', 'Security', 'Supply chain'],
    stat: '2', statLabel: 'classes of attack caught',
    url: 'https://github.com/Isha-Das06/typolens',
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

const TECH = [
  ['Python', '4 projects'], ['Rust', '2 projects'], ['C', '1 project'],
  ['x86-64', 'hand-encoded'], ['Linux', 'io_uring · epoll'], ['Docker', 'sandboxed clones'],
  ['SQLite', 'write-ahead journal'], ['DataFusion', 'optimizer rule'], ['pandas', 'static analysis'],
  ['Java', 'coursework'], ['React', 'front end'], ['FastAPI', 'services'],
  ['LangGraph', 'agent loops'], ['Postgres', 'storage'], ['MCP', 'tooling']
];

const FAQ = [
  ['What are you looking for right now?',
   'Software engineering internships and co-op terms, ideally somewhere close to the metal or close to the data — runtimes, infrastructure, query engines, performance work. I am based in Waterloo, Canada, and happy to relocate for a term.'],
  ['What do you actually like building?',
   'Things that are usually treated as given. A WebAssembly engine instead of using one. A TCP server rearchitected around io_uring instead of assuming the drop-in port is enough. The appeal is the same every time: at the end I understand something I previously only used.'],
  ['Why a BCS and a BBA at the same time?',
   'The Waterloo–Laurier Double Degree runs both concurrently over five years. The CS half is why I can write a register allocator; the business half is why I keep asking who is going to use it. Two summers of industrial engineering in Dhaka sit in between.'],
  ['Is there a résumé?',
   'One page, online. It covers experience, education and tools in the short version — the long version is the seven repositories above, where the benchmark methodology is in the README so you can disagree with me using your own machine.'],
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
const $ = (s, r = document) => r.querySelector(s);
const esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

function termLine(l) {
  const m = l.match(/^(i|b|em|s) (.*)$/);
  if (!m) return esc(l);
  return '<' + m[1] + '>' + esc(m[2]) + '</' + m[1] + '>';
}

/* ---------- render: work ---------- */
$('#work-list').innerHTML = PROJECTS.map((p, i) => `
  <article class="proj" data-rv>
    <div class="proj-text">
      <div class="proj-top">
        <span class="mono">${String(i + 1).padStart(2, '0')} / 07</span>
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
        <a class="pill ghost" href="${p.url}" target="_blank" rel="noopener">View code <i>↗</i></a>
      </div>
    </div>
    <div class="proj-vis">
      <div class="term">
        <div class="term-bar"><u></u><u></u><u></u><p>${esc(p.name)}</p></div>
        <pre>${p.term.map(termLine).join('\n')}</pre>
      </div>
    </div>
  </article>`).join('');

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
  const q = btn.parentElement;
  const panel = q.querySelector('.a');
  const open = q.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
  panel.style.maxHeight = open ? panel.scrollHeight + 'px' : 0;
});

/* ---------- loader ---------- */
window.addEventListener('load', () => {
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

/* ---------- reveal ---------- */
const io = new IntersectionObserver(es => {
  es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });
document.querySelectorAll('[data-rv]').forEach(el => io.observe(el));

/* ---------- parallax on the hero name ---------- */
const bigname = $('.bigname');
const portrait = $('.portrait');
addEventListener('scroll', () => {
  const y = Math.min(scrollY, innerHeight);
  if (bigname) bigname.style.transform = `translateY(${y * 0.22}px)`;
  if (portrait) portrait.style.transform = `translateX(-50%) translateY(${y * 0.08}px)`;
}, { passive: true });

/* ---------- mochi ---------- */
let mi = 0, mt;
const say = $('#mochi .say');
$('#mochi button').addEventListener('click', () => {
  say.textContent = MEOWS[mi % MEOWS.length];
  mi++;
  say.classList.add('on');
  clearTimeout(mt);
  mt = setTimeout(() => say.classList.remove('on'), 3600);
});

/* ---------- year ---------- */
$('#yr').textContent = new Date().getFullYear();
