import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: "1",
    title: "Heat Mitigation",
    slug: "heat-mitigation",
    description:
      "An AI-powered urban heat island analysis platform for Mumbai, Thane & Navi Mumbai. Uses satellite imagery and machine learning to predict land surface temperatures and recommend cooling interventions.",
    longDescription:
      "Built for the Bhartiya Antariksh Hackathon 2026 (ISRO), this platform integrates satellite imagery (Landsat 8/9, Sentinel-2), OpenStreetMap, weather, and population data to predict land surface temperatures and recommend cooling interventions. It features an XGBoost regressor that predicts land surface temperature from 11 urban features with SHAP analysis, and ThermaNet, a CNN that classifies thermal tiles into heat classes with GradCAM visualizations. A React dashboard maps city zones on Leaflet and lets users simulate cooling interventions like cool roofs, green roofs, and urban greening.",
    imageUrl: "/images/certificates/ThermaCity.jpg",
    imageAlt: "ThermaCity Urban Heat Mitigation Dashboard",
    status: "Completed",
    techStack: ["Python", "FastAPI", "XGBoost", "PyTorch", "React", "Leaflet", "Google Earth Engine"],
    category: "Web Platform",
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
    description:
      "An Android app for bag repair shop owners to digitally manage repair orders, customers, payments, and delivery tracking.",
    longDescription:
      "BagFix Pro is a mobile application designed specifically for bag repair shop owners. Many small repair businesses still maintain repair records manually in notebooks or WhatsApp chats, making it difficult to track customers, repair status, payments, and delivery dates. This application digitizes the entire repair workflow, allowing shop owners to efficiently manage repair orders, customer history, payments, and reports from a single Android application. Built as part of the Mobile Application Development (MAD) Self Learning Activity at Shah and Anchor Kutchhi Engineering College.",
    imageUrl: "/images/certificates/BagFix-Pro.jpg",
    imageAlt: "BagFix Pro Android App Screenshot",
    status: "Completed",
    techStack: ["Kotlin", "Android Studio", "Room Database", "Material Design 3", "SharedPreferences", "RecyclerView"],
    category: "Mobile App",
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
    id: "3",
    title: "Ocean Pollution Management System",
    slug: "ocean-pollution",
    description:
      "A Django-based web application to raise awareness about ocean pollution, collect community feedback, and share research resources.",
    longDescription:
      "The Ocean Pollution Management System is a Django-based web application designed to raise awareness about ocean pollution, collect community feedback, and share research resources. It features an awareness section with educational content, a research resource hub for uploading and browsing papers, a community survey for collecting feedback, and a user authentication system for researchers. Built with Python, Django, SQLite, HTML, and CSS.",
    imageUrl: "",
    imageAlt: "Ocean Pollution Management System Dashboard",
    status: "Completed",
    techStack: ["Python", "Django", "SQLite", "HTML", "CSS", "Django Templates"],
    category: "Web Platform",
    featured: true,
    color: "purple",
    stats: [
      { label: "Pages", value: "7+" },
      { label: "Features", value: "6+" },
    ],
    liveUrl: "https://www.linkedin.com/feed/update/urn:li:activity:7486843987807559680/",
    githubUrl: "https://github.com/srushti-dedaniya/Ocean-Pollution-Management-System",
  },
  {
    id: "4",
    title: "FrameInGoa",
    slug: "frameingoa",
    description:
      "A web-based builder identity generator for Hacker House Goa 2026. Upload a photo, generate a branded profile frame and Builder ID card, and export them as high-quality PNGs.",
    longDescription:
      "FrameInGoa is a local-first React application built for Hacker House Goa 2026. Builders can upload a profile photo, generate a 1080x1080 branded profile frame with glass-style caption bars, corner brackets, palm-leaf decorations, and a grain overlay, plus a personalized Builder ID card with a randomized Builder number and title. Images are processed entirely in the browser using html2canvas with 2x supersampling for sharper PNG exports, and a pre-filled X share post is generated from the configured app URL. No accounts, no uploads, no backend.",
    imageUrl: "/images/certificates/FrameInGoa.jpg",
    imageAlt: "FrameInGoa Builder Identity Generator",
    status: "Completed",
    techStack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "React Router", "html2canvas", "React Dropzone"],
    category: "Web Platform",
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
    id: "5",
    title: "CivicSmart Portal",
    slug: "civicsmart",
    description:
      "A dashboard that makes it easy for citizens to report issues and track city services. One place for all civic complaints and updates.",
    longDescription:
      "CivicSmart Portal makes it simple for people to interact with their local government. Citizens can report problems, track the status of their complaints, and see what is happening in their neighborhood.",
    imageUrl: "",
    imageAlt: "",
    status: "Completed",
    techStack: ["React", "Python", "FastAPI", "PostGIS"],
    category: "Civic Tech",
    featured: true,
    color: "emerald",
    stats: [
      { label: "Efficiency", value: "+40%" },
      { label: "Uptime", value: "99.9%" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "6",
    title: "TaskNest",
    slug: "tasknest",
    description:
      "A task management and intern performance portal where faculty assign sprint tasks, fellows submit deliverables, and reviews award XP through a verifiable ledger.",
    longDescription:
      "TaskNest is an architectural monograph-grade task management and performance evaluation portal for engineering fellows and research faculty. It features a warm, editorial design system with glassmorphic cards and serif typography. The Node.js/Express backend implements JWT access and refresh tokens, bcrypt password hashing, role-based access control, Zod validation, and a cryptographic email verification protocol using single-use SHA-256 hashed tokens with a 24-hour expiry. Faculty create and assign tasks with XP and deadlines, interns submit repositories and notes, and approved reviews atomically award XP on a performance ledger. It also includes Recharts XP velocity visualizations, notifications, and transactional email delivery via Nodemailer/Resend, backed by a 41-test API verification suite.",
    imageUrl: "/images/certificates/TaskNest.jpg",
    imageAlt: "TaskNest Task Management & Intern Performance Portal",
    status: "Completed",
    techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Recharts"],
    category: "Web Platform",
    featured: true,
    color: "blue",
    stats: [
      { label: "API Tests", value: "41" },
      { label: "Auth", value: "JWT + RBAC" },
    ],
    githubUrl: "https://github.com/srushti-dedaniya/TaskNest.git",
    liveUrl: "https://task-nest-sage.vercel.app/",
  },
];
