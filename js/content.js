/* ============================================================
   content.js  —  ✿ THIS IS THE ONLY FILE YOU NEED TO EDIT ✿

   Everything the room shows lives here. Change the text, reload
   the page, done. No build step, no framework.
   ============================================================ */

window.CONTENT = {

  /* ---------------------------------------------------------- */
  me: {
    name: 'Isha',                       // <- shown in the top bar
    tagline: 'software engineer',
    resumeUrl: 'https://ishaxdas.tiiny.site/',   // hosted résumé
    email: 'ishadas2006@gmail.com'
  },

  /* ---------------------------------------------------------- */
  /* Each key below matches a clickable thing in the room.       */
  /* ---------------------------------------------------------- */

  projects: {
    icon: '💻',
    title: 'Projects',
    sub: 'the stuff I actually built',
    body: [
      { type: 'cards', items: [
        {
          name: 'wasmjit',
          blurb: 'A WebAssembly engine written from scratch in Rust: a conformant interpreter plus a baseline compiler that emits x86-64 at run time. 99.36% on the official conformance suite, and compiled code runs 20.9× faster than the interpreter. About 10,000 lines, no dependencies — decoder, validator, register allocator and instruction encoder are all mine.',
          tags: ['Rust', 'JIT', 'x86-64', 'WebAssembly'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/WASM-Interpreter' }]
        },
        {
          name: 'io_uring vs. epoll',
          blurb: 'Three TCP servers — a fast epoll baseline, a drop-in io_uring port, and a rewrite built around the ring — to isolate how much of io_uring’s advantage actually requires rearchitecting. The rewrite cuts kernel entries per request by up to 24×; the naive port only manages a third of that.',
          tags: ['C', 'io_uring', 'epoll', 'Linux'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/network-server' }]
        },
        {
          name: 'Canary',
          blurb: 'Autonomous incident remediation where the model is allowed to be wrong. Every fix an LLM proposes is applied to a disposable clone and validated against replayed traffic twice — once unfixed to prove the failure reproduces, once fixed to prove it clears — before anything touches production.',
          tags: ['Python', 'Docker', 'LLM agents'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/canary' }]
        },
        {
          name: 'datafusion-multi-distinct',
          blurb: 'A logical optimizer rule for Apache DataFusion that makes multi-distinct global aggregates parallelizable, implementing apache/datafusion#20942. Rewrites one aggregate node into n cross-joined branches so the physical planner can hash-repartition each one across cores.',
          tags: ['Rust', 'DataFusion', 'Query planning'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/Apache-DataFusion' }]
        },
        {
          name: 'Anchor',
          blurb: 'A durable execution runtime for long-running agent workflows. Every step is journalled to SQLite before the workflow moves on, so a run killed by a deploy or an OOM resumes from where it stopped — and idempotency keys mean a retry never charges the card twice.',
          tags: ['Python', 'SQLite', 'asyncio'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/anchor' }]
        },
        {
          name: 'peek',
          blurb: 'A static analyser that finds look-ahead bias in Python backtests — the reason a strategy returns 40% on paper and bleeds live. It tracks where every value sits on the time index as it moves through pandas, and never imports your modules or needs your data.',
          tags: ['Python', 'AST', 'pandas'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/peek' }]
        },
        {
          name: 'typolens',
          blurb: 'A supply-chain scanner for agent skill and plugin registries, where a short string resolves to code that runs with the agent’s permissions. Flags typosquats — including homoglyphs and borrowed scopes — and private package names left claimable on the public registry.',
          tags: ['Python', 'Security', 'Supply chain'],
          links: [{ label: 'code', url: 'https://github.com/Isha-Das06/typolens' }]
        }
      ]}
    ]
  },

  skills: {
    icon: '📚',
    title: 'Skills',
    sub: 'every book on this shelf is a language I speak',
    body: [
      { type: 'tags', label: 'Languages',
        items: ['Java', 'Python', 'C/C++', 'JavaScript', 'HTML/CSS', 'R'] },
      { type: 'tags', label: 'Frameworks',
        items: ['React', 'Node.js', 'Flask', 'FastAPI', 'JUnit',
                'Material-UI', 'WordPress'] },
      { type: 'tags', label: 'Developer tools',
        items: ['Git', 'Docker', 'TravisCI', 'Google Cloud Platform',
                'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ', 'Eclipse'] },
      { type: 'tags', label: 'Libraries',
        items: ['pandas', 'NumPy', 'Matplotlib', 'scikit-learn',
                'TensorFlow', 'PyTorch'] },
      { type: 'tags', label: 'AI / LLM',
        items: ['LangChain', 'LangGraph', 'LlamaIndex', 'RAG', 'Agentic AI',
                'Vector databases', 'Embedding models', 'MCP'] },
      { type: 'tags', label: 'Databases',
        items: ['SQL (Postgres)', 'MongoDB', 'Redis', 'ChromaDB'] }
    ]
  },

  experience: {
    icon: '📌',
    title: 'Experience',
    sub: 'pinned to the board',
    body: [
      { type: 'timeline', items: [
        {
          when: 'Jul 2025',
          what: 'Industrial Engineering Intern',
          where: 'Nestlé · Dhaka, Bangladesh',
          notes: [
            'Ran a SMED study on a Maggi noodle packaging line, mapping 12 changeover steps and proposing setup changes projected to cut changeover time by ~18%.',
            'Applied spaghetti diagram analysis to the plant layout, finding a station rearrangement projected to cut operator travel distance by ~20%.',
            'Root-caused recurring line stoppages with fishbone and 5-Why analysis, isolating the top 3 downtime drivers for engineering follow-up.'
          ]
        },
        {
          when: 'Jun — Jul 2025',
          what: 'Industrial Engineering & Automation Intern',
          where: 'Dan Foods · Dhaka, Bangladesh',
          notes: [
            'Built a Power BI dashboard tracking daily throughput, downtime and OEE, cutting the operations team’s manual reporting by ~2 hours a week.',
            'Ran 15+ cycle-time observations on a high-volume packaging line, generating the data behind line-balancing and standardized-work reviews.',
            'Led a 5S/lean audit across 6 stations, identifying material-flow bottlenecks and driving the corrective action follow-up.'
          ]
        }
      ]}
    ]
  },

  education: {
    icon: '🎓',
    title: 'Education',
    sub: 'two degrees, two campuses',
    body: [
      { type: 'text', text:
        'Waterloo–Laurier Double Degree: a BCS from Waterloo and a BBA from ' +
        'Laurier, taken concurrently over five years.' },
      { type: 'timeline', items: [
        {
          when: '2026 — 2031',
          what: 'BCS, Computer Science',
          where: 'University of Waterloo',
          notes: ''
        },
        {
          when: '2026 — 2031',
          what: 'BBA, Business Administration',
          where: 'Wilfrid Laurier University',
          notes: ''
        }
      ]}
    ]
  },

  about: {
    icon: '🌸',
    title: 'About me',
    sub: 'hi, come in, mind the plushies',
    body: [
      /* ---- PLACEHOLDER: rewrite this in your own voice ---- */
      { type: 'lead', text:
        'Hi, I’m Isha. I build things at the layer where software stops being ' +
        'an abstraction.' },
      { type: 'text', text:
        'Compilers, kernels, storage engines. My favourite kind of project is ' +
        'taking something everyone treats as a black box and rebuilding it ' +
        'until it isn’t one.' },
      { type: 'text', text:
        'The other half of my brain is doing a BBA, so I’m also the person in ' +
        'the room asking who is actually going to use this.' },

      /* ---- PLACEHOLDER: swap in your real answers ---- */
      { type: 'facts', label: 'The basics', items: [
        { icon: '🎨', label: 'favourite colour', value: 'pastel pink', color: '#FFA8C9' },
        { icon: '🍜', label: 'comfort food',     value: 'ramen' },
        { icon: '🧋', label: 'fuel',             value: 'brown sugar boba' },
        { icon: '🐈', label: 'supervisor',       value: 'Mochi' }
      ]},

      /* Clicking a track opens its `url`. No url? It searches for the title +
         artist instead, so real song names work with no extra setup. Add
         `preview: 'audio/name.mp3'` and it plays inline instead. */
      { type: 'playlist', label: 'On repeat', items: [
        { title: 'Cry For Me',
          artist: 'The Weeknd',
          url: 'https://open.spotify.com/track/3AWDeHLc88XogCaCnZQLVI' },
        { title: 'we can’t be friends (wait for your love)',
          artist: 'Ariana Grande',
          url: 'https://open.spotify.com/track/46kspZSY3aKmwQe7O77fCC' },
        { title: 'BIRDS OF A FEATHER',
          artist: 'Billie Eilish',
          url: 'https://open.spotify.com/track/6dOtVTDdiauQNBQEDOtlAB' }
      ]},

      { type: 'list', label: 'Also true', items: [
        'I debug best at 2am, which I am told is not a personality',
        'Will explain isometric projection to anyone who stands still',
        'No game engine and no asset pack — every object in this room is SVG I drew in code'
      ]}
    ]
  },

  achievements: {
    icon: '🏆',
    title: 'Achievements',
    sub: 'the shiny shelf',
    body: [
      { type: 'text', text:
        'Still being dusted. This shelf is coming soon — check back.' }
    ]
  },

  contact: {
    icon: '📱',
    title: 'Contact',
    sub: 'the phone is ringing',
    body: [
      { type: 'text', text: 'Fastest way to reach me is email. I actually reply.' },
      { type: 'links', items: [
        { label: 'Email',    url: 'mailto:ishadas2006@gmail.com', hint: 'ishadas2006@gmail.com' },
        { label: 'GitHub',   url: 'https://github.com/Isha-Das06',       hint: '@Isha-Das06' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/isha-das-8b693b421/', hint: 'isha-das' },
        { label: 'Résumé',   url: 'https://ishaxdas.tiiny.site/', hint: 'one page' }
      ]}
    ]
  },

  /* the cat is the easter egg — it does not open a panel, it talks */
  secret: {
    icon: '🐱',
    title: 'Mochi',
    sub: 'the real owner of this room',
    body: [
      { type: 'text', text:
        'You found the cat. Mochi supervises every deploy and has never once ' +
        'approved a pull request.' }
    ],
    meows: [
      'mrrp. you are the 1st person to click me today',
      'i sat on the keyboard and shipped to prod',
      'nap: 18h. standup: 0h. impact: immeasurable',
      'the bug is in the file you have not opened yet',
      'purrrr... ok that is enough attention'
    ]
  },

  /* shown once every collectible has been found */
  finale: {
    title: 'You found everything ♡',
    text: 'That is the whole room. If any of it looked like something you need built, the phone on the nightstand still works.'
  }
};
