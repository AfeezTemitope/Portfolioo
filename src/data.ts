// All portfolio content lives here, kept in step with the CV.

export const profile = {
  name: "Afeez Temitope Bello",
  title: "Full stack software engineer",
  focus: "Python/Django and Next.js",
  location: "Lagos, Nigeria",
  email: "belloafeez28@gmail.com",
  phone: "+234 901 446 5194",
  cv: "/Afeez-Temitope-Bello-CV.pdf",
  intro:
    "I build backends that hold up when real money and real records move through them, and the Next.js and React screens on top. Right now that means the Django backend of Samwab, a vintage-luxury marketplace, and Klassrun, the school management SaaS I co-founded.",
}

export const socials = [
  { label: "GitHub", href: "https://github.com/AfeezTemitope" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/afeez-bello-548749275/" },
  { label: "X", href: "https://x.com/Temitop58657799" },
  { label: "WhatsApp", href: "https://wa.me/2349014465194" },
  { label: "Instagram", href: "https://www.instagram.com/tbelzbby08" },
  { label: "TikTok", href: "https://www.tiktok.com/@afeez_can_code" },
]

// The status board in the hero
export type Status = "Building" | "Live" | "In production" | "Handed over"
export const board: { name: string; what: string; status: Status; href?: string }[] = [
  { name: "Samwab", what: "Django backend for a vintage-luxury vault and marketplace", status: "Building" },
  { name: "Klassrun", what: "AI-powered school management SaaS", status: "Live", href: "https://klassrun.com" },
  { name: "Ibeju-Lekki LGA", what: "Official local government website", status: "Handed over", href: "https://ibejulekki.lg.gov.ng/" },
  { name: "MOLEK", what: "School platform with an offline exam app", status: "In production", href: "https://molekschools.com" },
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
  image?: string
}

export const caseStudies: CaseStudy[] = [
  {
    name: "Samwab",
    role: "Backend engineer, Python/Django",
    dates: "Nov 2026 – now",
    summary:
      "A marketplace where authenticated luxury pieces are stored in a vault, get a digital passport, and can change owner without leaving the shelf. I took the backend from an empty repository to a live API in weeks.",
    points: [
      "770+ automated tests at 100% line coverage, run on both SQLite and PostgreSQL to catch database-specific bugs.",
      "Stripe checkout with webhook-confirmed payments, money stored as integer cents, and idempotency keys so a retried “Pay” can never create a second order.",
      "An append-only audit trail no one can edit or delete, role-based staff access, and django-allauth sign-in with Argon2 and TOTP two-step login for staff.",
      "Catalog, per-item records with a custody state machine, timed drops with mailing-list early access, and an OpenAPI contract the Next.js team builds against.",
    ],
    stack: ["Django REST Framework", "PostgreSQL 16", "Stripe", "Cloudinary", "Render"],
  },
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
  },
  {
    name: "MOLEK School Management System",
    role: "Full stack, solo engineer",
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
    image: "/molek-admin.webp",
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
    title: "Backend engineer (Python/Django)",
    org: "Samwab, Lagos",
    dates: "Nov 2026 – now",
    points: [
      "Django REST API for a vintage-luxury vault and marketplace on PostgreSQL (Neon), deployed on Render.",
      "Test-first: 770+ tests at 100% coverage; every feature ships as a self-checking install with tested rollback.",
      "Stripe checkout with idempotent retries, append-only audit trail, role-based access and two-step login for staff.",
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
    title: "Freelance full stack engineer",
    org: "Self-employed",
    dates: "Jul 2025 – now",
    points: [
      "MOLEK School Management System: Django API, two React apps and an offline Electron exam app.",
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
  { name: "AYUR healthcare backend", what: "Node.js/Express API for a Flutter health app", href: "" },
  { name: "Budu Elite FC", what: "Football club blog with an admin CMS", href: "https://befa-five.vercel.app/" },
  { name: "Eco Warrior Africa", what: "Climate storytelling platform", href: "https://eco-warrior-8041.onrender.com/" },
  { name: "CS Vault", what: "Final-year project database for LASU computer science", href: "https://csvault.xyz/" },
  { name: "HopeChain", what: "Fundraising dApp on Sui Move", href: "https://hope-chain-2025-sui-hackerton.vercel.app/" },
  { name: "Attendance app", what: "Workplace attendance with timer checks", href: "https://attendanceapp-uok5.onrender.com/" },
  { name: "Badify", what: "Flask music search on the Deezer API", href: "https://badify-music-app.onrender.com/" },
  { name: "Movie Discovery Hub", what: "Browse and filter films via TMDB", href: "https://our-fav-hub.vercel.app/" },
]

export const stack: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Python", "Django", "Django REST Framework", "FastAPI", "Flask", "Node.js", "Express", "Spring Boot"] },
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "SQLite", "Redis", "MongoDB", "Prisma", "Supabase"] },
  { group: "Payments and auth", items: ["Stripe", "Paystack", "Webhooks", "django-allauth", "JWT", "OAuth 2.0", "TOTP", "RBAC"] },
  { group: "Delivery", items: ["Docker", "AWS", "GitHub Actions", "Render", "Vercel", "Netlify", "Railway"] },
  { group: "Testing", items: ["Pytest", "Django tests", "TDD", "Jest", "JUnit"] },
]

export const education = [
  { name: "Semicolon Africa", detail: "Software engineering, Techpreneurship Programme (certification pending)", dates: "2024 – 2025" },
  { name: "Henley Business School, University of Reading", detail: "Business Management & Entrepreneurship module (awaiting certification)", dates: "2025" },
  { name: "Lagos State University", detail: "B.Tech., Project Management Technology", dates: "2015 – 2021" },
  { name: "National Youth Service Corps", detail: "Community development and service", dates: "2023" },
]
