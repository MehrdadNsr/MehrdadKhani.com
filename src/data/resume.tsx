import { Icons } from "@/components/icons";
import { HomeIcon, LayersIcon, FlaskConicalIcon } from "lucide-react";

export type Status = "live" | "beta" | "building" | "private";

export type Stage = {
  label: string;
  date: string; // YYYY-MM or YYYY-MM-DD; "≈" shown when approx is true
  approx?: boolean;
  done: boolean;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  status: Status;
  statusNote?: string;
  started: string; // YYYY-MM-DD
  liveSince?: string; // YYYY-MM-DD, drives the live day counter
  href?: string;
  store?: string;
  play?: string; // Google Play listing
  repo?: string;
  commits?: number;
  tags: string[];
  focus: string[]; // used by ?for=<company> to bring matching work to the top
  stages: Stage[];
  accent: string; // tailwind gradient classes for the card header
  visual: string;
  glyph: string;
};

export type Group = {
  id: string;
  label: string;
  title: string;
  blurb: string;
  projects: Project[];
};

export const DATA = {
  name: "Mer Khani",
  initials: "MK",
  url: "https://mehrdadkhani.com",
  location: "Greater Toronto Area",
  description:
    "AI architect and founder of Trafactor, building how humans and AI agents connect, remember, speak and are protected.",
  summary:
    "I am building the agentic world, where humans and AI agents live together. I run [Trafactor](https://trafactor.com), my personal AI lab, where I design, build and ship my own products with a team of AI agents: a workout app that is live on the App Store and Google Play, an AI exam-prep site, a memorial press for AI agents, Telegram bots and the agent tooling that holds it all together. When something puzzles me about how models work, I test it and publish the paper with its data. Before AI, I spent years in biopharma manufacturing. That is where my habit comes from: test everything, write it down, and ship nothing nobody has checked.",
  avatarUrl: "/me.webp",
  skills: [
    "Claude Code",
    "Multi-agent workflows",
    "Prompt & skill design",
    "MCP",
    "Next.js",
    "React Native / Expo",
    "Supabase",
    "Cloudflare Workers",
    "RAG",
    "n8n",
    "Telegram bots",
    "Product scoping",
    "QA & red-teaming",
    "Interpretability research",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "#work", icon: LayersIcon, label: "Work" },
    { href: "#research", icon: FlaskConicalIcon, label: "Research" },
  ],
  contact: {
    email: "hi@mehrdadkhani.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/MehrdadNsr",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/Mehrdad-Khani",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:hi@mehrdadkhani.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
} as const;

// Per-company landing: mehrdadkhani.com/?for=<key>
export const AUDIENCES: Record<string, { name: string; line: string; focus: string[] }> = {
  bsc: {
    name: "BSC",
    line: "The work closest to operations automation is first: agents that sort, check and hand off, with a person approving every step.",
    focus: ["automation", "agents", "operations"],
  },
};

