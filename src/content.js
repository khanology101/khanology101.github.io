// ─────────────────────────────────────────────────────────────
// All portfolio copy lives here. Edit this file to update the
// site: section files only render what's in here.
// (vite.config.js also reads `site.metaTitle` / `site.metaDescription`
// to fill the <title> and meta description in index.html.)
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Ali Raza Khan",
  title: "AI/ML Engineer",
  shortTitle: "AI/ML Engineer",
  // Original headshot, kept as the fallback if heroPhoto fails to load.
  photo: "/images/LinkedIn_Pic.png",
  // TEMPORARY placeholder portrait. Swap this one path for a real
  // transparent PNG cut-out; the .hero-portrait class handles the rest.
  heroPhoto: "/images/hero-dummy.jpeg",
  tagline:
    "I build production-grade AI and ship machine-learning systems end to end, from data and models to APIs and interfaces.",
  location: "Lahore, Pakistan",
  links: {
    github: "https://github.com/khanology101",
    linkedin: "https://www.linkedin.com/in/ali-raza-khan-25477a202/?skipRedirect=true",
    email: "arkhan0952@gmail.com",
    resume: "/resume/Ali_Raza_Khan_Resume.pdf",
  },

  icons: {
    github: "/icons/gh.png",
    linkedin: "/icons/li.png",
    email: "/icons/gm.jpg",
  },
};

// Chronological, newest first.
export const experience = [
  {
    role: "Software Engineer I",
    company: "Devsinc",
    date: "Jun 2025 – Jul 2026",
    tag: "engine",
    bullets: [
      "Built modular, event-driven C++ systems in Unreal Engine 5 (state machines, async logic, component architecture) for AI agents and NPC behavior",
      "Held real-time frame budgets through profiling, logging and runtime testing",
      "Integrated hardware in C++: PS5 controller mappings via the PlayStation SDK, and flight-simulation controllers for a real-world pilot training project",
      "Wired HTTP APIs, mock backends and third-party SDKs into UE5 apps, plus real-time HUDs that surface system state",
    ],
  },
  {
    role: "Game Development Intern",
    company: "Dreamcast Interactive",
    date: "May 2025 – Jun 2025",
    tag: "engine",
    bullets: [
      "Developed gameplay prototypes in C++/Blueprints; explored multiplayer architecture including client-server networking, replication and RPCs",
    ],
  },
  {
    role: "Game Development Intern",
    company: "Mindstorm Studios",
    date: "Jun 2024 – Aug 2024",
    tag: "engine",
    bullets: [
      "Contributed to gameplay feature development and bug fixing across active titles",
      "Gained early experience with iteration cycles, version control and team-based engine workflows",
    ],
  },
];

// `level` (0–100) drives the loading bar next to each tool in About › Toolbox.
export const skills = {
  groups: [
    {
      label: "Data Science & ML",
      tag: "ml",
      items: [
        { name: "PyTorch", level: 80, icon: "/icons/torch.webp" },
        { name: "HuggingFace Transformers", level: 80, icon: "/icons/hf1.png" },
        { name: "Scikit-learn", level: 70, icon: "/icons/sk.png" },
        { name: "Pandas / NumPy", level: 80, icon: "/icons/np.png" },
        { name: "OpenCV", level: 60, icon: "/icons/cv.svg" },
      ],
    },
    {
      label: "Backend & CI/CD",
      tag: "ml",
      items: [
        { name: "FastAPI", level: 75, icon: "/icons/fast.png" },
        { name: "REST API design", level: 75, icon: "/icons/rest.png" },
        { name: "Git / GitHub", level: 85, icon: "/icons/git.png" },
      ],
    },
    {
      label: "Systems & Languages",
      tag: "engine",
      items: [
        { name: "C++", level: 85, icon: "/icons/cpp.webp" },
        { name: "Unreal Engine", level: 85, icon: "/icons/ue.png" },
        { name: "Python", level: 85, icon: "/icons/py.webp" },
      ],
    },
    {
      label: "Frontend & Tools",
      tag: "engine",
      items: [
        { name: "React", level: 65, icon: "/icons/react.webp" },
        { name: "Vite", level: 65, icon: "/icons/vite.svg" },
        { name: "Node JS", level: 70, icon: "/icons/nodejs.png" },
      ],
    },
  ],
};

