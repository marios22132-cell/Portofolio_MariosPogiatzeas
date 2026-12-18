/**
 * Single source of truth for every piece of content on the site.
 * Facts here come from `public/CV/CV_Marios Pogiatzeas_FU-1-1.pdf` — do not invent additions.
 */

export type NavLink = {
  label: string;
  href: string;
};

/** Nav labels map 1:1 to the section ids rendered in `src/app/page.tsx`. */
export const NAV_LINKS: NavLink[] = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Marios Pogiatzeas",
  eyebrow: "Full-Stack Developer & IT Service Desk Administrator",
  headline: "I build web applications — and keep the systems behind them running.",
  bio: "IT professional with hands-on experience in system administration, infrastructure and technical support across Windows, Microsoft 365, Entra ID and Azure environments. I also build full-stack web apps with React, Next.js and PostgreSQL. Currently IT Administrator at Simplink Ltd.",
  email: "marios1522@hotmail.com",
  github: "https://github.com/marios22132-cell",
  photo: "/image/MariosPhoto.png",
  photoAlt: "Portrait of Marios Pogiatzeas",
  /** Space in the filename has to stay encoded for the browser to resolve it. */
  cv: "/CV/CV_Marios%20Pogiatzeas_FU-1-1.pdf",
} as const;

export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    role: "IT Administrator / IT Support Specialist",
    company: "Simplink Ltd",
    period: "Jun 2026 — Present",
    highlights: [
      "Administer Microsoft 365 and Entra ID for Philippou Law (~150 users, 200+ accounts), managing the full user lifecycle.",
      "Designed and enforced Conditional Access and device compliance policies to secure access to Microsoft 365.",
      "Administer Microsoft Intune for Windows endpoints and deployed Universal Print through Intune, assigning printers to each floor and department by user group.",
      "Manage SharePoint Online and OneDrive.",
      "Configure and maintain office networks: VLAN segmentation (staff, guest, management, VoIP/printers), managed switches with trunk/access ports, inter-VLAN routing and firewall rules.",
      "Set up and manage site-to-client WireGuard VPN on TP-Link Omada gateways, including keys, AllowedIPs and routing.",
      "Building SimpLink Tickets, an in-house IT ticketing and approval system (Employee → Manager approval → IT Agent queue → Resolution) with Next.js, React 19, TypeScript, PostgreSQL, Prisma and Tailwind CSS.",
    ],
  },
  {
    role: "Software Developer / IT Service Desk Administrator Intern",
    company: "Central Bank of Cyprus",
    period: "Jul 2025 — Jan 2026",
    highlights: [
      "Participated in a structured Graduate Program.",
      "Spearheaded a market research and comparative evaluation project for enterprise Data Catalog solutions, driving the organisation's Data Democratisation initiative.",
      "Developed a comprehensive scoring matrix and cost-deployment analysis identifying technical strengths, weaknesses and implementation risks for each platform.",
      "Delivered a final market research report and an executive presentation proposing a high-level target architecture for centralised data discovery and access management.",
      "Managed user accounts, access permissions and directory services with Microsoft Entra ID, and provided IT service desk support to all staff through a ticketing system.",
    ],
  },
  {
    role: "IT Officer",
    company: "University of Neapolis",
    period: "Oct 2022 — Dec 2025",
    highlights: [
      "Provided prompt 1st level IT support to staff and associates, troubleshooting and resolving hardware and software issues.",
      "Monitored local networks and performed maintenance on IT systems to ensure optimal performance.",
      "Participated in the planning and execution of IT infrastructure upgrade and optimisation projects.",
      "Administered user accounts and access rights via Active Directory, enforcing security permissions across departments.",
    ],
  },
  {
    role: "Website Administrator & Customer Support",
    company: "Family Business (Betting Shop)",
    period: "Jul 2016 — Oct 2022",
    highlights: [
      "Managed and maintained the company website, ensuring smooth operation and a good user experience.",
      "Provided prompt customer support, assisting clients with inquiries and resolving issues efficiently.",
      "Managed the daily financial operations and accounting for the business.",
    ],
  },
];

