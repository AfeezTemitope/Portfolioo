// All portfolio content lives here, kept in step with the CV.

// Placeholders: anything that is empty, null or starts with "TODO" renders nothing on the site.
// Search this file for "TODO" to find what is still to fill in.
export const isFilled = (v: string | number | null | undefined): boolean =>
  typeof v === "number" ? true : typeof v === "string" ? v.trim() !== "" && !v.trim().startsWith("TODO") : false

export const profile = {
  name: "Bello Afeez Temitope",
  title: "Software engineer",
  location: "Lagos, Nigeria",
  email: "belloafeez28@gmail.com",
  phone: "+234 901 446 5194",
  cv: "/Afeez-Temitope-Bello-CV.pdf",
  photo: "/images/afeez.webp",
  photoAlt: "Bello Afeez Temitope, software engineer and co-founder of Klassrun",
  headline: ["Co-founder of Klassrun.", "Software engineer building production systems in Lagos, Nigeria."],
  subline:
    "I build AI-powered school software for Nigerian schools, and production backends with Python/Django, Node.js and Next.js.",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/AfeezTemitope" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/afeez-bello-548749275/" },
  { label: "X", href: "https://x.com/Temitop58657799" },
  { label: "Medium", href: "https://medium.com/@belloafeez28" },
  { label: "WhatsApp", href: "https://wa.me/2349014465194" },
  { label: "Instagram", href: "https://www.instagram.com/tbelzbby08" },
  { label: "TikTok", href: "https://www.tiktok.com/@afeez_can_code" },
]

// The status board in the hero
export type Status = "Building" | "Live" | "On retainer" | "Handed over"
// Shown in the footer
export const footerSocials = ["GitHub", "LinkedIn", "X", "Medium", "TikTok"]

export const board: { name: string; what: string; status: Status; href?: string }[] = [
  { name: "Samwab", what: "Full stack for a vintage-luxury vault and marketplace", status: "Building" },
  { name: "Klassrun", what: "AI-powered school management SaaS", status: "Live", href: "https://klassrun.com" },
  { name: "Ibeju-Lekki LGA", what: "Official local government website", status: "Handed over", href: "https://ibejulekki.lg.gov.ng/" },
  { name: "MOLEK", what: "School platform with an offline exam app", status: "On retainer", href: "https://molekschools.com" },
]

export type CaseStudy = {
  name: string
  role: string
  dates: string
  summary: string
  points: string[]
  stack: string[]
  href?: string
  hrefLabel?: string
  images?: { src: string; alt: string; width: number; height: number }[]
  logo?: string
  logoAlt?: string
  // Company line under the project name
  company?: string
  // Extra links; a TODO or empty href is not shown
  links?: { label: string; href: string }[]
  // Numbers row; hidden until at least one value is filled
  metrics?: { label: string; value: string | number | null }[]
  // Small note under the project, with an optional link (hidden while TODO)
  note?: { text: string; link?: { label: string; href: string } }
}

