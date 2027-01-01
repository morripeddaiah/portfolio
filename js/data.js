/**
 * ============================================================================
 * PORTFOLIO CONFIGURATION — Morri Peddaiah
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  brand: {
    monogram: "MP",
    fullName: "Morri Peddaiah",
    watermarkName: "MORRI PEDDAIAH",
    year: "2026",
    cityLabel: "KURNOOL, INDIA",
    timeZone: "Asia/Kolkata",
    timeZoneAbbr: "IST",
  },

  hero: {
    topLeftRole: "AI & ML ENGINEER · FULL-STACK & DATA",
    topLeftSub: "B.TECH CSE · IIIT MANIPUR (2023–2027)",
    availability: "OPEN TO ROLES & INTERNSHIPS",
    greeting: "Hello, I'm",
    displayName: "MORRI\nPEDDAIAH",
    subtitle: "RAG · AGENTIC AI · FASTAPI · FULL-STACK",
    tagline:
      "Building end-to-end RAG systems, agentic workflows, QLoRA fine-tuned LLMs, and Dockerized FastAPI apps with automated pytest CI/CD.",
    backdropWord: "PORTFOLIO",
    portraitImage: "./assets/portrait.jpg",
    stats: [
      { value: 18, suffix: "+", label: "automated pytest suites" },
      { value: 11, suffix: "+", label: "GitHub repositories" },
      { value: 13, suffix: "+", label: "verified certificates" },
    ],
  },

  about: {
    indexLabel: "01 / ABOUT",
    heading: "Background &\napproach",
    details: [
      { label: "Studying", value: "B.Tech CSE, IIIT Manipur (2027)" },
      { label: "Based in", value: "Kurnool, Andhra Pradesh" },
      { label: "Speaks", value: "English, Telugu, Hindi" },
      { label: "Focus", value: "Agentic RAG, ML & FastAPI" },
    ],
    workspaceImage: null,
    workspaceBadge: "MP",
    leadParagraph: [
      { text: "I'm a B.Tech CSE undergraduate at ", highlight: false },
      { text: "IIIT Manipur (2023–2027)", highlight: true },
      { text: " building end-to-end ", highlight: false },
      {
        text: "RAG systems, Agentic AI workflows, QLoRA fine-tuned LLMs, and production-tested FastAPI applications.",
        highlight: true,
      },
      {
        text: " From achieving ",
        highlight: false,
      },
      {
        text: "99.89% test accuracy (1.0000 ROC-AUC)",
        highlight: true,
      },
      {
        text: " on multimodal landslide susceptibility mapping to shipping 6 Dockerized FastAPI services backed by 18 pytest suites, I focus on engineering systems that work reliably end-to-end.",
        highlight: false,
      },
    ],
    secondaryParagraph:
      "Across internships at Nexvia Technologies (Data Engineering), Suvidha Foundation (Machine Learning), EDXcellence (AI & ML), YuvaIntern (ML Data Analyst & Software Dev), and VaultofCodes (Web Dev)—plus Deloitte & Accenture Forage simulations—I combine ML/LLM depth with clean backend APIs, React/TypeScript frontends, and strong DSA/DBMS fundamentals.",
  },

  internships: {
    indexLabel: "02 / EXPERIENCE & INTERNSHIPS",
    headingWhite: "MY",
    headingRed: "INTERNSHIPS.",
    sideNote:
      "Experience across Data Engineering, Machine Learning, Full-Stack Software Development, and Agricultural Data Analytics.",
    items: [
      {
        role: "Data Engineering Intern",
        org: "Nexvia Technologies Pvt. Ltd. · Dec 2026 – Jun 2027 (6 Months)",
        bullets: [
          "Remote 6-month internship (Ref: NEX-INT-2026-19540) working on data engineering workflows.",
          "Building cloud-ready pipelines, AI/data integrations, and engineering documentation.",
        ],
        stack: ["Data Engineering", "Pipelines", "Cloud & Automation", "Python"],
      },
      {
        role: "Machine Learning Intern",
        org: "Suvidha Foundation · Dec 2026 – Feb 2027 (2 Months)",
        bullets: [
          "Selected for the remote Machine Learning internship (Ref: SMM2026INT14918).",
          "Developing domain ML solutions and collaborating in daily engineering standups.",
        ],
        stack: ["Machine Learning", "Python", "Model Evaluation"],
      },
      {
        role: "AI & ML Intern",
        org: "EDXcellence · Mar 2026 – Aug 2026 (3+ Months)",
        bullets: [
          "Built modular Python preprocessing, feature engineering, schema validation, and evaluation pipelines.",
          "Completed ML with Python project certification (ID: PRO-1902-D6CEE8EA).",
        ],
        stack: ["Python", "Pandas", "NumPy", "Scikit-learn"],
      },
      {
        role: "Junior ML Data Analyst & Software Dev Intern",
        org: "YuvaIntern · Remote (2 + 2 Months)",
        bullets: [
          "Analyzed agriculture & agribusiness datasets and validated supervised ML metrics in Python.",
          "Built modular application features, resolved bugs, and collaborated via Git branches & PR reviews.",
        ],
        stack: ["Python", "Supervised ML", "Git Workflows", "Data Analysis"],
      },
      {
        role: "Web Development Intern",
        org: "VaultofCodes.in · Aug 2025 (1 Month)",
        bullets: [
          "Implemented database-backed web features and CRUD modules.",
          "Built responsive frontend and server-side workflows with PHP, MySQL, JS, and HTML/CSS.",
        ],
        stack: ["PHP", "MySQL", "JavaScript", "HTML / CSS"],
      },
      {
        role: "Data Analytics Simulations & Neoskillz Selection",
        org: "Deloitte & Accenture (Forage) · Neoskillz (Dec 2026)",
        bullets: [
          "Deloitte & Accenture: Executed forensic anomaly analysis, data cleaning, modeling, and storytelling.",
          "Selected for the Neoskillz Internship Program (Dec 30, 2026).",
        ],
        stack: ["Forensic Analytics", "Data Modeling", "Visualization"],
      },
    ],
  },

  projects: {
    indexLabel: "03 / PROJECTS",
    headingWhite: "THINGS I'VE",
    headingRed: "BUILT.",
    sideNote:
      "AI Agents, Hybrid FAISS RAG, Multimodal Vision/ML, Real-Time WebSockets, and Dockerized FastAPI platforms.",
    subNote:
      "Showing 5 featured builds below — click 'Explore all projects & GitHub repositories' to view all 14+ projects and GitHub repos.",
    items: [
      {
        id: "studyvault-rag",
        title: "STUDYVAULT — HYBRID FAISS RAG",
        shortDesc:
          "Persistent FAISS (IndexFlatIP) + SQLite RAG over PDF, MD & TXT notes with offline TF-IDF/SVD citation fallback.",
        metric: "FAISS",
        metricCaption: "hybrid vector + lexical RAG",
        cardTitle: "StudyVault RAG Chatbot",
        cardDesc:
          "Page-aware overlapping chunking, Gemini embeddings, multi-turn history, and offline TF-IDF/SVD citation fallback returning [Filename, p.X] sources; 2 pytest tests.",
        tags: ["FastAPI", "FAISS", "Gemini", "Docker"],
        carouselTags: ["FAISS RAG", "FastAPI"],
        theme: "mcp",
        codeUrl: "https://github.com/morripeddaiah/notes-rag-chatbot",
        hasDemo: true,
        demoType: "rag",
      },
      {
        id: "landslide-ml",
        title: "LANDSLIDE SUSCEPTIBILITY MAPPING",
        shortDesc:
          "Multimodal RT-DETR vision + XGBoost over SRTM DEM, SoilGrids, GPM & Sentinel-1 SAR across 30 Indian disaster zones.",
        metric: "99.89%",
        metricCaption: "accuracy · 1.0000 ROC-AUC",
        cardTitle: "Landslide Vision & ML",
        cardDesc:
          "Fused RT-DETR vision features with multimodal geospatial signals across 30 Indian disaster zones, served via FastAPI and React/TypeScript/Leaflet.",
        tags: ["RT-DETR", "XGBoost", "FastAPI", "React"],
        carouselTags: ["99.89% Acc", "RT-DETR + XGBoost"],
        theme: "spacecraft",
        codeUrl: "https://github.com/morripeddaiah",
        hasDemo: true,
        demoType: "landslide",
      },
      {
        id: "sentinelpay-fraud",
        title: "SENTINELPAY — UPI & CARD FRAUD",
        shortDesc:
          "Hybrid RandomForest + IsolationForest + security rules scoring UPI/card transactions into 3 risk decision tiers.",
        metric: "3-Tier",
        metricCaption: "APPROVE / OTP / BLOCK",
        cardTitle: "SentinelPay Fraud Engine",
        cardDesc:
          "Real-time fraud risk scoring combining RandomForest, IsolationForest, and velocity/device rules with Chart.js analyst KPIs and 3 pytest suites.",
        tags: ["Scikit-learn", "FastAPI", "IsolationForest", "pytest"],
        carouselTags: ["RandomForest", "Fraud ML"],
        theme: "sos",
        codeUrl: "https://github.com/morripeddaiah/upi-card-fraud-detection",
        hasDemo: true,
        demoType: "fraud",
      },
      {
        id: "swiftbite-live",
        title: "SWIFTBITE LIVE — DISPATCH TRACKER",
        shortDesc:
          "Real-time food delivery tracker streaming courier GPS, Haversine distance, and ETA over FastAPI WebSockets.",
        metric: "6-Stage",
        metricCaption: "live WebSocket GPS lifecycle",
        cardTitle: "SwiftBite Live Tracker",
        cardDesc:
          "Interactive Leaflet/OpenStreetMap UI with click-to-set drop-off pins, animated routes, async courier simulator, Docker, and 2 pytest suites.",
        tags: ["WebSockets", "FastAPI", "Leaflet", "Docker"],
        carouselTags: ["WebSockets", "OpenStreetMap"],
        theme: "flex",
        codeUrl: "https://github.com/morripeddaiah/food-delivery-live-tracking",
        hasDemo: false,
      },
      {
        id: "novacart-ecommerce",
        title: "NOVACART — E-COMMERCE PLATFORM",
        shortDesc:
          "Transactional storefront & admin KPI console with JWT RBAC, atomic inventory, and HMAC-SHA256 payment checks.",
        metric: "HMAC",
        metricCaption: "atomic RBAC & payments",
        cardTitle: "NovaCart Full-Stack",
        cardDesc:
          "Secured with PBKDF2-HMAC-SHA256, HS256 JWT, atomic SQLite stock deductions, Razorpay/Stripe test HMAC verification, and 3 pytest suites.",
        tags: ["FastAPI", "SQLite", "JWT RBAC", "Docker"],
        carouselTags: ["RBAC + HMAC", "Full-Stack"],
        theme: "hotel",
        codeUrl: "https://github.com/morripeddaiah/ecommerce-platform",
        hasDemo: false,
      },
    ],
    allProjectsCatalog: [
      {
        name: "AI Data Analyst Agent",
        stack: "Python · LangChain · LangGraph · Pandas · SQL",
        desc: "Autonomous multi-stage agent (planning, codegen, execution, self-correction) turning NL questions into validated Pandas/SQL queries with input guardrails.",
        url: "https://github.com/morripeddaiah",
      },
      {
        name: "StudyVault — Notes RAG Chatbot",
        stack: "FastAPI · FAISS · SQLite · Gemini · Docker · pytest",
        desc: "Persistent FAISS (IndexFlatIP) hybrid RAG over PDF/MD/TXT with offline TF-IDF/SVD citation fallback.",
        url: "https://github.com/morripeddaiah/notes-rag-chatbot",
      },
      {
        name: "Doctor-Patient Speech-to-EHR LLM",
        stack: "Gemma-2-2B-IT · 4-bit QLoRA · Whisper STT · Streamlit",
        desc: "Fine-tuned google/gemma-2-2b-it on 6,105 bilingual (English & Telugu) clinical dialogues to output ICD-10 JSON EHRs.",
        url: "https://github.com/morripeddaiah/multi-lingual-ehr",
      },
      {
        name: "KCC Advisory Gap Detector",
        stack: "Sentence-Transformers · KMeans · c-TF-IDF · Plotly",
        desc: "6-module NLP pipeline over 1,600+ Kisan Call Centre logs (7 states, 7 crops) with PII redaction and 0–100 Gap Severity Index.",
        url: "https://github.com/morripeddaiah/kcc_-gap_advisory",
      },
      {
        name: "Landslide Susceptibility Mapping",
        stack: "RT-DETR · XGBoost · FastAPI · React · TypeScript · Leaflet",
        desc: "Multimodal geospatial + vision fusion across 30 Indian disaster zones achieving 99.89% accuracy and 1.0000 ROC-AUC.",
        url: "https://github.com/morripeddaiah",
      },
      {
        name: "SentinelPay — UPI & Card Fraud Detection",
        stack: "Python · RandomForest · IsolationForest · FastAPI · Chart.js",
        desc: "Real-time fraud risk scoring and analyst console with APPROVE / STEP_UP_OTP / BLOCK decisions.",
        url: "https://github.com/morripeddaiah/upi-card-fraud-detection",
      },
      {
        name: "SwiftBite Live — Food Delivery Tracking",
        stack: "FastAPI WebSockets · Leaflet · OpenStreetMap · Docker",
        desc: "Live GPS, Haversine ETA, and 6-stage order state machine over WebSockets.",
        url: "https://github.com/morripeddaiah/food-delivery-live-tracking",
      },
      {
        name: "NovaCart — E-Commerce Platform",
        stack: "FastAPI · SQLite · JWT RBAC · PBKDF2 · HMAC-SHA256",
        desc: "Full-stack storefront and admin KPI console with atomic inventory and payment verification.",
        url: "https://github.com/morripeddaiah/ecommerce-platform",
      },
      {
        name: "TalentLens AI — Resume Screener",
        stack: "Python · FastAPI · TF-IDF · NLP · pytest",
        desc: "Automated resume parsing and TF-IDF candidate-job ranking API.",
        url: "https://github.com/morripeddaiah/ai-resume-screener",
      },
      {
        name: "FinPulse — Expense Tracker & Insights",
        stack: "FastAPI · Pydantic v2 · SQLite · Chart.js · pytest",
        desc: "6-month cashflow ledger, recurring rules, budget threshold alerts (≥80%/100%), and CSV export.",
        url: "https://github.com/morripeddaiah/expense-tracker-insights",
      },
      {
        name: "Pothole Detection (Computer Vision)",
        stack: "Python · Deep Learning · OpenCV",
        desc: "Automated road pothole detection model for infrastructure safety.",
        url: "https://github.com/morripeddaiah/pothole_detection",
      },
      {
        name: "CLI Assistant",
        stack: "Python · CLI Tooling",
        desc: "Interactive command-line productivity assistant.",
        url: "https://github.com/morripeddaiah/cli-assistant",
      },
      {
        name: "Sample Store Business Analysis",
        stack: "Python · Pandas · EDA · Visualization",
        desc: "Exploratory retail sales, profit margin, and regional trend analysis.",
        url: "https://github.com/morripeddaiah/sample_store-analysis-",
      },
      {
        name: "Dataset Cleaning Pipeline",
        stack: "Python · Pandas · Data Quality",
        desc: "Automated missing-value handling, deduplication, and schema sanitization workflow.",
        url: "https://github.com/morripeddaiah/data-cleaning-of-a-datset-",
      },
      {
        name: "Amazon Clone Web UI",
        stack: "HTML5 · CSS3 · JavaScript",
        desc: "Responsive e-commerce storefront UI clone.",
        url: "https://github.com/morripeddaiah/amazon-clone-",
      },
    ],
  },

  toolkit: {
    indexLabel: "04 / CAPABILITIES",
    headingWhite: "THE",
    headingRed: "TOOLKIT.",
    sideNote:
      "Full-spectrum AI engineering from LangGraph & QLoRA fine-tuning to Dockerized FastAPI, React, and CI/CD.",
    cards: [
      {
        title: "Agents & Hybrid RAG",
        description:
          "Multi-step planning, self-correction, tool calling, FAISS (IndexFlatIP), hybrid vector + lexical search, and guardrails.",
        tags: ["LangChain", "LangGraph", "FAISS", "Prompt Eng"],
      },
      {
        title: "LLMs, Fine-Tuning & NLP",
        description:
          "4-bit QLoRA fine-tuning, clinical Whisper STT, semantic embeddings, c-TF-IDF, and clustering.",
        tags: ["Gemini API", "Gemma-2-2B", "QLoRA / PEFT", "Sentence-Transformers"],
      },
      {
        title: "ML & Computer Vision",
        description:
          "Supervised & anomaly detection ensembles, RT-DETR vision fusion, and rigorous ROC-AUC / F1 / mAP evaluation.",
        tags: ["PyTorch", "XGBoost", "Scikit-learn", "RT-DETR"],
      },
      {
        title: "Backend, APIs & Security",
        description:
          "High-throughput REST & WebSocket APIs with Pydantic v2, JWT RBAC, PBKDF2, and HMAC-SHA256 verification.",
        tags: ["FastAPI", "WebSockets", "Node.js", "REST APIs"],
      },
      {
        title: "Frontend & Visualization",
        description:
          "Interactive geospatial maps, financial charts, and responsive dashboards.",
        tags: ["React", "TypeScript", "Leaflet", "Plotly / Chart.js"],
      },
      {
        title: "Databases, Testing & MLOps",
        description:
          "Relational & NoSQL schema design, containerized deployments, and automated pytest CI/CD pipelines.",
        tags: ["Docker", "pytest", "GitHub Actions", "MongoDB / SQL"],
      },
    ],
  },

  certificates: {
    indexLabel: "05 / CREDENTIALS",
    headingWhite: "MY",
    headingRed: "CERTIFICATES.",
    items: [
      {
        badge: "DATATHON 2026",
        title: "Karnataka State Police Datathon 2026",
        issuer: "Government of Karnataka",
        period: "Participation & successful submission, Dec 2026.",
        credentialId: "2026H2S05DTH-P00189",
        accent: "red",
      },
      {
        badge: "PROJECT COMPLETION",
        title: "Machine Learning with Python",
        issuer: "EDXcellence",
        period: "Completed ML project (15 Mar 2026 – 20 Aug 2026).",
        credentialId: "PRO-1902-D6CEE8EA",
        accent: "blue",
      },
      {
        badge: "ELITE · 65% SCORE",
        title: "Getting Started with Competitive Programming",
        issuer: "NPTEL · IIT Gandhinagar",
        period: "12-week course, Jul–Oct 2025 (24.2/25 assignments).",
        credentialId: "NPTEL25CS97S558300049",
        accent: "gold",
      },
      {
        badge: "INTERNSHIP",
        title: "1 Month Internship in Web Development",
        issuer: "VaultofCodes.in",
        period: "Completed web development internship starting 05 Aug 2025.",
        credentialId: "VAULT-WEB-2025",
        accent: "red",
      },
      {
        badge: "JOB SIMULATION",
        title: "Data Analytics Job Simulation",
        issuer: "Deloitte · Forage",
        period: "Data analysis & forensic technology tasks, Oct 2025.",
        credentialId: "i8BmsmzFmskF4fEvM",
        accent: "blue",
      },
      {
        badge: "JOB SIMULATION",
        title: "Data Analytics & Visualization Simulation",
        issuer: "Accenture · Forage",
        period: "Cleaning, modeling, visualization & client storytelling, Feb 2025.",
        credentialId: "qEKgGDC9nM6SSTFvX",
        accent: "blue",
      },
      {
        badge: "COURSE PARTICIPATION",
        title: "Yuva AI for All",
        issuer: "INDIAai · Nasscom FutureSkills Prime",
        period: "Emerging technologies & AI fundamentals, Dec 2026.",
        credentialId: "YUVA-AI-2026",
        accent: "gold",
      },
      {
        badge: "MICROSOFT · 40 HOURS",
        title: "Python Programming",
        issuer: "Microsoft · Skill India Digital Hub",
        period: "Completed 40-hour online skilling course, Feb 2026.",
        credentialId: "MS-SIDH-PY-2026",
        accent: "gold",
      },
      {
        badge: "LINKEDIN LEARNING",
        title: "AI Literacy for Everyone",
        issuer: "LinkedIn Learning",
        period: "Your Top AI Questions Answered, Feb 2026.",
        credentialId: "8a834f62...bab1e09",
        accent: "blue",
      },
      {
        badge: "SKILLUP",
        title: "Introduction to Data Science",
        issuer: "Simplilearn SkillUP",
        period: "Completed online data science foundations, Nov 2025.",
        credentialId: "9311328",
        accent: "blue",
      },
      {
        badge: "PROGRAM PARTICIPATION",
        title: "ML with Python Training Program",
        issuer: "EDXcellence",
        period: "Active participant, Mar–Aug 2026.",
        credentialId: "EDX-ML-2026",
        accent: "gold",
      },
      {
        badge: "MONGODB UNIVERSITY",
        title: "Getting Started with MongoDB Atlas",
        issuer: "MongoDB, Inc.",
        period: "Proof of completion, Feb 2025.",
        credentialId: "MDB3yth0lgl2m",
        accent: "green",
      },
      {
        badge: "MONGODB UNIVERSITY",
        title: "MongoDB and the Document Model",
        issuer: "MongoDB, Inc.",
        period: "Proof of completion, Feb 2025.",
        credentialId: "MDB2pn1usp84o",
        accent: "green",
      },
    ],
  },

  journey: {
    indexLabel: "06 / TIMELINE",
    headingWhite: "MY",
    headingRed: "JOURNEY.",
    sideNote: "From starting B.Tech CSE at IIIT Manipur to Agentic AI, Multimodal ML, and Data Engineering.",
    milestones: [
      {
        year: "2023",
        title: "Joined IIIT Manipur",
        description:
          "Started B.Tech in Computer Science & Engineering at IIIT Manipur (DSA, OOP, DBMS, OS, Networks).",
      },
      {
        year: "2025",
        title: "Internships, MongoDB & NPTEL Elite",
        description:
          "Completed VaultofCodes Web Dev & YuvaIntern internships, Deloitte & Accenture simulations, MongoDB certs, and NPTEL Elite CP (65%).",
      },
      {
        year: "2026 H1",
        title: "Agentic RAG, QLoRA & RT-DETR Research",
        description:
          "Shipped StudyVault, SentinelPay, SwiftBite Live, NovaCart, QLoRA Clinical EHR, and RT-DETR Landslide ML (99.89% acc, 18 pytest suites).",
      },
      {
        year: "2026–27",
        title: "KSP Datathon, ML & Data Eng Internships",
        description:
          "Submitted at KSP Datathon 2026, completed EDXcellence ML, and joined Suvidha Foundation (ML), Nexvia Technologies (Data Eng), and Neoskillz.",
      },
    ],
  },

  marquee: [
    "LANGGRAPH",
    "FAISS RAG",
    "QLORA · GEMMA-2",
    "PYTORCH",
    "RT-DETR",
    "XGBOOST",
    "FASTAPI",
    "WEBSOCKETS",
    "REACT · TYPESCRIPT",
    "DOCKER · PYTEST",
    "MONGODB · SQL",
  ],

  contact: {
    headingTop: "LET'S BUILD",
    headingBottom: "SOMETHING SMART.",
    subtitle: "B.Tech CSE (IIIT Manipur, 2027) · Open to AI/ML, Agentic RAG, Data Engineering & Full-Stack roles.",
    email: "peddaiahmorri@gmail.com",
    whatsappUrl: "https://wa.me/918309145927",
    resumeUrl: "#resume",
    socials: [
      { name: "LinkedIn", url: "https://www.linkedin.com/in/morri-peddaiah-0463b5293/", icon: "linkedin" },
      { name: "GitHub", url: "https://github.com/morripeddaiah", icon: "github" },
    ],
    swarmLabel: "THE WHOLE TEAM IS ALREADY HERE",
  },
};
