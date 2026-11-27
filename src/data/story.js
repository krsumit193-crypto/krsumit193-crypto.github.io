export const ROLES = [
  'backend systems that stay readable',
  'full-stack apps with real tests',
  'DSA-driven problem solving',
  'developer tools for the open web',
]

export const STACK_TICKER = [
  'Java 21',
  'Spring Boot',
  'React 19',
  'Vite 8',
  'FastAPI',
  'SQLite',
  'MySQL',
  'Python',
  'C++',
  'DSA',
  'GitHub Actions',
  'REST APIs',
  'JUnit',
  'Pytest',
]

export const FEATURES = [
  {
    id: 'bugtrace',
    kicker: 'Log intelligence · Full-stack',
    title: 'BugTrace',
    subtitle: 'Turning noisy logs into a readable trail.',
    problem:
      'Debugging meant scrolling endless application logs and guessing which error belonged to which request.',
    approach:
      'Built a Spring Boot analyzer with structured parsing, global search and a React dashboard, backed by MySQL and a tested REST layer.',
    outcome:
      '75 tests passing, CI wired, real HTTP and browser checks done, plus a live demo deployed on Render.',
    metrics: [
      { value: '75', label: 'tests green' },
      { value: '3.5.16', label: 'Spring Boot' },
      { value: 'Live', label: 'demo' },
    ],
    stack: ['Java 21', 'Spring Boot', 'MySQL', 'React 19', 'Vite 8'],
    links: [
      { label: 'Read the code', url: 'https://github.com/krsumit193-crypto/bugtrace' },
      { label: 'Open live demo', url: 'https://bugtrace-ui.onrender.com/upload' },
    ],
    accent: '#fb923c',
  },
  {
    id: 'dev-roadmaps',
    kicker: 'Learning platform · API + UI',
    title: 'Dev Roadmaps',
    subtitle: 'Seven languages, one consistent path.',
    problem:
      'Most learning roadmaps are scattered notes. Progress disappears and every language feels like a different product.',
    approach:
      'Seeded 140 hand-written topics into SQLite, exposed them through FastAPI, then built a React UI with per-user progress, search and stage cards.',
    outcome:
      '11 backend tests, ruff-clean code, zero-vulnerability frontend, green CI and a public repo with real setup docs.',
    metrics: [
      { value: '7', label: 'languages' },
      { value: '140', label: 'topics' },
      { value: '533h', label: 'curated' },
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'React', 'Vite'],
    links: [
      { label: 'Read the code', url: 'https://github.com/krsumit193-crypto/dev-roadmaps' },
    ],
    accent: '#6ea8fe',
  },
  {
    id: 'ascii-card',
    kicker: 'Open source · Developer tooling',
    title: 'Terminal ASCII Card',
    subtitle: 'A GitHub card that feels like a terminal.',
    problem:
      'Profile cards are usually plain badges. Contribution data deserved something with more character.',
    approach:
      'Contributed to the generator that turns GitHub contribution data into terminal-style ASCII SVG output, including rate-limit messaging.',
    outcome:
      'Opened PR #20 with 116 tests passing and green CI; the repo now handles API rate limits gracefully.',
    metrics: [
      { value: '#20', label: 'pull request' },
      { value: '116', label: 'tests' },
      { value: 'SVG', label: 'output' },
    ],
    stack: ['GitHub API', 'SVG', 'Pytest', 'CI'],
    links: [
      {
        label: 'See the repo',
        url: 'https://github.com/krsumit193-crypto/github-readme-insight-terminal-ascii',
      },
    ],
    accent: '#a97bff',
  },
]

export const ALSO_SHIPPED = [
  {
    title: 'WayHome',
    text: 'Java collaboration project. Merged PR #1 and hardened its CI until every job was green.',
    url: 'https://github.com/krsumit193-crypto/WayHome',
  },
  {
    title: 'VEYRA',
    text: 'A Java application that picked up its first star on GitHub.',
    url: 'https://github.com/krsumit193-crypto/VEYRA',
  },
]

export const CAPABILITIES = [
  {
    icon: '⌘',
    title: 'Backend engineering',
    text: 'Spring Boot and FastAPI services with clear boundaries, validation, tests and SQLite/MySQL persistence.',
  },
  {
    icon: '◈',
    title: 'Front-end delivery',
    text: 'React + Vite interfaces with real states, filters and responsive layouts — not just static mockups.',
  },
  {
    icon: '∑',
    title: 'DSA foundations',
    text: 'C++ problem sets covering arrays, search, sorting, recursion, linked lists and trees.',
  },
  {
    icon: '⑂',
    title: 'Open-source workflow',
    text: 'Branches, pull requests, CI checks and review comments — comfortable shipping work in public.',
  },
]

export const JOURNEY = [
  {
    year: 'Dec 2025',
    title: 'Started with Java basics',
    text: 'Java-Basics- and DSA-Cpp built the language foundation and the habit of solving problems on paper first.',
  },
  {
    year: 'Late 2026',
    title: 'Moved to production-style Spring',
    text: 'BugTrace combined Java 21, Spring Boot, MySQL and React with tests and a real deployment.',
  },
  {
    year: 'Nov 2026',
    title: 'Shipped full-stack products',
    text: 'Dev Roadmaps brought FastAPI, SQLite and React together with seeded content and per-user progress.',
  },
  {
    year: 'Now',
    title: 'Building in public',
    text: 'Contributing to OSS, tightening CI and exploring Go and Rust through my own roadmap app.',
  },
]