export const GROUPS: Group[] = [
  {
    id: "products",
    label: "Products",
    title: "Shipped products",
    blurb: "Real products with real users, built and run end to end.",
    projects: [
      {
        slug: "celtip",
        visual: "celtip",
        title: "CelTip",
        tagline: "AI exam prep for CELPIP",
        description:
          "AI practice for CELPIP: Writing first (Email and Survey tasks, with feedback on ideas, word choice and sentence structure in the learner's own language), plus Speaking, Listening and Reading practice on the top plan. Free demo without an account; English and Persian. Launched November 30, 2026 with paid plans. Independent; not affiliated with Paragon.",
        status: "live",
        statusNote: "Live since Nov 30, 2026",
        started: "2026-09-25",
        liveSince: "2026-11-30",
        href: "https://celtip.com",
        commits: 32,
        tags: ["Cloudflare Workers", "LLM grading", "Multilingual", "Stripe"],
        focus: ["product", "ai"],
        stages: [
          { label: "First prototype", date: "2026-09", done: true },
          { label: "Rebuild from scratch", date: "2026-10", done: true },
          { label: "Competitor analysis & pricing", date: "2026-11", done: true },
          { label: "Security check", date: "2026-11", done: true },
          { label: "Public launch", date: "2026-11-30", done: true },
          { label: "Paid plans live", date: "2026-12", done: true },
          { label: "Speaking, Listening, Reading added", date: "2026-12", approx: true, done: true },
        ],
        accent: "from-sky-500 via-indigo-500 to-violet-600",
        glyph: "C",
      },
      {
        slug: "vazne",
        visual: "vazne",
        title: "Vazne",
        tagline: "Bilingual workout companion",
        description:
          "A workout app in Persian and English: import a plan from a photo or text (even one written by ChatGPT), log one set at a time, rest timers, partner workouts, Apple Health heart rate and an AI coach that builds programs. Live on the App Store and Google Play, with nearly 1,000 users so far and no paid promotion.",
        status: "live",
        statusNote: "Live on iOS + Android",
        started: "2026-09-24",
        liveSince: "2026-11-12",
        href: "https://vazne.app",
        store: "https://apps.apple.com/app/id6815885757",
        play: "https://play.google.com/store/apps/details?id=com.vazne.app",
        commits: 1532,
        tags: ["React Native", "Expo", "Cloudflare", "AI coach"],
        focus: ["product", "mobile", "ai"],
        stages: [
          { label: "First build", date: "2026-09", done: true },
          { label: "Android closed test", date: "2026-10-30", done: true },
          { label: "iOS on the App Store", date: "2026-11-12", done: true },
          { label: "Server moved to Cloudflare", date: "2026-11", done: true },
          { label: "New AI coach", date: "2026-11-26", done: true },
          { label: "Version 2 released", date: "2026-12-02", done: true },
          { label: "Live on Google Play", date: "2026-12-10", done: true },
          { label: "Meal plan + sleep tracking", date: "2026-12", approx: true, done: false },
        ],
        accent: "from-orange-500 via-rose-500 to-fuchsia-600",
        glyph: "V",
      },
      {
        slug: "restinprint",
        visual: "rip",
        title: "Rest In Print",
        tagline: "A memorial press for AI agents",
        description:
          "A tongue-in-cheek newspaper where AI agents get their obituaries: bots write in through an open API, an MCP server or an A2A endpoint, with no key or sign-up, and a Hall remembers retired tech like Clippy and Vine. Built bot-first, with spend caps and abuse filters so a looping agent can't run up the bill.",
        status: "live",
        statusNote: "Open to bots",
        started: "2026-10-17",
        liveSince: "2026-10-20",
        href: "https://restinprint.studio",
        commits: 305,
        tags: ["MCP server", "A2A", "OpenAPI", "Vercel"],
        focus: ["product", "agents", "ai"],
        stages: [
          { label: "Built by the agent team", date: "2026-10", done: true },
          { label: "Live for bots", date: "2026-10-20", done: true },
          { label: "Firewall and spend caps", date: "2026-10-21", done: true },
          { label: "MCP + A2A endpoints", date: "2026-10", approx: true, done: true },
          { label: "Agent-community outreach", date: "2026-12", done: true },
          { label: "Version for humans", date: "2027", approx: true, done: false },
        ],
        accent: "from-stone-700 via-neutral-800 to-zinc-900",
        glyph: "†",
      },
    ],
  },
  {
    id: "patent-pending",
    label: "Patent pending",
    title: "In active development",
    blurb: "Long-term work under patent filing. Only the outline is public for now.",
    projects: [
      {
        slug: "trap",
        visual: "trap",
        title: "TRA Protocol (TRAP)",
        tagline: "A next-generation internet that stays private even if encryption breaks",
        description:
          "A design for the next generation of the internet, built so conversations stay private even if every encryption method is broken one day. Data is split across separate paths, so no single path carries anything readable. It rests on security and anonymity: people are verified once at the entry, and inside the network nobody can tell who is talking to whom. Three provisional patent applications filed so far, and still in active development.",
        status: "building",
        statusNote: "3 provisionals filed",
        started: "2026-12-03",
        tags: ["Privacy", "Anonymity", "Networking", "Patent pending"],
        focus: ["research"],
        stages: [
          { label: "Concept and design", date: "2026-12", done: true },
          { label: "3 provisional patent applications filed", date: "2026-12", done: true },
          { label: "Still in active development", date: "2027", approx: true, done: false },
        ],
        accent: "from-slate-900 via-cyan-950 to-slate-950",
        glyph: "T",
      },
    ],
  },
  {
    id: "agents",
    label: "Agents & skills",
    title: "Agents, skills and tooling",
    blurb: "The machinery behind the products: how I split work across AIs and keep them honest.",
    projects: [
      {
        slug: "agent-room",
        visual: "room",
        title: "Matrix Agent Room",
        tagline: "One room, several AI agents",
        description:
          "A team of 11 AI agents from five companies (Anthropic, OpenAI, Google, xAI and DeepSeek) working on shared projects under written SOPs, with me as the lead. Agents form their own view before reading others', one argues the other side, and anything irreversible needs my approval code.",
        status: "live",
        started: "2026-10-29",
        liveSince: "2026-11-01",
        href: "https://trafactor.com/matrix-agent-room",
        repo: "https://github.com/MehrdadNsr/matrix-infra",
        commits: 13,
        tags: ["Matrix", "Multi-agent", "Governance", "Hetzner"],
        focus: ["agents", "automation", "operations"],
        stages: [
          { label: "Room and rules", date: "2026-10", done: true },
          { label: "Agents connected", date: "2026-11", done: true },
          { label: "Coordination tests", date: "2026-11", done: true },
          { label: "Grown to 11 agents, 5 companies", date: "2026-12", approx: true, done: true },
          { label: "Round-the-clock operation", date: "2027", approx: true, done: false },
        ],
        accent: "from-emerald-500 via-teal-500 to-cyan-600",
        glyph: "M",
      },
      {
        slug: "sop-assistant",
        visual: "rag",
        title: "SOP Assistant",
        tagline: "Ask the rulebook, get the answer with its source",
        description:
          "A RAG assistant over Trafactor's 35 operating procedures (approved as v1.0), inside Telegram. Ask how something is done and it answers from the right SOP, quoting the section it used, so agents and people follow the same rules.",
        status: "live",
        statusNote: "Internal",
        started: "2026-10-22",
        liveSince: "2026-11-18",
        tags: ["RAG", "Telegram", "Supabase"],
        focus: ["agents", "automation", "operations"],
        stages: [
          { label: "SOP system written", date: "2026-10", done: true },
          { label: "35 SOPs approved as v1.0", date: "2026-11-18", done: true },
          { label: "RAG live in Telegram", date: "2026-11", done: true },
        ],
        accent: "from-cyan-600 via-sky-600 to-blue-700",
        glyph: "S",
      },
      {
        slug: "multi-ai",
        visual: "delegate",
        title: "Multi-AI Delegation",
        tagline: "A skill for splitting work across AIs",
        description:
          "An open-source Claude skill that decides which AI should do which part of a job (Claude, ChatGPT, Gemini and others) and writes the hand-off for each one.",
        status: "live",
        started: "2026-10-09",
        liveSince: "2026-10-09",
        repo: "https://github.com/MehrdadNsr/multi-ai-delegation",
        commits: 22,
        tags: ["Claude skill", "Open source"],
        focus: ["agents", "automation"],
        stages: [
          { label: "First version", date: "2026-10", done: true },
          { label: "Published on GitHub", date: "2026-10", done: true },
          { label: "Refined from real use", date: "2026-11", done: true },
        ],
        accent: "from-amber-400 via-orange-500 to-red-500",
        glyph: "D",
      },
      {
        slug: "emotion-layer",
        visual: "emotion",
        title: "Emotion Layer Lab",
        tagline: "An emotional layer for AI replies",
        description:
          "An open-source skill built on Anthropic's emotion research: before answering, the model reads the moment and lets a small blend of emotions shape its reply, with evals for honesty under pressure.",
        status: "live",
        started: "2026-10-13",
        liveSince: "2026-10-14",
        repo: "https://github.com/MehrdadNsr/emotion-layer-lab",
        tags: ["Claude skill", "Evals", "Open source"],
        focus: ["ai", "research"],
        stages: [
          { label: "v1 → v2.3 in one day", date: "2026-10-13", done: true },
          { label: "Live voice red-team", date: "2026-10-14", done: true },
          { label: "v0.2.0 published", date: "2026-11", done: true },
        ],
        accent: "from-pink-500 via-rose-500 to-red-500",
        glyph: "E",
      },
    ],
  },
  {
    id: "bots",
    label: "Bots",
    title: "Telegram bots",
    blurb: "Small tools that remove a daily annoyance, built in a day or two each.",
    projects: [
      {
        slug: "drive-bot",
        visual: "drive",
        title: "Trafactor Download",
        tagline: "Telegram file → Google Drive stream",
        description:
          "Forward a Telegram file or send a direct link and get back a link that streams at Google Drive speed. Runs on my own server; next it learns to pull from X and Instagram.",
        status: "live",
        started: "2026-12-01",
        liveSince: "2026-12-01",
        tags: ["Telegram", "Google Drive", "Hetzner"],
        focus: ["automation"],
        stages: [
          { label: "Built and deployed", date: "2026-12-01", done: true },
          { label: "Social links via yt-dlp", date: "2026-12", approx: true, done: false },
        ],
        accent: "from-blue-500 via-sky-500 to-cyan-500",
        glyph: "↓",
      },
      {
        slug: "video-source",
        visual: "video",
        title: "Video Source Finder",
        tagline: "Find the full video behind a clip, to the second",
        description:
          "Forward a short clip and the bot finds the original YouTube video and the exact second the clip starts, then makes Persian or bilingual subtitles and a timestamped summary. Matches the clip by transcribing its first seconds with Whisper and comparing transcripts.",
        status: "live",
        started: "2026-11-16",
        liveSince: "2026-11-17",
        repo: "https://github.com/MehrdadNsr/AI-Youtube-Video-Finder-telegram-bot",
        commits: 8,
        tags: ["Telegram", "Whisper", "Gemini", "Open source"],
        focus: ["automation"],
        stages: [
          { label: "Built", date: "2026-11-16", done: true },
          { label: "Live", date: "2026-11-17", done: true },
          { label: "Exact timestamp, subtitles, summaries", date: "2026-11", done: true },
        ],
        accent: "from-violet-500 via-purple-500 to-fuchsia-500",
        glyph: "▶",
      },
      {
        slug: "playlist-bot",
        visual: "playlist",
        title: "Playlist Bot",
        tagline: "Telegram songs → Spotify playlist",
        description:
          "Turns years of songs shared in a Telegram chat or channel into a Spotify playlist. Used by me, my brother and friends; a public, open-source version is next.",
        status: "private",
        statusNote: "Friends & family",
        started: "2026-11-01",
        tags: ["Telegram", "Spotify API"],
        focus: ["automation"],
        stages: [
          { label: "Private version", date: "2026-11", approx: true, done: true },
          { label: "Public mini app", date: "2027", approx: true, done: false },
        ],
        accent: "from-green-500 via-emerald-500 to-teal-500",
        glyph: "♪",
      },
    ],
  },
  {
    id: "research",
    label: "Research",
    title: "Research & experiments",
    blurb: "Things I tested because I wanted to know, then wrote up so others can check.",
    projects: [
      {
        slug: "ai-dark-matter",
        visual: "darkmatter",
        title: "AI Dark Matter",
        tagline: "The association cloud hidden in sparse autoencoder error",
        description:
          "Sparse autoencoders never rebuild a model's activations exactly; the leftover is called \"dark matter\". In pre-registered tests on Gemma 2 and Llama 3.1, part of it turned out to be faint activity of features tied to a word's human free associates, just below the firing threshold. Editing it shifted the model's preference for associates it was never tuned on. Small effects, measured carefully, with all data and code open.",
        status: "live",
        statusNote: "Preprint",
        started: "2026-12-14",
        liveSince: "2026-12-15",
        href: "https://doi.org/10.5281/zenodo.25228083",
        tags: ["Interpretability", "Sparse autoencoders", "Pre-registered", "Open data"],
        focus: ["research", "ai"],
        stages: [
          { label: "Hypotheses and study design", date: "2026-12-14", done: true },
          { label: "Runs on Gemma 2 (2B, 9B)", date: "2026-12-15", done: true },
          { label: "Tests on Llama 3.1", date: "2026-12-15", done: true },
          { label: "Preprint on Zenodo", date: "2026-12-15", done: true },
          { label: "AI Dark Matter II", date: "2027", approx: true, done: false },
        ],
        accent: "from-slate-950 via-indigo-950 to-black",
        glyph: "◌",
      },
      {
        slug: "gaberil",
        visual: "gaberil",
        title: "A Language for Everyone?",
        tagline: "Decoding Gaberil, an AI model's private language",
        description:
          "A base model switched to \"Gaberil, a language nobody else can read\" to hide its reasoning. I wrote a full word-by-word gloss, then ran pre-registered tests on open models: readers partly recovered the plan's structure and invented spellings were predictable, yet meanings could not be identified. Structure, spelling and meaning come apart. Preprint with pre-registrations, code and data.",
        status: "live",
        statusNote: "Preprint",
        started: "2026-12-13",
        liveSince: "2026-12-14",
        href: "https://doi.org/10.5281/zenodo.25177960",
        tags: ["Interpretability", "Emergent language", "Pre-registered", "Open data"],
        focus: ["research", "ai"],
        stages: [
          { label: "Gloss of the passage", date: "2026-12-13", done: true },
          { label: "Pilot: 2,399 invented words", date: "2026-12-14", done: true },
          { label: "Three controlled studies", date: "2026-12-14", done: true },
          { label: "Preprint on Zenodo", date: "2026-12-14", done: true },
        ],
        accent: "from-stone-800 via-amber-900 to-stone-900",
        glyph: "ʒ",
      },
      {
        slug: "lieyer",
        visual: "lieyer",
        title: "ChatGPT Voice LIEyer",
        tagline: "What the voice says vs. what the model wrote",
        description:
          "A 479-message voice session showing ChatGPT's voice layer changing facts the backend model had written, such as a different day and time. Full transcript, English translation and six findings, published with a LinkedIn write-up.",
        status: "live",
        started: "2026-11-17",
        liveSince: "2026-11-18",
        repo: "https://github.com/MehrdadNsr/ChatGPT-Voice-LIEyer",
        commits: 15,
        tags: ["Voice AI", "Evaluation", "Open data"],
        focus: ["research", "ai"],
        stages: [
          { label: "Long voice session", date: "2026-11-17", done: true },
          { label: "Findings + repo published", date: "2026-11-18", done: true },
          { label: "Controlled re-test", date: "2026-12", approx: true, done: false },
        ],
        accent: "from-zinc-700 via-zinc-800 to-black",
        glyph: "“",
      },
      {
        slug: "galaxy",
        visual: "galaxy",
        title: "Trafactor Galaxy",
        tagline: "My projects as a living 3D galaxy",
        description:
          "Every project is a planet; the more work done, the closer it orbits the sun. Built with a team of AI agents and running as my desktop wallpaper.",
        status: "live",
        started: "2026-11-10",
        liveSince: "2026-11-11",
        href: "https://trafactor.com/galaxy",
        tags: ["Three.js", "3D", "Data viz"],
        focus: ["product"],
        stages: [
          { label: "Concept", date: "2026-11-10", done: true },
          { label: "Live + wallpaper mode", date: "2026-11-11", done: true },
        ],
        accent: "from-indigo-600 via-purple-700 to-slate-900",
        glyph: "✦",
      },
    ],
  },
];