export const projects = [
  // Each project needs a `category` matching an id in work.categories
  // (finance | education | healthcare). `live` is the deployed demo URL;
  // leave it out and the card shows "Live · coming soon".
  //
  // ── Game-dev project template ───────────────────────────────
  // Uncomment and fill in. `tag: "engine"` renders as the GAME DEV label.
  // {
  //   title: "Project Name",
  //   category: "education",
  //   tag: "engine",
  //   stack: ["Unreal Engine 5", "C++", "Blueprints"],
  //   metrics: [
  //     { label: "Frame budget", value: "…" },
  //     { label: "Platform", value: "…" },
  //   ],
  //   description: "One or two sentences on what you built and what was hard about it.",
  //   github: "https://github.com/khanology101/…",
  //   live: "https://…",
  //   image: "/images/….png",
  // },
  {
    title: "Credit Decisioning System",
    category: "finance",
    tag: "ml",
    stack: ["XGBoost", "Logistic Regression", "SHAP", "LangGraph", "FastAPI", "React"],
    metrics: [
      { label: "ROC-AUC", value: "0.769" },
      { label: "vs. LogReg", value: "+0.021 AUC" },
      { label: "API Tests", value: "12 / 12" },
    ],
    description:
      "End-to-end credit default risk system on the Home Credit dataset. Logistic Regression baseline benchmarked against an XGBoost champion, with SHAP explainability at global and per-applicant level. IBM CPLEX portfolio optimization for approval allocation, and a LangGraph RAG agent (Ollama + FAISS) generating grounded, citation-backed applicant explanations. FastAPI backend, React 18 + Tailwind frontend, validated across 12 API test cases.",
    github: "https://github.com/khanology101/home-credit-default-risk",
    image: "/images/credit.png",
  },
  {
    title: "PULSE Analytics Copilot",
    category: "finance",
    tag: "ml",
    stack: ["LangChain", "Groq", "Pandas", "Plotly"],
    metrics: [
      { label: "Upload", value: "500MB" },
      { label: "Chart Types", value: "8" },
      { label: "Execution", value: "AST-validated" },
    ],
    description:
      "LLM-powered analytics copilot that turns natural-language questions into executable data queries. LangChain agent generates Pandas code run in a sandboxed environment, with results rendered as interactive Plotly visualizations. Groq for low-latency inference.",
    github: "https://github.com/khanology101/pulse-analytics-copilot",
    live: "https://pulse-analytics-copilot.streamlit.app/",
    image: "/images/pulse.png",
  },
  // Removed from the site for now. Uncomment (and give it a `category`) to bring it back.
  // {
  //   title: "Walmart Demand Forecasting",
  //   tag: "data",
  //   stack: ["XGBoost", "LightGBM", "Pandas", "Scikit-learn"],
  //   metrics: [
  //     { label: "MAE", value: "$1,374" },
  //     { label: "RMSE", value: "$3,028" },
  //     { label: "MAPE", value: "40.2%" },
  //   ],
  //   description:
  //     "End-to-end demand forecasting pipeline on 421K rows of Walmart weekly sales data. Feature engineering with lag features, rolling means, and time decomposition. Benchmarked XGBoost vs LightGBM with early stopping.",
  //   github: "https://github.com/khanology101/walmart-demand-forecasting",
  //   image: "/images/walmart_banner.png",
  // },
  {
    title: "The Daily AI",
    category: "education",
    tag: "ml",
    stack: ["DistilBERT", "FastAPI", "React", "Vite"],
    metrics: [{ label: "val_acc", value: "90.6%" }],
    description:
      "A full-stack news classifier: DistilBERT fine-tuned on AG News, served through a FastAPI backend with a React/Vite frontend.",
    github: "https://github.com/khanology101/The-Daily-AI",
    image: "/images/Daily-AI.jpg",
  },
  {
    title: "AURA AI Image Detector",
    category: "education",
    tag: "ml",
    stack: ["ViT-Base-Patch16-224", "FastAPI", "React", "Vite"],
    metrics: [
      { label: "val_acc", value: "98%" },
      { label: "weighted F1", value: "0.99" },
    ],
    description:
      "AI-vs-real image detector built on a Vision Transformer, fine-tuned on the Defactify 2025 dataset, shipped as a full-stack app.",
    github: "https://github.com/khanology101/AURA-AI-Image-Detector",
    image: "/images/Aura-AI.png",
  },
];

const pad2 = (n) => String(n).padStart(2, "0");
const studioCount = new Set(experience.map((job) => job.company)).size;
const yearShort = `'${String(new Date().getFullYear()).slice(-2)}`;

// ── Site-wide chrome: meta, nav, status bar, agents ───────────
export const site = {
  metaTitle: "Ali Raza Khan — AI/ML Engineer",
  metaDescription:
    "Ali Raza Khan: Game Developer & AI/ML Engineer. Unreal Engine/C++ real-time systems, plus machine-learning systems shipped end to end.",
  // Section ids (must match index.html) → nav label + status-bar name.
  // Sections without `nav` don't get a nav link (they highlight `navFor`).
  sections: [
    { id: "hero", nav: "Home", status: "HERO" },
    { id: "work", nav: "Work", status: "WORK" },
    { id: "stack", navFor: "work", status: "STACK" },
    { id: "experience", nav: "Experience", status: "EXPERIENCE" },
    { id: "about", nav: "About", status: "ABOUT" },
    { id: "contact", nav: "Contact", status: "CONTACT" },
  ],
  status: {
    agentsLive: "AGENTS LIVE",
    building: "BUILDING",
    built: "BUILT",
    hireMe: "HIRE ME",
  },
  // The "AI agents building the page". Pill colors + role names.
  agents: [
    { name: "Layout", color: "#3B82F6" },
    { name: "Type", color: "#22C55E" },
    { name: "Copy", color: "#EAB308" },
    { name: "Images", color: "#A855F7" },
    { name: "Motion", color: "#F97316" },
    { name: "QA", color: "#06B6D4" },
  ],
  tagLabels: { engine: "Game Dev / Engine", ml: "AI / ML", data: "Data Science" },
  footer: `${profile.name} · © ${new Date().getFullYear()} · ${profile.location}`,
};