export type Project = {
  title: string;
  context: string;
  description: string;
  tech: string[];
  /** Live deployment, when there is one. */
  demo?: string;
  /** Public source. Absent for client and employer work. */
  repo?: string;
  /** Shown when neither link exists, so the card never looks broken. */
  note?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "SimpLink Tickets",
    context: "Simplink Ltd · In-house software",
    description:
      "An internal IT ticketing and approval system that routes every request from employee to manager approval to the IT agent queue through to resolution.",
    tech: ["Next.js", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "shadcn/ui"],
    note: "Internal tool — not publicly available",
  },
  {
    title: "DishAI",
    context: "SaaS web app · Live",
    description:
      "A QR menu platform for restaurants with an AI assistant that recommends dishes and issues server-validated coupons, plus an admin panel with photo-to-menu import and automatic translation into five languages.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "OpenRouter", "Zod", "Turborepo"],
    demo: "https://dish-ai-rouge.vercel.app",
  },
  {
    title: "Kanaria Developers",
    context: "Corporate website · Live",
    description:
      "A premium marketing site for a luxury real estate development firm, with an interactive map of the property portfolio and a transactional enquiry flow wired straight to the sales inbox.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Google Maps", "Resend"],
    demo: "https://www.kanariadevelopers.com/",
    repo: "https://github.com/marios22132-cell/Kanaria-Developers-Web-Site",
  },
  {
    title: "MMA Gym Platform",
    context: "Full-stack web app",
    description:
      "A booking and commerce platform for an MMA gym: personal trainer scheduling, an online shop for gear and supplements, and role-based dashboards behind authenticated, validated APIs.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "NextAuth", "Zod", "Tailwind CSS"],
    repo: "https://github.com/marios22132-cell/Mma_e-comerce_Web-app",
  },
  {
    title: "Enterprise Data Catalog Evaluation",
    context: "Central Bank of Cyprus",
    description:
      "A comparative evaluation of enterprise data catalog platforms for the bank's Data Democratisation initiative — scoring matrix, cost-deployment analysis, and an executive presentation proposing a target architecture for centralised data discovery and access management.",
    tech: ["Market research", "Solution architecture", "Data governance"],
    note: "Internal project — not publicly available",
  },
  {
    title: "thisIsPaphos",
    context: "Client project · Technical lead",
    description:
      "A full-stack web platform taken from initial architecture and database design all the way through to production deployment.",
    tech: ["React", "Node.js", "Tailwind CSS"],
    note: "Client project — source not public",
  },
  {
    title: "Backend Mastery",
    context: "REST API",
    description:
      "A production-shaped Node.js and Express API over MongoDB, covering JWT authentication, file uploads, transactional email and structured error handling.",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    repo: "https://github.com/marios22132-cell/backend-mastery",
  },
  {
    title: "LSTM vs Transformer",
    context: "BSc thesis · Practical implementation",
    description:
      "The experimental counterpart to my thesis: a side-by-side training and evaluation harness comparing an LSTM against a Transformer on the same sequence task.",
    tech: ["Python", "PyTorch", "scikit-learn", "NumPy"],
    repo: "https://github.com/marios22132-cell/lstm-transformer_comparison",
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const SKILLS: SkillGroup[] = [
  {
    title: "Web Development",
    items: ["React", "Next.js", "Tailwind CSS", "React Native", "Expo"],
  },
  {
    title: "Backend & Databases",
    items: ["Node.js", "MongoDB", "PostgreSQL", "Prisma"],
  },
  {
    title: "Programming",
    items: ["JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Microsoft 365 & Identity",
    items: ["Microsoft 365", "Entra ID", "Intune", "Active Directory", "SharePoint Online"],
  },
  {
    title: "IT Administration & Infrastructure",
    items: ["Windows", "macOS", "Linux", "Azure Portal", "Nginx", "GSuite", "Jira"],
  },
  {
    title: "Networking & Version Control",
    items: ["VLANs", "WireGuard VPN", "TP-Link Omada", "Git / GitHub", "Docker", "Ticketing & monitoring tools"],
  },
];

export const EDUCATION = {
  degree: "BSc Applied Computer Science",
  school: "Neapolis University Pafos",
  period: "Oct 2022 — Oct 2026",
  faculty: "School of Economics, Business and Computer Sciences",
  thesis:
    "Investigation, comprehension and theoretical evaluation of the Transformer architecture, from the foundational “Attention Is All You Need” model to the contemporary variants used in modern AI systems.",
} as const;

export const CERTIFICATIONS = [
  "The Complete JavaScript Course: From Zero to Expert — Jonas Schmedtmann",
  "The Complete Web Development Course — Hitesh Choudhary",
] as const;

export const LANGUAGES = ["Greek", "English"] as const;

export const ADDITIONAL_INFO = [
  "Mixed Martial Arts (MMA) competitor — competed in Quest MMA, Greece's largest MMA organisation, building physical conditioning, strict discipline and resilience under pressure.",
] as const;
