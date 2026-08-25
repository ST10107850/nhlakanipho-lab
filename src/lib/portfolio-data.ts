import botsyncImg from "@/assets/project-botsync-v2.png";
import bakoneImg from "@/assets/project-bakone-v2.png";
import moseleImg from "@/assets/project-mosele-v2.png";
import bteckImg from "@/assets/project-bteck-v2.png";
import dbrsImg from "@/assets/project-dbrs.png";

export const GITHUB_LINK = "https://github.com/ST10107850";
export const LINKEDIN_LINK = "[DEFAULT_LINKEDIN_LINK]";

export const EMAIL = "samuelnhlakanipho08@gmail.com";
export const PHONE = "+27 79 945 3446";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const HERO_PILLS = [
  "TypeScript",
  "React",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Docker",
  "Microsoft Azure",
];

export const SKILL_GROUPS = [
  {
    category: "Programming Languages",
    icon: "Code2",
    tags: [
      "JavaScript",
      "TypeScript",
      "C#",
      "Java",
      "Kotlin",
      "Swift",
      "PHP",
      "SQL",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "Frontend",
    icon: "Layout",
    tags: ["React.js", "Next.js", "TanStack", "Tailwind CSS", "Responsive Design"],
  },
  {
    category: "Backend",
    icon: "Server",
    tags: ["Node.js", "Express.js", "ASP.NET Core", "RESTful API Development", "PHP"],
  },
  {
    category: "Databases",
    icon: "Database",
    tags: ["PostgreSQL (Supabase)", "MongoDB", "MySQL", "Firebase"],
  },
  {
    category: "Mobile",
    icon: "Smartphone",
    tags: ["Flutter", "Android Studio (Kotlin/Java)", "Swift (iOS)", "FlutterFlow"],
  },
  {
    category: "Cloud & DevOps",
    icon: "Cloud",
    tags: ["Microsoft Azure", "Docker", "Git", "GitHub", "CI/CD Pipelines"],
  },
  {
    category: "Tools & Methodologies",
    icon: "Wrench",
    tags: [
      "Agile/Scrum",
      "TDD",
      "Code Reviews",
      "Git/GitHub",
      "Postman",
      "Jira",
      "Figma",
      "VS Code",
    ],
  },
] as const;

export type Project = {
  name: string;
  flagship?: boolean;
  tagline: string;
  role: string;
  period: string;
  features: string[];
  tech: string[];
  challenge: string;
  demo: string;
  github?: string;
  image?: string;
};

export const PROJECTS: Project[] = [
  {
    name: "BotSync",
    flagship: true,
    tagline:
      "A cross-platform mobile trading automation ecosystem connecting MT4/MT5 broker accounts for traders worldwide.",
    role: "Full-Stack Developer (Part-time)",
    period: "June 2026 – Present",
    features: [
      "Connect and manage MT4/MT5 Expert Advisors",
      "Mobile-first monitoring and strategy control",
      "AI chart analysis and market-news context",
      "Trade scheduling, activity logs and live account visibility",
      "Trader, licence and community management",
    ],
    tech: [
      "React",
      "TypeScript",
      "TanStack",
      "Node.js",
      "Express",
      "Docker",
      "PostgreSQL",
      "Flutter",
      "Kotlin (Android Studio)",
      "Swift",
    ],
    challenge:
      "Building consistent, reliable environments across a multi-platform product (web, Android, iOS) — solved via Docker containerization and shared API contracts.",
    demo: "https://bot-sync.com/",
    image: botsyncImg,
  },
  {
    name: "Dough Better Records System",
    tagline:
      "A full-stack bakery operations platform combining inventory, recipes, purchases, sales and employee task management in one role-aware workspace.",
    role: "Full-Stack Developer",
    period: "Production project",
    features: [
      "Role-based access for Management, Supervisors and Employees",
      "Ingredient, PPE and consumables inventory with low-stock alerts",
      "Recipe quantities with automatic stock deduction on sale",
      "Sequential invoicing and purchase receipt uploads",
      "Baking and delivery task workflows from Pending to Completed",
      "Responsive dashboard for sales, inventory and pending work",
    ],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Supabase",
      "PostgreSQL",
      "JWT",
      "Docker",
      "Vercel",
      "Render",
    ],
    challenge:
      "Keeping stock, recipes, purchases, sales and employee work consistent across permission levels. The system centralizes those workflows with role-based access and automatic inventory updates. The Render-hosted containers may take a little longer on the first request while the service starts.",
    demo: "https://dough-master-dbrs.vercel.app/",
    image: dbrsImg,
  },
  {
    name: "Bakone Trades",
    tagline:
      "A full-stack automated trading platform with secure authentication and real-time dashboards.",
    role: "Freelance Full-Stack Developer (Part-time)",
    period: "April 2026 – May 2026",
    features: [
      "JWT authentication",
      "Role-based access control",
      "Real-time data tracking dashboards",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL (Supabase)",
      "Docker",
    ],
    challenge:
      "Optimizing relational schemas and queries for real-time dashboard performance under live trading data.",
    demo: "https://bakonetrades.com/",
    image: bakoneImg,
  },
  {
    name: "Mosele Africa",
    tagline:
      "A crowdfunding and publishing platform helping African authors fund, produce and share original books with readers.",
    role: "Freelance Full-Stack Developer (Part-time)",
    period: "July 2025 – November 2025",
    features: [
      "Author and publishing campaign management",
      "Reader-friendly crowdfunding and donation flows",
      "Secure payment processing",
      "Automated contributor notifications",
    ],
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    challenge:
      "Integrating secure payment processing while keeping the donation UX simple; deployed and monitored on Vercel.",
    demo: "https://moseleafrica.vercel.app/",
    image: moseleImg,
  },
  {
    name: "B Teck",
    tagline: "A software/web development agency website designed and built for a client.",
    role: "Designer & Developer (client project)",
    period: "Client project",
    features: ["Business services showcase", "Branding", "Lead generation"],
    tech: ["React", "TypeScript", "Tailwind CSS"],
    challenge:
      "Translating a young agency's brand into a fast, credible marketing site that converts enquiries.",
    demo: "https://bteck.co.za/",
    image: bteckImg,
  },
];

export const EXPERIENCE = [
  {
    role: "Junior Software Developer",
    company: "Eragateway",
    period: "1 September 2025 – 31 August 2026",
    points: [
      "Built and maintained scalable web applications used in production.",
      "Designed and consumed RESTful APIs across services.",
      "Developed cross-platform Android applications.",
      "Optimized SQL queries and relational schemas for performance.",
      "Delivered work in Agile sprints with code reviews.",
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Tshimologong Digital Innovation Precinct",
    period: "9 July 2024 – 30 June 2025",
    points: [
      "Implemented backend services and RESTful APIs.",
      "Built responsive web applications from design handoffs.",
      "Participated in Agile sprints, stand-ups and retrospectives.",
    ],
  },
  {
    role: "Freelance & Independent Engagements",
    company: "BotSync · DBRS · Bakone Trades · Mosele Africa · B Teck",
    period: "2025 – Present",
    points: [
      "Co-building BotSync, a live multi-platform trading automation product.",
      "Built DBRS to unify bakery inventory, recipes, sales, purchases and staff tasks.",
      "Delivered Bakone Trades: authentication, RBAC and real-time dashboards.",
      "Shipped Mosele Africa: crowdfunding campaigns, payments and notifications.",
    ],
    linkToProjects: true,
  },
];