export const hero = {
  greeting: "Hello, I'm",
  nameLines: ["Ali Raza", "Khan."],
  resumeCta: "Download résumé ↓",
  meta: "Based in Lahore · Open to roles",
  bigWord: "Portfolio",
  stats: [
    { value: pad2(projects.length), label: "Projects shipped" },
    { value: pad2(studioCount), label: "Companies worked at" },
    { value: yearShort, label: "Shipping in" },
  ],
};

export const work = {
  eyebrow: "Selected work",
  headline: ["Work that", "ships."],
  intro:
    "Machine-learning systems taken end to end: data, model, API and interface. Every one has a repo you can read.",
  stats: [
    { value: "307K", label: "Loan applications scored" },
    { value: "0.769", label: "ROC-AUC, XGBoost champion" },
    { value: "98%", label: "Val accuracy, ViT detector" },
  ],
  repoLabel: "Repo ↗",
  liveLabel: "Live ↗",
  liveSoonLabel: "Live · coming soon",
  categoryLabel: "Category",
  // One carousel per category, in this order. A category with no
  // projects shows a "coming soon" slide.
  categories: [
    { id: "finance", label: "Finance" },
    { id: "education", label: "Educational & Learning" },
    { id: "healthcare", label: "Healthcare" },
  ],
  comingSoon: {
    title: ["Coming", "soon."],
    text: "Next domain on the bench. Projects land here as they ship.",
  },
  carousel: { prev: "Previous project", next: "Next project" },
};

export const stack = {
  eyebrow: "Stack & daily tools",
};

export const experienceSection = {
  eyebrow: "Experience",
  headline: ["Built fast.", "Shipped real."],
  bigStat: "BUILD → DEPLOY",
  bigStatCaption:
    "Every project ships end to end: pipeline, model, API, frontend.",
};

export const about = {
  eyebrow: "About",
  headline: ["Not just code.", "Code that ships."],
  paragraphs: [
    "I started as a Game Developer, building real-time systems in Unreal Engine and C++, where correctness has to hold at 120 frames a second and there's no tolerance for a dropped tick.",
    "That same discipline, tight feedback loops, profiling, debugging under constraints, is what pulled me AI Engineering and Machine Learning. I've spent the last few months fine-tuning transformer and vision models, shipping them behind FastAPI services, and pairing them with React frontends end to end.",
  ],
  educationLabel: "Education",
  education: "BS Computer Science · Lahore Garrison University · 2021–2025",
  skillsLabel: "Toolbox",
  // The pinned red post-it
  note: ["Real-time discipline.", "Applied to ML."],
  noteDate: "2026-12-18",
  signature: "— A.R Khan",

  // Devlog post-its, shown under the pinned note, newest first.
  // To post a new one: add an entry at the top with today's date
  // (YYYY-MM-DD), commit, push. Keep each one a line or two.
  devlogLabel: "Devlog",
  devlog: [
    {
      date: "2026-12-11",
      tag: "AI Eng",
      text: "Agents should explain decisions, not make them. Deterministic model scores first; the LLM narrates.",
    },
    {
      date: "2026-11-26",
      tag: "ML",
      text: "AUC hides calibration. Check the reliability curve before picking a threshold.",
    },
    {
      date: "2026-11-09",
      tag: "AI Eng",
      text: "Every LLM tool call gets a schema, a timeout and a test. Vibes don't scale.",
    },
    {
      date: "2026-10-23",
      tag: "ML",
      text: "Fix the data before the learning rate. Leakage beats any hyperparameter.",
    },
    {
      date: "2026-10-07",
      tag: "Quant",
      text: "Started digging into quant. Backtests leak like bad validation splits. Walk-forward or it didn't happen.",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  headline: ["Let's work", "together."],
  intro: "Open to AI/ML roles. Send a note and I'll get back to you.",
  formLabels: { name: "Name", email: "Email", message: "Message", submit: "Send message →" },
  linksLabel: "Elsewhere",
  linkLabels: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
  sideNote: ["Ship it", "for real."],
  location: "Lahore, Punjab, Pakistan",
};
