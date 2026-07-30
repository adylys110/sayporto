// ============================================================================
// PORTFOLIO DATA CONFIGURATION
// ============================================================================

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  images: string[];          // paths relative to /public
  liveUrl?: string;
  githubUrl?: string;
}

export interface CompetencyItem {
  id: string;
  title: string;
  summary: string;
  iconName: "code" | "palette" | "database";
  detailedSkills: string[];
}

export const portfolioConfig = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL DETAILS
  // --------------------------------------------------------------------------
  name: "ADIB ILYAS",
  subtitle: "FREELANCE FULL-STACK DEVELOPER & UI/UX DESIGNER",
  portfolioYearTag: "DIGITAL PORTFOLIO 2026",
  profileImage: "/assets/foto-muka.jpeg",

  // --------------------------------------------------------------------------
  // 2. ABOUT ME SECTION
  // --------------------------------------------------------------------------
  aboutTitle: "ABOUT ME",
  aboutText:
    "Dedicated digital product specialist focused on creating innovative and aesthetic software solutions. I specialize in efficient full-stack development and user-centered design, delivering clean, high-performance digital experiences tailored to real business needs.",
  aboutPlaceholderNote: "Freelance web developer · Available for projects",

  // --------------------------------------------------------------------------
  // 3. CORE COMPETENCIES
  // --------------------------------------------------------------------------
  competenciesTitle: "CORE COMPETENCIES",
  competencies: [
    {
      id: "web-dev",
      title: "WEB DEVELOPMENT",
      summary: "HTML, CSS, JavaScript, PHP, React, Next.js",
      iconName: "code" as const,
      detailedSkills: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "TypeScript",
        "PHP",
        "React.js",
        "Next.js App Router",
        "Tailwind CSS",
        "Bootstrap",
        "Responsive & Mobile-First Design",
        "Server-Side Rendering (SSR)",
        "RESTful API Integration",
        "Performance & SEO Optimization",
      ],
    },
    {
      id: "ui-ux",
      title: "UI/UX DESIGN",
      summary: "Figma, Wireframing, Prototyping",
      iconName: "palette" as const,
      detailedSkills: [
        "Figma & Design Systems",
        "High-Fidelity Wireframing",
        "Interactive Prototyping",
        "User-Centered Research",
        "Clean Minimalist UI",
        "Responsive Mobile Layouts",
      ],
    },
    {
      id: "db-api",
      title: "DATABASE & API",
      summary: "MySQL, REST APIs, Git",
      iconName: "database" as const,
      detailedSkills: [
        "MySQL & PostgreSQL",
        "REST & GraphQL APIs",
        "Git & GitHub Workflow",
        "Prisma ORM",
        "Docker Containerization",
        "Vercel / Cloud Deployment",
      ],
    },
  ] as CompetencyItem[],

  // --------------------------------------------------------------------------
  // 4. SELECTED PROJECTS
  // --------------------------------------------------------------------------
  projectsTitle: "SELECTED PROJECTS",
  projects: [
    {
      id: "gramasphere-coffe",
      title: "Gramasphere Coffee",
      description:
        "A fully responsive brand website for a local coffee shop, crafted to elevate digital presence through immersive visuals, product storytelling, and a smooth multi-page experience.",
      longDescription:
        "Gramasphere Coffee is a multi-page brand website developed to establish a strong digital identity for a local artisan coffee shop. The project encompasses a hero section with animated transitions, a curated product catalog, an about/brand story section, and a contact page — all built with a warm, handcrafted aesthetic. Emphasis was placed on visual hierarchy, typography pairing, and mobile-first responsiveness to deliver a consistent experience across all screen sizes. Deployed live on Vercel.",
      category: "Web Design & Development",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Brand Identity", "Vercel"],
      images: [
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app.webp",
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app (1).webp",
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app (2).webp",
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app (3).webp",
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app (4).webp",
        "/assets/project/gramasphere-coffe/Macbook-Air-sayli-gramasphere-rzkh.vercel.app (5).webp",
      ],
      liveUrl: "https://sayli-gramasphere-rzkh.vercel.app",
    },
    {
      id: "article-web-adsense",
      title: "Article Publishing Platform",
      description:
        "An SEO-optimized content publishing platform integrated with Google AdSense, built for content creators seeking a clean, reader-friendly interface with structured ad revenue.",
      longDescription:
        "This article publishing platform is engineered to support content monetization through Google AdSense while maintaining an unobtrusive, reader-first experience. Key features include dynamic article categorization, keyword-based search, structured data for SEO, and strategically positioned ad zones that maximize impressions without disrupting readability. The layout prioritizes clean typography and fast page load times, ensuring both user satisfaction and search engine performance. Deployed on Vercel with optimized static generation.",
      category: "Full-Stack Web Development",
      tags: ["Next.js", "TypeScript", "Google AdSense", "SEO", "Vercel", "Static Generation"],
      images: [
        "/assets/project/article-web-adsense/Macbook-Air-prototyped-adsense.vercel.app.webp",
        "/assets/project/article-web-adsense/Macbook-Air-prototyped-adsense.vercel.app (1).webp",
      ],
      liveUrl: "https://prototyped-adsense.vercel.app",
    },
    {
      id: "mobile-web-stock-management",
      title: "Stock Management System",
      description:
        "A cross-platform inventory management system for small businesses, featuring real-time stock tracking, transaction history, and a large-screen optimized dashboard interface.",
      longDescription:
        "This full-stack stock management system provides small business operators with a comprehensive tool to manage inventory, record transactions, and monitor stock levels in real time. The interface is optimized for large-screen displays (TV/monitor) making it ideal for warehouse and retail environments. Core features include product catalog management, stock-in and stock-out recording, transaction logs with timestamps, and low-stock alerts. The system is built with a responsive layout ensuring accessibility from both desktop and mobile devices.",
      category: "Full-Stack Web Application",
      tags: ["React", "Node.js", "MySQL", "REST API", "Dashboard UI", "Replit"],
      images: [
        "/assets/project/mobile-web-stock-manajement/Samsung-Smart-TV-attached-assets--adibilyas100.replit.app.webp",
        "/assets/project/mobile-web-stock-manajement/Samsung-Smart-TV-attached-assets--adibilyas100.replit.app (1).webp",
        "/assets/project/mobile-web-stock-manajement/Samsung-Smart-TV-attached-assets--adibilyas100.replit.app (2).webp",
        "/assets/project/mobile-web-stock-manajement/Samsung-Smart-TV-attached-assets--adibilyas100.replit.app (3).webp",
      ],
    },
    {
      id: "simple-web-3d-promo",
      title: "3D Interactive Product Promo",
      description:
        "A visually immersive promotional landing page that uses 3D CSS transforms and JavaScript animations to deliver a high-impact product showcase experience.",
      longDescription:
        "This promotional web experience is purpose-built to capture attention and drive engagement from the first interaction. Leveraging advanced CSS 3D transforms, JavaScript animation, and parallax scrolling effects, the page features a dynamic product display that responds to user interaction. Section transitions are smooth and deliberate, guiding visitors toward a strong call-to-action. The design follows a bold, minimal aesthetic — intentionally crafted to suit modern product launch campaigns and brand activations.",
      category: "Frontend Development & Creative UI",
      tags: ["HTML5", "CSS3 3D Transforms", "JavaScript", "CSS Animation", "Parallax", "Landing Page"],
      images: [
        "/assets/project/simple-web-3d-promo/Macbook-Air-805c99e2-b872-45ec-a166-c7a252c69a8c-00-1a21u5g69d13r.pike.replit.dev.webp",
        "/assets/project/simple-web-3d-promo/Macbook-Air-805c99e2-b872-45ec-a166-c7a252c69a8c-00-1a21u5g69d13r.pike.replit.dev (1).webp",
        "/assets/project/simple-web-3d-promo/Macbook-Air-805c99e2-b872-45ec-a166-c7a252c69a8c-00-1a21u5g69d13r.pike.replit.dev (2).webp",
        "/assets/project/simple-web-3d-promo/Macbook-Air-805c99e2-b872-45ec-a166-c7a252c69a8c-00-1a21u5g69d13r.pike.replit.dev (3).webp",
      ],
    },
    {
      id: "web-indonesia-data-explore",
      title: "Indonesia Data Explorer",
      description:
        "An interactive data visualization dashboard presenting Indonesian regional statistics through dynamic charts and filters, optimized for large-screen display environments.",
      longDescription:
        "The Indonesia Data Explorer is a presentation-ready dashboard built to visualize and compare regional data across Indonesia. Designed primarily for large-screen and TV viewing, the interface allows users to filter data by province, explore population statistics, economic indicators, and regional growth trends through clean, interactive charts. Navigation is intentionally simplified to support real-time exploration during presentations or briefings. The layout emphasizes data clarity, reducing cognitive load while maximizing information density.",
      category: "Data Visualization & Dashboard UI",
      tags: ["React", "Chart.js", "Data Visualization", "Dashboard", "JavaScript", "Responsive UI"],
      images: [
        "/assets/project/web-indonesia-data-explore/Samsung-Smart-TV-localhost.webp",
        "/assets/project/web-indonesia-data-explore/Samsung-Smart-TV-localhost (1).webp",
      ],
    },
    {
      id: "web-phone-design",
      title: "Smartphone Product Landing Page",
      description:
        "A conversion-focused product landing page for a smartphone brand, structured around key selling points with a clean visual hierarchy and premium UI aesthetic.",
      longDescription:
        "This smartphone product landing page is designed with a singular goal: convert visitors into buyers. The layout is structured across deliberate sections — a full-bleed hero banner, feature highlight cards, a detailed specifications table, customer testimonials, and a clear call-to-action — each crafted to guide the user journey naturally. Typography, spacing, and color contrast were carefully balanced to convey a premium product feel, while keeping the interface approachable and fast to navigate.",
      category: "UI Design & Frontend Development",
      tags: ["HTML5", "CSS3", "JavaScript", "UI/UX Design", "Product Landing Page", "Conversion Design"],
      images: [
        "/assets/project/web-phone-design/Macbook-Air-localhost.webp",
      ],
    },
  ] as ProjectItem[],

  // --------------------------------------------------------------------------
  // 5. CONTACT & FOOTER INFORMATION
  // --------------------------------------------------------------------------
  emailLabel: "adibilyas@icloud.com",
  emailHref: "mailto:adibilyas@icloud.com",

  locationLabel: "Medan, Indonesia",

  footerLinks: [
    { label: "Email", href: "mailto:adibilyas@icloud.com" },
  ],
  copyrightText: `© 2026 ADIB ILYAS. ALL RIGHTS RESERVED.`,
};