export const caseStudies: CaseStudy[] = [
  {
    name: "Klassrun",
    role: "Co-founder and software engineer",
    dates: "Feb 2026 – now",
    summary:
      "An AI-powered school management SaaS for Nigerian schools, now live in production. I own the product end to end, from the API to the release process.",
    points: [
      "Anthropic Claude generates curriculum-aligned lesson notes, schemes of work, exam questions and report card comments; prompt caching and pool tuning cut cost and latency.",
      "Report card generation rebuilt from N+1 queries into one batched transaction across students, subjects and terms.",
      "Moved production to versioned Prisma Migrate and resolved a live enum migration safely.",
    ],
    stack: ["Node.js", "Express", "Prisma", "Neon PostgreSQL", "Next.js", "Tailwind CSS"],
    href: "https://klassrun.com",
    hrefLabel: "Visit klassrun.com",
    company: "Klassrun Technologies Ltd · RC 9463863",
    // TODO: fill in real figures (a number or text like "1,200+"). The row stays hidden until one is filled.
    metrics: [
      { label: "Schools", value: null }, // TODO
      { label: "Students", value: null }, // TODO
      { label: "Teachers", value: null }, // TODO
      { label: "Report cards generated", value: null }, // TODO
      { label: "Lesson notes generated", value: null }, // TODO
    ],
    images: [{ src: "/klassrun-site.webp", alt: "Klassrun website", width: 1600, height: 798 }],
  },
  {
    name: "Ibeju-Lekki Local Government website",
    role: "Full stack, contract",
    dates: "Apr – Aug 2026",
    summary:
      "The official website of Ibeju-Lekki Local Government Area, live on the government domain and run by council staff without a developer.",
    points: [
      "Recovered eight years of council news from a WordPress SQL export with no admin access: 849 articles and 1,700+ photos, nothing lost.",
      "A Sanity CMS with an editorial dashboard that flags posts missing a cover image, alt text or summary.",
      "Worked around the Public Suffix List limit on lg.gov.ng domains and cut DNS over without interrupting council email.",
    ],
    stack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Sanity"],
    href: "https://ibejulekki.lg.gov.ng/",
    hrefLabel: "Visit the council site",
    logo: "/ibeju-lekki-logo.webp",
    logoAlt: "Ibeju-Lekki Local Government logo",
    // TODO: replace TODO_URL with the page on ibejulekki.lg.gov.ng that shows your profile
    links: [{ label: "Credited on the official site", href: "TODO_URL" }],
    images: [{ src: "/ibeju-lekki-site.webp", alt: "Ibeju-Lekki Local Government website", width: 943, height: 917 }],
  },
  {
    name: "MOLEK School Management System",
    role: "Full stack engineer, on retainer",
    dates: "2025 – now",
    summary:
      "Four applications for a Nigerian secondary school: a Django REST API, a React admin dashboard, a React student portal and an offline Electron exam app.",
    points: [
      "The full Nigerian grading system (CA1 + CA2 + OBJ + Theory = 100), class ranking and cumulative report cards across 15+ Django models.",
      "Cumulative grade aggregation cut from 2,100 N+1 lookups to 3 batched queries, about 700 times faster.",
      "Offline exam app with tab-switch and window-blur detection, server-verified timers and bulk Excel/CSV import.",
    ],
    stack: ["Django", "React", "PostgreSQL", "Redis", "Electron", "SQLite"],
    href: "https://molekschools.com",
    hrefLabel: "Visit molekschools.com",
    images: [
      { src: "/molek-admin.webp", alt: "MOLEK admin dashboard", width: 1920, height: 1080 },
      { src: "/molek-cbt.webp", alt: "MOLEK offline exam app", width: 1920, height: 1080 },
    ],
  },
  {
    name: "Samwab",
    role: "Full stack engineer, Django and React",
    dates: "Nov 2026 – now",
    summary:
      "A marketplace where authenticated luxury pieces are stored in a vault, get a digital passport, and can change owner without leaving the shelf. I built the Django API from an empty repository, and I now own the React frontend as well.",
    points: [
      "34 API endpoints by build E34, test-first: 770+ automated tests at 100% line coverage, run on both SQLite and PostgreSQL.",
      "Stripe checkout with idempotency keys so a retried “Pay” never creates a second order, Stripe refunds shown per piece, and Illinois sales tax on every order.",
      "The whole order life cycle: courier booking or collection in person with a photo-ID check, delivery confirmation, a 12-hour return window that a scheduled job closes, and returns with their own checks.",
      "The React 19 and TypeScript frontend (about 25,000 lines, 180 tests) talks to the API through a Cloudflare Worker that keeps the sign-in cookie first-party. I review every pull request against the API contract and I'm leading the move to Next.js.",
      "An append-only audit trail, role-based staff access, and sign-in with Argon2 passwords and TOTP two-step login for staff.",
      "Next: an AI service API, fed with data from the Django backend.",
    ],
    stack: ["Django REST Framework", "PostgreSQL", "Stripe", "React", "TypeScript", "Cloudflare Workers"],
    href: "https://samwabluxury.com",
    hrefLabel: "Visit samwabluxury.com",
    images: [{ src: "/samwab-shop.webp", alt: "Samwab shop page", width: 1600, height: 891 }],
  },
  {
    name: "AYUR healthcare platform",
    role: "Contract backend engineer",
    dates: "Jan – Feb 2026",
    summary:
      "The complete backend for a healthcare app, serving a Flutter mobile app and a web client through one REST API.",
    points: [
      "17 Prisma models and 40+ endpoints covering sign-in, profiles, wallets, care goals, health records and provider onboarding.",
      "Step-locked patient sign-in (OTP, then profile, then PIN) and Paystack wallet top-ups confirmed by webhook.",
      "Health records stored on Cloudinary, shared by permission (view, download, reshare) through signed links that expire.",
    ],
    stack: ["Node.js", "Express", "PostgreSQL", "Prisma", "Paystack", "Cloudinary"],
    note: {
      text: "Backend only, delivered under client confidentiality.",
      // TODO: put the Medium article URL here once it's published; until then only the first sentence shows
      link: { label: "Architecture write-up on Medium.", href: "TODO_MEDIUM_URL" },
    },
    images: [{ src: "/ayur.webp", alt: "AYUR healthcare app", width: 400, height: 225 }],
  },
]

