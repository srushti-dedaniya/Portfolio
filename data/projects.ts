import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "8",
    title: "Civic-Eye",
    slug: "civic-eye",
    tagline: "Report a civic issue. Follow it until it is resolved.",
    description:
      "A civic-tech platform for reporting public issues and tracking complaint resolution through a structured workflow.",
    longDescription:
      "Civic-Eye gives citizens and administrators a shared system for civic issues. Citizens report public problems and follow their progress, while administrators review submissions through dashboards with complaint tracking. Built as a responsive web application, it replaces scattered complaints with a structured resolution workflow that both sides can see.",
    imageAlt: "Civic-Eye Civic Issue Reporting Platform",
    status: "Completed",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    category: "Full-Stack Platform",
    featured: true,
    color: "emerald",
    stats: [
      { label: "AETHER", value: "1st Runner-Up" },
      { label: "Ranking", value: "Top 15" },
    ],
  },
  {
    id: "9",
    title: "JeevanDoot",
    slug: "jeevandoot",
    tagline: "AI-assisted healthcare for the last mile.",
    description:
      "An AI-powered healthcare platform supporting rural healthcare access, patient-care workflows, and appointment management.",
    longDescription:
      "JeevanDoot brings healthcare access closer to rural communities with an AI-assisted platform for patient-care workflows and appointment management. Its AI task-agent architecture runs on authenticated APIs with allow-listed tools, permission checks, and confirmation flows for sensitive actions, so automation stays useful without ever acting unchecked.",
    imageAlt: "JeevanDoot AI-Powered Healthcare Platform",
    status: "Completed",
    techStack: ["React.js", "Node.js", "Express.js", "AI Agents", "REST APIs", "Tailwind CSS"],
    category: "AI Platform",
    featured: true,
    color: "blue",
    stats: [
      { label: "AI", value: "Task Agent" },
      { label: "Security", value: "Permissioned" },
    ],
  },
  {
    id: "6",
    title: "TaskNest",
    slug: "tasknest",
    tagline: "Where intern work becomes measurable.",
    description:
      "A task management and performance portal for engineering fellows: faculty assign sprint work, interns submit deliverables, and approved reviews award XP on a verifiable ledger.",
    longDescription:
      "TaskNest treats intern evaluation like a system, not a spreadsheet. Faculty create tasks with XP and deadlines, interns submit repositories and notes, and reviews award XP atomically on a performance ledger. Under the hood it is a React and Vite frontend on an Express and MongoDB backend with JWT access and refresh tokens, bcrypt hashing, role-based access control, Zod validation, and a cryptographic email verification flow using single-use SHA-256 hashed tokens. Recharts visualises XP velocity, and a 41-test API suite keeps the workflow honest.",
    imageUrl: "/images/certificates/TaskNest.jpg",
    imageAlt: "TaskNest Task Management & Intern Performance Portal",
    status: "Completed",
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Recharts"],
    category: "Full-Stack Platform",
    featured: true,
    color: "blue",
    stats: [
      { label: "API Tests", value: "41" },
      { label: "Auth", value: "JWT + RBAC" },
    ],
    githubUrl: "https://github.com/srushti-dedaniya/TaskNest.git",
    liveUrl: "https://task-nest-sage.vercel.app/",
  },
  {
    id: "4",
    title: "FrameInGoa",
    slug: "frameingoa",
    tagline: "A photo booth that lives in the browser.",
    description:
      "A browser-based identity generator for Hacker House Goa 2026 — upload a photo, get a branded profile frame and Builder ID card, export both as sharp PNGs.",
    longDescription:
      "FrameInGoa started as a hackathon side quest and turned into a genuinely local-first tool. Builders upload a photo and generate a 1080x1080 profile frame with glass caption bars, corner brackets, palm-leaf details, and a grain overlay, plus a Builder ID card with a randomized number and title. Everything runs in the browser: html2canvas renders the exports at 2x supersampling so the PNGs stay crisp, and a pre-filled X share post is generated from the configured app URL. No accounts, no uploads, no backend.",
    imageUrl: "/images/certificates/FrameInGoa.jpg",
    imageAlt: "FrameInGoa Builder Identity Generator",
    status: "Completed",
    techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "React Router", "html2canvas", "React Dropzone"],
    category: "Frontend Tool",
    featured: true,
    color: "purple",
    stats: [
      { label: "Assets", value: "2" },
      { label: "Export", value: "2x" },
    ],
    githubUrl: "https://github.com/NaikAkshata30/HHGOA",
    liveUrl: "https://hhgoa-task1-swart.vercel.app/",
  },
  {
    id: "1",
    title: "Heat Mitigation",
    slug: "heat-mitigation",
    tagline: "Predicting urban heat before it gets worse.",
    description:
      "Urban heat is a data problem before it is a design problem. This platform maps where Mumbai overheats and tests which cooling interventions would actually help.",
    longDescription:
      "Built for the Bhartiya Antariksh Hackathon 2026 (ISRO), this platform pulls satellite imagery (Landsat 8/9, Sentinel-2), OpenStreetMap, weather, and population data together to predict land surface temperature and recommend cooling interventions. The technical core is an XGBoost regressor trained on 11 urban features and explained with SHAP, plus ThermaNet, a CNN that classifies thermal tiles into heat classes with GradCAM visualisations. A React dashboard maps city zones on Leaflet and lets users simulate interventions like cool roofs, green roofs, and urban greening.",
    imageUrl: "/images/certificates/ThermaCity.jpg",
    imageAlt: "ThermaCity Urban Heat Mitigation Dashboard",
    status: "Completed",
    techStack: ["Python", "FastAPI", "XGBoost", "PyTorch", "React", "Leaflet", "Google Earth Engine"],
    category: "AI Platform",
    featured: true,
    color: "red",
    stats: [
      { label: "ML Models", value: "2" },
      { label: "Interventions", value: "5" },
    ],
    githubUrl: "https://github.com/srushti-dedaniya/Heat-Mitigation",
    liveUrl: "https://heat-mitigation.vercel.app/",
  },
  {
    id: "2",
    title: "BagFix Pro",
    slug: "bagfix-pro",
    tagline: "A repair shop's notebook, replaced.",
    description:
      "An Android app that pulls bag repair shops out of paper notebooks and WhatsApp threads — orders, customers, payments, and delivery dates in one place.",
    longDescription:
      "Small repair businesses still track jobs in notebooks and chat threads, which makes it easy to lose a customer, a payment, or a promise. BagFix Pro digitises the whole workflow: intake, repair status, customer history, payments, and delivery tracking. It is built in Kotlin with Room for local storage, Material Design 3 for a familiar Android feel, and RecyclerView-powered lists that stay smooth as order volumes grow. Created for the Mobile Application Development (MAD) Self Learning Activity at Shah and Anchor Kutchhi Engineering College.",
    imageUrl: "/images/certificates/BagFix-Pro.jpg",
    imageAlt: "BagFix Pro Android App Screenshot",
    status: "Completed",
    techStack: ["Kotlin", "Android Studio", "Room Database", "Material Design 3", "SharedPreferences", "RecyclerView"],
    category: "Android App",
    featured: true,
    color: "blue",
    stats: [
      { label: "Screens", value: "10+" },
      { label: "Features", value: "20+" },
    ],
    githubUrl: "https://github.com/srushti-dedaniya/BagFix-Pro",
    downloadUrl: "/apk/BagFixPro.apk",
  },
  {
    id: "7",
    title: "TruthLens AI",
    slug: "truthlens-ai",
    tagline: "Fake-news detection that shows its work.",
    description:
      "An explainable fake-news detector: paste an article, get a Fake/Real verdict with confidence, trust score, and the words that shaped the result.",
    longDescription:
      "TruthLens AI turns a fake-news classifier into a decision-support tool. Articles are vectorised with TF-IDF uni- and bi-grams and classified by a Linear SVM trained on the Kaggle Fake and Real News dataset. SHAP surfaces word-level contributions so users can see why the model leaned fake or real. A FastAPI backend serves predictions, batch requests, dashboard metrics, and live news via GNews with a Google News RSS fallback, while the React frontend pairs the detector with a streaming dashboard and PDF report export.",
    imageUrl: "/images/certificates/TruthLens%20AI.jpg",
    imageAlt: "TruthLens AI Fake News Detection Dashboard",
    status: "Completed",
    techStack: ["React", "Vite", "Tailwind CSS", "FastAPI", "Scikit-learn", "SHAP", "NLTK", "jsPDF"],
    category: "AI Platform",
    featured: true,
    color: "emerald",
    stats: [
      { label: "Accuracy", value: "99.7%" },
      { label: "Explainability", value: "SHAP" },
    ],
    githubUrl: "https://github.com/srushti-dedaniya/TruthLens-AI.git",
  },
  {
    id: "3",
    title: "Ocean Pollution Management System",
    slug: "ocean-pollution",
    tagline: "Awareness, organised into action.",
    description:
      "A Django app that gives ocean-pollution work somewhere to live: educational content, a research library, and a feedback loop for the people who care about it.",
    longDescription:
      "Oceans do not get cleaner without people paying attention. This Django application brings awareness, research, and community feedback into one place: an education section, a hub for uploading and browsing research papers, a survey that captures community input, and authentication for researchers who contribute. Built with Python, Django, SQLite, and server-rendered templates, it is a compact example of turning a cause into a usable product.",
    imageUrl: "/images/certificates/Ocean%20Pollution.jpg",
    imageAlt: "Ocean Pollution Management System Dashboard",
    status: "Completed",
    techStack: ["Python", "Django", "SQLite", "HTML", "CSS", "Django Templates"],
    category: "Web App",
    featured: true,
    color: "purple",
    stats: [
      { label: "Pages", value: "7+" },
      { label: "Features", value: "6+" },
    ],
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7486843987807559680/",
    githubUrl: "https://github.com/srushti-dedaniya/Ocean-Pollution-Management-System",
  },
];
