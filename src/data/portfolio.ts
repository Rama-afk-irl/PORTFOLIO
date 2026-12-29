export type ProjectCategory =
  | "All"
  | "Full-Stack"
  | "AI / ML"
  | "Automation"
  | "Algorithms";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  highlights: string[];
}

export const PROFILE = {
  name: "Ramachandran",
  role: "Software Developer & IT Graduate",
  location: "Nagercoil, Tamil Nadu",
  githubUrl: "https://github.com/Rama-afk-irl",
  githubHandle: "Rama-afk-irl",
  email: "rr7080650@gmail.com",
  /** Optional: paste your free Formspree or Web3Forms endpoint URL here */
  contactEndpoint: "",
  bio: "Information Technology graduate from Jeppiaar Engineering College focused on building full-stack web apps, Python automation tools, and practical AI/ML applications. Former intern at Agile Cyber Solutions.",
};

export const PROFILE_JSON_SNAPSHOT = {
  name: "Ramachandran",
  role: "Software Developer & IT Graduate",
  location: "Nagercoil, Tamil Nadu",
  education: "B.Tech IT — Jeppiaar Engineering College",
  internship: "Agile Cyber Solutions (Python, AI tools, data tasks)",
  certifications: ["freeCodeCamp Python"],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "circlefeed",
    title: "CircleFeed — Real-Time Social Feed",
    category: "Full-Stack",
    summary:
      "Full-stack social feed with WebSocket live updates, private messaging, offline caching, i18n language switching, and theme sync.",
    stack: ["Next.js", "TypeScript", "NestJS", "WebSockets", "REST API"],
    githubUrl: "https://github.com/Rama-afk-irl/WEBAPP",
    problem:
      "Keep posts, reactions, comments, and private messages in sync across users in real time while handling offline states and duplicate events gracefully.",
    solution:
      "Built a Next.js frontend paired with WebSocket event handlers, deduplicated page-based pagination, offline local caching, and synchronized light/dark theming across routes.",
    highlights: [
      "Real-time post, reaction, comment, and DM updates over WebSockets",
      "Deduplicated infinite scroll pagination to prevent overlapping posts",
      "Multi-language UI switching and persistent light/dark theme state",
      "Offline profile and friends caching with graceful fallback states",
    ],
  },
  {
    id: "phishing-detector",
    title: "Email Phishing & Spam Detection System",
    category: "AI / ML",
    summary:
      "Machine learning classification pipeline using TF-IDF vectorization and Multinomial Naive Bayes behind a Flask web interface.",
    stack: ["Python", "Flask", "pandas", "NLTK", "Scikit-Learn", "HTML/JS"],
    githubUrl: "https://github.com/Rama-afk-irl",
    problem:
      "Detect phishing and spam email text quickly through a lightweight browser interface without heavy infrastructure.",
    solution:
      "Preprocessed text with NLTK, vectorized features using TfidfVectorizer, trained a MultinomialNB classifier, and served real-time predictions via Flask.",
    highlights: [
      "End-to-end NLP preprocessing and TF-IDF feature extraction",
      "Lightweight Multinomial Naive Bayes model for fast inference",
      "Clean Flask web UI for testing custom email content interactively",
    ],
  },
  {
    id: "ai-cv-lab",
    title: "AI & Computer Vision Chatbot Suite",
    category: "AI / ML",
    summary:
      "Collection of deployed AI apps including a FAISS face recognition chatbot, webcam emotion chatbot, and custom-persona LangChain bot.",
    stack: [
      "Python",
      "Streamlit",
      "Gradio",
      "LangChain",
      "Gemini API",
      "FAISS",
      "DeepFace",
      "OpenCV",
    ],
    githubUrl: "https://github.com/Rama-afk-irl",
    problem:
      "Explore practical multimodal AI workflows—image comparison, face search, and emotion recognition—in accessible web UIs.",
    solution:
      "Combined OpenCV, DeepFace, FAISS (IndexFlatL2), LangChain, and Google Gemini models, then deployed lightweight demos to Streamlit Community Cloud and Hugging Face Spaces.",
    highlights: [
      "Webcam Photo Emotion Chatbot powered by DeepFace, OpenCV, and Gemini",
      "FAISS-powered face recognition search and multi-image comparison bot",
      "Custom-persona LangChain chatbot using HuggingFace embeddings and Chroma",
    ],
  },
  {
    id: "uipath-invoice",
    title: "Automated Invoice Data Extractor",
    category: "Automation",
    summary:
      "RPA workflow built in UiPath Studio that extracts structured fields from digital invoices and exports them cleanly into Excel.",
    stack: ["UiPath Studio", "RPA", "Microsoft Excel"],
    problem:
      "Manually copying invoice fields into spreadsheets is repetitive and error-prone.",
    solution:
      "Designed an automated UiPath Studio pipeline that reads digital invoice documents, extracts key fields, and writes structured rows directly into Excel.",
    highlights: [
      "Eliminates repetitive manual ledger and invoice data entry",
      "Exports clean, structured tables ready for Excel workflows",
    ],
  },
  {
    id: "event-manager",
    title: "Community Event Manager Concept",
    category: "Full-Stack",
    summary:
      "Full-stack architecture and documentation tailored for organizing local and rural community events.",
    stack: ["HTML", "CSS", "JavaScript", "MySQL", "System Design"],
    problem:
      "Small local and rural events often lack simple, accessible web tools for scheduling and coordination.",
    solution:
      "Designed and documented a streamlined full-stack application focused on low-overhead usability and clear event workflows.",
    highlights: [
      "Structured requirements, data model, and user flows",
      "Tailored for simplicity and low-bandwidth accessibility",
    ],
  },
  {
    id: "python-algorithms",
    title: "Python Algorithms & Simulations Suite",
    category: "Algorithms",
    summary:
      "Suite of algorithmic and OOP projects including a recursive Sudoku solver, iterative Tower of Hanoi, Monte Carlo simulator, and vector classes.",
    stack: ["Python", "OOP", "Algorithms", "Probability"],
    githubUrl: "https://github.com/Rama-afk-irl",
    problem:
      "Strengthen core computer science fundamentals through concrete, testable Python implementations.",
    solution:
      "Built nine standalone modules covering recursion, iteration, object-oriented design, visualization, and Monte Carlo simulation.",
    highlights: [
      "Recursive Sudoku solver & iterative Tower of Hanoi solver",
      "Monte Carlo probability simulator & projectile trajectory visualizer",
      "N-dimensional vector classes, polygon area calculator & budget spend chart",
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Python & AI Intern",
    org: "Agile Cyber Solutions",
    period: "Internship",
    details:
      "Worked on Python development, AI tools integration, and data-related engineering tasks.",
  },
  {
    role: "Design & Data Digitization",
    org: "JD Industries",
    period: "Oct – Nov 2026",
    details:
      "Created product labels and packaging stickers, and digitized company accounting book entries into structured Excel spreadsheets.",
  },
  {
    role: "B.Tech in Information Technology",
    org: "Jeppiaar Engineering College",
    period: "Graduate",
    details:
      "Focused on software engineering, web technologies, databases, and machine learning fundamentals.",
  },
  {
    role: "Python & Programming Certifications",
    org: "freeCodeCamp",
    period: "Certified",
    details:
      "Completed programming coursework including scientific computing and algorithmic Python projects.",
  },
];

export const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "HTML / CSS", "SQL"],
  },
  {
    label: "Frameworks & Libraries",
    items: [
      "Next.js",
      "NestJS",
      "Flask",
      "LangChain",
      "Streamlit",
      "Gradio",
      "OpenCV",
      "DeepFace",
      "NLTK",
      "pandas",
      "FAISS",
      "Chroma",
    ],
  },
  {
    label: "Databases & Tools",
    items: [
      "MySQL",
      "Git & GitHub",
      "VS Code",
      "Chrome DevTools",
      "UiPath Studio",
      "Microsoft Office Suite",
    ],
  },
  {
    label: "Deployment Platforms",
    items: [
      "GitHub",
      "Streamlit Community Cloud",
      "Hugging Face Spaces",
      "Render",
      "Vercel",
    ],
  },
];