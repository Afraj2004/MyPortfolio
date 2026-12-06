export type SocialKey = "linkedin" | "github" | "email"

export const portfolioContent = {
  metadata: {
    title: "Afraj Khan — Product Analyst",
    description:
      "Afraj Khan is a Product Analyst in consumer lending, building toward Product Management in fintech and consumer technology.",
    openGraphAlt: "Afraj Khan — Product Analyst | Building toward Product Management",
  },
  accessibility: {
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    homeLink: "Go to Afraj Khan's home section",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    heroSocials: "Social profiles",
    contactSocials: "Contact links",
  },
  site: {
    name: "Afraj Khan",
    mark: "AK",
    role: "Product Analyst",
    navigation: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Experience", href: "#experience" },
      { label: "Case Studies", href: "#case-studies" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Contact", href: "#contact" },
    ],
  },
  socials: {
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/afraj-khan-x/",
      icon: "linkedin",
      external: true,
    },
    github: {
      label: "GitHub",
      href: "https://github.com/Afraj2004",
      icon: "github",
      external: true,
    },
    email: {
      label: "Email",
      href: "mailto:afraj12022004@gmail.com",
      icon: "mail",
      external: false,
    },
  },
  hero: {
    greeting: "Hi 👋, I'm",
    name: "Afraj Khan",
    role: "Product Analyst | Building toward Product Management",
    introduction:
      "I work on consumer fintech products across payments, lending and collections: finding where users drop off, testing what fixes it, and turning findings into product changes.",
    resumeLabel: "Resume",
    resumeHref: "https://drive.google.com/file/d/1Tfrfl1b_7q2EHObkzPLN4HFIXxvKk-ho/view?usp=drive_link",
    projectsLabel: "Explore projects",
    profileImage: "/images/profile-placeholder.png",
    profileAlt:
      "Illustrated profile-photo placeholder, ready to replace with Afraj Khan's portrait.",
    profileBadge: "Product Analyst",
    location: "Bengaluru, India",
    socials: ["linkedin", "github"] as const,
  },
  about: {
    title: "About",
    eyebrow: "Curious about people, systems and what happens next",
    paragraphs: [
      "I'm a Product Analyst at Olyv Financials, a consumer-lending app in Bengaluru, in the Product & Design team. I work across the borrower journey, from repayment setup and payments to lending growth and collections.",
      "My work covers funnel and root-cause analysis, experiment design, policy and impact analysis, PRDs and engineering specs, and post-launch monitoring. I work closely with operations, product, engineering, risk and business teams, as well as external vendors and payment partners, and I contribute to product roadmaps with senior product leadership.",
      "I'm now moving into Product Management in fintech and consumer tech.",
    ],
    emailLabel: "Drop a mail",
    achievementsTitle: "Beyond the day job",
    achievements: [
      {
        title: "Finalist, ZS Campus Beats Case Challenge",
        description: "Recognised as a finalist in a national business case competition.",
      },
      {
        title: "Overall Coordinator, LiGHT Raipur",
        description: "Led a student team running cross-campus outreach and technical events (Jan 2024 to May 2025).",
      },
      {
        title: "Head Management, Abhinay The Dramatics Club",
        description: "Head of management for the club at NIT Raipur (Apr 2024 to May 2025).",
      },
      {
        title: "Head Coordinator, Go Green NIT Raipur",
        description: "Head coordinator of the Go Green team at NIT Raipur (May 2024 to Apr 2025).",
      },
      {
        title: "Certificate of Participation, E-Commerce Data Science (Level 1.1)",
        description: "Participation certificate in an e-commerce data science programme.",
      },
    ],
  },
  experience: {
    title: "Experience",
    eyebrow: "Working across the customer journey",
    description:
      "From onboarding and payments to collections, I turn product questions into clear next steps for the teams closest to the work.",
    roles: [
      {
        title: "Product Analyst, Product & Design",
        company: "Olyv Financials",
        location: "Bengaluru",
        dates: "May 2025 to present",
        bullets: [
          "Contributed to improving the eMandate registration journey (UPI Autopay, debit card, net banking) through bank and authentication-path experiments.",
          "Worked on a dynamic payment-gateway routing system that sends traffic based on recent gateway performance.",
          "Worked on a loan top-up product for existing borrowers: eligibility rules, customer journey, A/B test and rollout.",
          "Contributed to a bot allocation optimizer, a collections-agency benchmarking framework and a behaviour-based customer scoring model for collections decisions.",
          "Built the risk tiers and impact analysis for a pre-due-date customer messaging policy.",
          "Trace drops in key metrics to their root cause and work with engineering on fixes.",
          "Write PRDs and engineering specs; own weekly Collections OKR reporting; contribute to monthly and quarterly roadmaps.",
        ],
      },
      {
        title: "Data Analyst Intern",
        company: "Bureau of Indian Standards (BIS)",
        location: "Raipur",
        dates: "Summer 2024 · 2-month paid internship",
        bullets: [
          "Analysed compliance and certification data to flag quality anomalies across regional manufacturing units, and turned field surveillance data into reports.",
        ],
      },
    ],
  },
  education: {
    title: "Education",
    eyebrow: "A foundation in analytical problem solving",
    items: [
      {
        qualification: "Bachelor of Technology, Chemical Engineering",
        institution: "National Institute of Technology, Raipur",
        dates: "2021 to 2025",
        score: "CPI: 8.81/10",
      },
      {
        qualification: "ISC (12th)",
        institution: "St. Dominic Savio Convent School, Lalitpur",
        dates: "2021",
        score: "92.2%",
      },
      {
        qualification: "ICSE (10th)",
        institution: "St. Dominic Savio Convent School, Lalitpur",
        dates: "2019",
        score: "92.5%",
      },
    ],
  },
  skills: {
    title: "Skills",
    eyebrow: "A toolkit for finding the story in a user journey",
    groups: [
      {
        name: "Product",
        skills: [
          "PRDs",
          "Customer Journey Design",
          "Funnel Optimization",
          "A/B Testing",
          "Experimentation",
          "Root-Cause Analysis",
          "Impact Analysis",
          "KPI Definition",
          "Metric Trees",
          "Roadmapping",
          "Feature Launches",
        ],
      },
      {
        name: "Data & Tools",
        skills: [
          "SQL",
          "BigQuery",
          "ClickHouse",
          "MySQL",
          "Python (Basic)",
          "Tableau",
          "Power BI",
          "Grafana",
          "Excel",
          "JIRA",
          "Confluence",
          "Git",
        ],
      },
      {
        name: "Domain",
        skills: [
          "Consumer Lending",
          "Payments",
          "eMandate",
          "Payment Gateways",
          "Collections",
          "Customer Decisioning",
          "AI Tools (Claude, Gemini, AI coding tools)",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    eyebrow: "From product questions to working prototypes",
    description: "A mix of product thinking, customer journeys and hands-on analysis.",
    items: [
      {
        title: "NipunGo",
        category: "Home-Services Marketplace · Live Prototype",
        image: "/images/nipungo-placeholder.png",
        imageAlt: "Illustrated placeholder artwork for a home-services marketplace booking experience.",
        description:
          "A two-sided marketplace I took from idea to a live product, built with AI coding tools. I owned the concept, scope and user flows: customer booking with Razorpay checkout, worker onboarding with accept/reject, an admin panel with worker verification, and a Gemini-powered chat assistant.",
        tags: ["0-to-1 Product", "Marketplace", "AI-assisted build"],
        links: [
          {
            label: "Live",
            href: "https://nipungo.vercel.app",
            icon: "external",
            external: true,
          },
          {
            label: "GitHub",
            href: "https://github.com/Afraj2004/NipunGo",
            icon: "github",
            external: true,
          },
        ],
      },
      {
        title: "Job Application Automation",
        category: "Job-Search Workflow · AI-assisted",
        image: "/images/job-automation-placeholder.png",
        imageAlt: "Illustrated placeholder artwork for an automated job-application workflow, from job description to tailored email.",
        description:
          "An end-to-end job-search system I designed and built: a Gemini canvas reads a job description, rates fit and drafts personalised opening lines; a Google Sheet tracks jobs and contacts; and Apps Script sends tailored emails with the right resume, checks email validity, detects replies and bounces, and sends follow-ups on its own.",
        tags: ["Automation", "Google Apps Script", "Gemini", "Workflow design"],
        links: [],
      },
      {
        title: "Customer Order & Revenue Analytics",
        category: "Consumer Ordering · Analytics",
        image: "/images/order-analytics-placeholder.png",
        imageAlt: "Illustrated placeholder artwork for consumer order and revenue analytics.",
        description:
          "An end-to-end analysis of a consumer ordering business: purchase frequency, average order value, retention cohorts, and hourly and daily demand patterns, with inventory and pricing recommendations.",
        tags: ["SQL", "Power BI", "Cohort Analysis"],
        links: [
          {
            label: "GitHub",
            href: "https://github.com/Afraj2004/Pizza-Sales-Report",
            icon: "github",
            external: true,
          },
        ],
      },
    ],
  },
  contact: {
    title: "Get in Touch",
    eyebrow: "Let’s build thoughtful products",
    invitation: "Open to APM and product roles in fintech and consumer tech.",
    socials: ["linkedin", "email", "github"] as const,
  },
  footer: {
    copyright: "© 2026 Afraj Khan",
    backToTop: "Back to top",
  },
} as const