export type Job = {
  title: string
  org: string
  dates: string
  points: string[]
}

export const experience: Job[] = [
  {
    title: "Full stack engineer (Django and React)",
    org: "Samwab, Lagos",
    dates: "Nov 2026 – now",
    points: [
      "Built the Django REST API from an empty repository: 34 endpoints by build E34, PostgreSQL (Neon), deployed on Render.",
      "Test-first: 770+ tests at 100% coverage; every feature ships as a self-checking install with tested rollback.",
      "Stripe checkout and refunds, the order life cycle from payment to delivery, a 12-hour return window and returns.",
      "Now also own the React and TypeScript frontend: code reviews, an audit against the API, and the move to Next.js.",
      "Mentoring a junior developer through each build.",
    ],
  },
  {
    title: "Co-founder and software engineer",
    org: "Klassrun Technologies Ltd, Lagos",
    dates: "Feb 2026 – now",
    points: [
      "Built and run klassrun.com, now live: Node.js/Express + Prisma API, Next.js/TypeScript clients, CI/CD.",
      "Claude-powered lesson notes, exam questions and report comments; prompt caching cut LLM cost and latency.",
      "Pricing strategy and a 36-month, three-scenario revenue model.",
    ],
  },
  {
    title: "Full stack engineer, Ibeju-Lekki LGA website",
    org: "Ibeju-Lekki Local Government (contract)",
    dates: "Apr – Aug 2026",
    points: [
      "Designed, built and handed over the official council website on Next.js 14 and Sanity.",
      "Migrated 849 articles and 1,700+ photos from WordPress with zero content loss.",
      "PWA install, web push, server-side search, sitemaps and weekly backups via GitHub Actions.",
    ],
  },
  {
    title: "Technical instructor and mentor, YOU LEAD programme",
    org: "Ibeju-Lekki Local Government (contract)",
    dates: "Mar 2026",
    points: [
      "Designed and taught a four-week hybrid web development bootcamp for 32 beginners.",
      "Learners went from no code to presenting working projects, including a rebuild of the council's website.",
    ],
  },
  {
    title: "Contract backend engineer, AYUR healthcare platform",
    org: "Lava Stdio",
    dates: "Jan – Feb 2026",
    points: [
      "Complete Node.js/Express + Prisma backend serving a Flutter app and web client: 17 models, 40+ endpoints.",
      "Step-locked patient auth (OTP, profile, PIN), Paystack wallet top-ups with webhook verification.",
      "Health records on Cloudinary with permission-based sharing and signed, expiring download links.",
    ],
  },
  {
    title: "Full stack engineer, on retainer",
    org: "MOLEK Schools, Lagos",
    dates: "Jul 2025 – now",
    points: [
      "Built and maintain the school's four apps: Django REST API, React admin dashboard, React student portal and an offline Electron exam app.",
      "Nigerian grading system, class ranking and cumulative report cards; aggregation cut from 2,100 queries to 3.",
      "Automated daily PostgreSQL backups via GitHub Actions; new features and fixes as the school needs them.",
    ],
  },
  {
    title: "Freelance full stack engineer",
    org: "Self-employed",
    dates: "Jul 2025 – now",
    points: [
      "Budu Elite FC blog (Django REST, React, Redis) and Eco Warrior Africa (Cloudinary media).",
    ],
  },
  {
    title: "Python backend engineer",
    org: "Meerge Africa",
    dates: "May – Jul 2025",
    points: [
      "User management and payments for a food delivery app on Django REST Framework.",
      "Paystack payments, Twilio OTP sign-in, and Redis caching that cut API latency by 40%.",
    ],
  },
]

