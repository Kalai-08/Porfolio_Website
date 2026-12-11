/*
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit this file to update the whole site.
 * ─────────────────────────────────────────────────────────────
 *  Everything here came from your CV (Final_CV.pdf) or from the
 *  README of each public repository. Nothing has been invented.
 *
 *  • To hide anything, set `show: false` (projects) or delete the entry.
 *  • To hide an optional field, set it to "" (empty string).
 *  • Run `npm run check` after editing: it flags missing fields,
 *    leftover placeholders and broken URLs.
 */
window.PORTFOLIO = {
  site: {
    // The public address once deployed, e.g. "https://kalai-08.github.io".
    // Used for social-sharing previews. Leave "" until you deploy.
    url: "https://kalai-08.github.io",
  },

  profile: {
    name: "Jeyaganesh Kalaippiriyan",
    // Short name used in the header and footer.
    shortName: "Kalai-08",
    title: "Computer Science and Engineering undergraduate",
    organisation: "University of Moratuwa",
    location: "Colombo, Sri Lanka",
    // Hero introduction (1–2 sentences).
    intro:
      "I build full-stack web apps with a focus on security, and I enjoy competitive programming. This site collects selected projects and what I'm learning.",
    // About section paragraphs.
    about: [
      "I'm Jeyaganesh Kalaippiriyan, a Computer Science and Engineering undergraduate at the University of Moratuwa. I'm passionate about software development, problem solving and building secure, impactful applications.",
      "My projects range from a FastAPI platform hardened with Argon2, JWTs and role-based access control, to a team e-commerce system on MySQL, to a 4-bit processor designed in VHDL. I've also competed in the ICPC Sri Lanka Asia Regional Contest onsite final.",
      "I'm looking for opportunities to grow my technical and collaborative skills through real-world projects.",
    ],
    currentFocus:
      "Building ForecastIQ with a teammate: a demand-forecasting web app for small shops (FastAPI, PostgreSQL, scikit-learn).",
    photo: {
      jpg: "assets/img/profile-480.jpg",
      jpgSmall: "assets/img/profile-360.jpg",
      webp: "assets/img/profile-480.webp",
      webpSmall: "assets/img/profile-360.webp",
      alt: "Portrait of Jeyaganesh Kalaippiriyan.",
      caption: "",
    },
  },

  links: {
    github: "https://github.com/Kalai-08",
    linkedin: "https://www.linkedin.com/in/kalaiblazer",
    email: "kalaiblazer14@gmail.com",
    // WhatsApp chat link (wa.me, international format without "+" or leading 0).
    whatsapp: "https://wa.me/94778435612",
    // Path or URL to a public CV, e.g. "assets/Jeyaganesh-Kalaippiriyan-CV.pdf".
    // Left empty on purpose: your current CV includes your phone number
    // and street address. Add a public version here when ready.
    resume: "",
  },

  /*
   * PROJECTS
   * show:      true = displayed on the site, false = kept here but hidden.
   * context:   short line shown beside the project (team size, course, status).
   * status:    "" or a short label such as "In progress".
   * built:     what YOU did. Keep it to your own contributions.
   * links.demo: only add URLs you have checked yourself.
 * links.demoLabel: optional button text instead of "Live demo".
 * links.sourceLabel: optional button text instead of "View source".
 * links.adminSource: optional second repository (admin dashboard).
   */
  projects: [
    {
      show: true,
      name: "Secure ML Prediction Platform",
      context: "Security and machine learning",
      status: "",
      summary:
        "A full-stack web app where signed-in users run breast tumour classification (benign vs malignant) behind a hardened API. The model is a simple scikit-learn baseline; the focus is the security of the platform around it. It is a learning project, not a medical tool.",
      built: [
        "Built the app with FastAPI, React and PostgreSQL.",
        "Secured the API with Argon2 password hashing, short-lived JWTs, role-based access control, audit logging and login lockout.",
        "Wrote pytest tests for authentication, access control, prediction and lockout.",
        "Deployed it on Render with a Neon database.",
      ],
      tags: ["Python", "FastAPI", "React", "PostgreSQL", "scikit-learn", "pytest", "Render", "Neon"],
      links: {
        source: "https://github.com/Kalai-08/secure-ml-platform",
        demo: "https://secure-ml-platform-1.onrender.com",
        demoNote: "Free hosting: the first load can take up to a minute.",
      },
    },
    {
      show: true,
      name: "Mora Exams platform",
      context: "Volunteer team, live examination platform",
      status: "",
      summary:
        "An educational examination platform with a public site for exam resources and results, an administration dashboard and a backend. I have contributed to all three.",
      built: [
        "Website: published 2026 science and mathematics papers, download links and instructions in multiple languages, released examination results, and fixed result-page access and Tamil font rendering.",
        "Admin dashboard: built and refined coordinator management, user registration and approval, and marks verification.",
        "Fixed live defects including stream mismapping, crashes on missing data, double submissions and logout issues.",
        "Worked on the backend APIs and databases behind the website and dashboard (private repository).",
        "Supported deployments to Vercel and Netlify.",
      ],
      tags: ["TypeScript", "React", "Astro", "Svelte", "Vite", "Tailwind CSS", "Vercel", "Netlify"],
      links: {
        source: "https://github.com/moraexams/website",
        sourceLabel: "Website source",
        adminSource: "https://github.com/moraexams/admin-frontend",
        demo: "https://moraexams.org",
        demoLabel: "Live site",
        demoNote: "",
      },
    },
    {
      show: true,
      name: "BrightBuy: Texas e-commerce platform",
      context: "Team of 5, Database Systems module",
      status: "",
      summary:
        "A database-driven e-commerce system built as a university database project, with a Next.js storefront, a Node.js/Express API and a MySQL database.",
      built: [
        "Owned the Products, Variants and Catalogue module: transactional product CRUD, variant-level SKUs and stock, flexible attributes, many-to-many categories, server-side search and customer reviews.",
        "Designed constraints and indexes, and removed an N+1 query with batched queries verified using EXPLAIN.",
        "Used soft deletes so that order history is preserved.",
      ],
      tags: ["Next.js", "Node.js", "Express", "MySQL", "Docker", "Vercel", "Render", "Aiven"],
      links: {
        source: "https://github.com/EcommerceSystemforBrightBuy/ecommerce-Site",
        demo: "https://brightbuy-zeta.vercel.app",
        demoNote: "The API runs on free hosting, so the first request can be slow.",
      },
    },
    {
      show: true,
      name: "ForecastIQ",
      context: "Two-person learning project",
      status: "In progress",
      summary:
        "A multi-tenant web app where a small shop uploads its past sales as a CSV file, and the system forecasts demand for the next four weeks and warns when stock is likely to run out.",
      built: [
        "Building every layer together with my teammate, from the FastAPI backend to the data pipeline and models.",
        "Done so far: repository workflow with branch protection and pull-request reviews, the FastAPI backend skeleton, and pytest with GitHub Actions CI.",
        "Next: authentication and roles, CSV validation, forecast models and a dashboard.",
      ],
      tags: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "pytest", "GitHub Actions"],
      links: {
        source: "https://github.com/Kalai-08/forecastiq",
        demo: "",
        demoNote: "",
      },
    },
    {
      show: true,
      name: "Nano Processor",
      context: "Team 49, Semester 2 coursework",
      status: "",
      summary:
        "A 4-bit nano processor in VHDL for FPGA implementation and simulation, with a 12-bit instruction format, a 3-bit program counter, eight registers, a program ROM, status flags and seven-segment display output.",
      built: [
        "Worked on instruction decoding, register-level operations and control logic.",
        "Strengthened my understanding of computer architecture and digital system design.",
      ],
      tags: ["VHDL", "Vivado", "FPGA"],
      links: {
        source: "https://github.com/Kalai-08/advanced_nano_processor_team_49",
        demo: "https://advancednanoprocessorteam49.vercel.app",
        demoLabel: "Project site",
        demoNote: "",
      },
    },
    {
      show: true,
      name: "Smart Campus Event Management Dashboard",
      context: "Semester 2 project",
      status: "",
      summary: "A web-based system to manage and track campus events.",
      built: [
        "Developed the system with a focus on usability, event handling and efficient data management.",
      ],
      tags: ["React", "Node.js", "JavaScript", "Tailwind CSS", "MySQL"],
      links: {
        // Not linked yet: confirm whether github.com/Kalai-08/SCED_Project is this
        // project (its README describes a task-management app).
        source: "",
        demo: "",
        demoNote: "",
      },
    },

    /* ── Hidden until you confirm the details ───────────────── */
    {
      show: false,
      name: "Pintos",
      context: "Operating systems coursework",
      status: "",
      summary:
        "Labs on Pintos, a teaching operating system for x86 originally developed at Stanford. [ADD WHICH ASSIGNMENTS YOU COMPLETED]",
      built: ["[ADD YOUR SPECIFIC CONTRIBUTIONS]"],
      tags: ["C"],
      links: { source: "https://github.com/Kalai-08/Pintos", demo: "", demoNote: "" },
    },
  ],

  skills: [
    { group: "Programming languages", items: ["Python", "Java", "C", "C++", "Go", "TypeScript"] },
    {
      group: "Web technologies",
      items: ["React.js", "Next.js", "Node.js", "Express.js", "FastAPI", "JavaScript", "HTML", "Tailwind CSS", "Astro"],
    },
    { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "SQLAlchemy"] },
    {
      group: "Tools and platforms",
      items: ["Git", "GitHub", "Docker", "Postman", "Vivado", "MySQL Workbench", "Vercel", "Render", "Aiven", "Neon", "pytest", "scikit-learn", "Canva"],
    },
    {
      group: "Areas of interest",
      items: ["Problem solving", "Authentication and access control", "API security"],
    },
  ],

  education: [
    {
      title: "BSc in Computer Science and Engineering",
      org: "University of Moratuwa",
      dates: "2024 – 2029",
      details: ["GPA: 3.57", "Semester 1 GPA: 3.74, Semester 2 GPA: 3.40"],
    },
    {
      title: "GCE Advanced Level, Physical Science stream",
      org: "",
      dates: "",
      details: ["Results: 3A", "Z-score: 2.2000"],
    },
    { title: "GCE Ordinary Level", org: "", dates: "", details: ["Results: 9A"] },
  ],

  experience: [
    {
      title: "Technical Coordinator (volunteer)",
      org: "Mora Exams",
      url: "https://moraexams.org",
      dates: "",
      details: [
        "Maintained the public website and administration dashboard, and worked on the backend and databases.",
        "Released exam resources and results, and fixed production issues during examination periods.",
        "Collaborated with team members under time-sensitive conditions.",
      ],
    },
    {
      title: "Tech Team Member",
      org: "Tamil Literary Association (TLA)",
      url: "",
      dates: "",
      details: [
        "Supported event organisation and technical setup.",
        "Contributed to team-based planning and execution of activities.",
      ],
    },
  ],

  achievements: [
    "Finalist: competed in the ICPC Sri Lanka Asia Regional Contest 2026/27 onsite final (Team Arceus2004, University of Moratuwa).",
    "Finalist: DeploySprint Competition.",
    "Participant: MoraXtreme Competition.",
  ],

  certifications: [
    { name: "Web Development & Python Basics", issuer: "University of Moratuwa" },
    { name: "Go Programming", issuer: "University of Indonesia" },
    { name: "Fundamentals of Accelerated Data Science", issuer: "NVIDIA" },
    { name: "Java & Python", issuer: "HackerRank" },
    { name: "C++", issuer: "Simplilearn" },
  ],

  languages: ["Tamil (native)", "English (proficient)"],
};