export const otherProjects = [
  { name: "Budu Elite FC", what: "Football club blog with an admin CMS", href: "https://befa-five.vercel.app/" },
  { name: "Eco Warrior Africa", what: "Climate storytelling platform", href: "https://eco-warrior-8041.onrender.com/" },
  { name: "CS Vault", what: "Final-year project database for LASU computer science", href: "https://csvault.xyz/" },
  { name: "HopeChain", what: "Fundraising dApp on Sui Move", href: "https://hope-chain-2025-sui-hackerton.vercel.app/" },
  { name: "Attendance app", what: "Workplace attendance with timer checks", href: "https://attendanceapp-uok5.onrender.com/" },
]

export const teaching: { text: string; href?: string; hrefLabel?: string }[] = [
  { text: "Technical instructor, YOU LEAD programme (March 2026) — ran a four-week coding bootcamp for 32 beginners." },
  { text: "Python backend instructor — teaching backend fundamentals to beginners." },
  { text: "Coding content on TikTok —", href: "https://www.tiktok.com/@afeez_can_code", hrefLabel: "@afeez_can_code" },
  { text: "Mentoring junior developers through client builds." },
]

export const writing = {
  intro: "Real problems from building software in Nigeria — with the numbers, the mistakes and the fixes.",
  profileUrl: "https://medium.com/@belloafeez28",
}

export const stack: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java"] },
  { group: "Backend", items: ["Python", "Django", "Django REST Framework", "FastAPI", "Flask", "Node.js", "Express", "Spring Boot"] },
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "SQLite", "Redis", "MongoDB", "Prisma", "Supabase"] },
  { group: "Payments and auth", items: ["Stripe", "Paystack", "Webhooks", "django-allauth", "JWT", "OAuth 2.0", "TOTP", "RBAC"] },
  { group: "Delivery", items: ["Docker", "AWS", "GitHub Actions", "Render", "Vercel", "Netlify", "Railway"] },
  { group: "Testing", items: ["Pytest", "Django tests", "TDD", "Jest", "JUnit"] },
]

export const education = [
  { name: "Semicolon Africa", detail: "Software engineering, Techpreneurship Programme (certification pending); Java and Spring Boot capstone", dates: "2024 – 2025" },
  { name: "Henley Business School, University of Reading", detail: "Business Management & Entrepreneurship module (awaiting certification)", dates: "2025" },
  { name: "Lagos State University", detail: "B.Tech., Project Management Technology", dates: "2015 – 2021" },
  { name: "National Youth Service Corps", detail: "Community development and service", dates: "2023" },
]
