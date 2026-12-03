// ============================================================================
// PORTFOLIO DATA & GISCUS CONFIG
// Put your image URLs (or local paths like "./me.jpg"), links, and Giscus IDs
// right here — no need to touch index.html.
// ============================================================================

window.PORTFOLIO_DATA = {
  // 1. GISCUS CONFIG (Used for Contact Messages & optional Graveyard GitHub tab)
  giscus: {
    repo: "MateenSohail-coder/withamdeveloper",
    repoId: "R_kgDOWD_Zhg",
    category: "General",
    categoryId: "DIC_kwDOWD_Zhs4DMeKz",
    mapping: "specific",
    strict: "1",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme: "preferred_color_scheme",
    lang: "en",
    loading: "lazy",
  },

  // 2. INTRO / HOME DATA
  profile: {
    name: "Abdul Mateen",
    role: "CS Student & Full-Stack Web Builder",
    status: "Learning & shipping",
    // Drop your photo URL or local path (e.g. "./assets/avatar.png").
    // Leave "" to display the built-in illustrated character portrait.
    avatarUrl: "./assets/avatar.png",
    headline:
      "Building small things on the web, breaking them, and learning as I go.",
    bio: "Hey, I'm Abdul Mateen — a CS student turning rough ideas into working web apps. Most of what I know comes from shipping projects, watching some fail, and fixing what breaks.",
    currently:
      "Currently putting my energy into Indiemonial, cleaning up my UI details, and learning how real users actually discover products.",
    miniCards: [
      {
        label: "Building",
        value: "Indiemonial",
        color: "#FF90E8",
        target: "product",
      },
      {
        label: "Experiments",
        value: "4 Failed Ideas",
        color: "#D8E2FA",
        target: "graveyard",
      },
      {
        label: "Craft",
        value: "Full-Stack Web",
        color: "#FFC900",
        target: "skills",
      },
    ],
  },

  // 3. GRAVEYARD OF IDEAS (Solid colors, structured story + per-project resources)
  graveyard: [
    {
      id: "local-store-system",
      giscusTerm: "graveyard-local-store-system",
      title: "PakStore",
      handle: "@pakstore",
      year: "2025",
      tag: "E-Commerce",
      avatarUrl: "./assets/pakstore.png",
      avatarEmoji: "🏪",
      bgColor: "#77ecd5c0", // Solid Warm Apricot
      badgeColor: "#B7D7D1",
      shortSummary:
        "Built a store management tool for local shops, but it got too complex for a market Shopify already owns.",
      whyFailed:
        "Over-engineered the feature set while Shopify already dominates e-commerce—and local shopkeepers weren't looking to adopt paid store software.",
      whatHappened:
        "I started building a store management system meant for local retail shops to track inventory and take online orders. The codebase grew heavy quickly, and once I stepped back, it was clear local merchants preferred simple WhatsApp orders while serious sellers already used Shopify.",
      opinionPrompt:
        "Would you ever build custom store software for local shops today, or is that space completely locked down?",
      resources: {
        // Optional live website URL (leave "" to hide Live Site button)
        liveUrl: "",
        // Add GitHub / repo / doc links here (leave [] to hide links)
        links: [],
        // Add 1 or more real image paths/URLs: [{ title: "Dashboard", url: "./store-1.png" }, { title: "Orders", url: "./store-2.png" }]
        // Images with empty url "" are hidden automatically so no empty placeholder box is shown.
        images: [
          { title: "Pakstore", url: "./assets/pakstore.png" },
          { title: "Figma Designing", url: "./assets/pakstore-figma.png" },
        ],
      },
    },
    {
      id: "sooku-school-system",
      giscusTerm: "graveyard-sooku-school-system",
      title: "Sooku",
      handle: "@sooku",
      year: "2025",
      tag: "EdTech",
      avatarUrl: "./assets/Sooku.png",
      avatarEmoji: "🎓",
      bgColor: "#7f8bfcb0", // Solid Periwinkle
      badgeColor: "#6a77e9a9",
      shortSummary:
        "Planned and named a full school management system (Sooku) before hitting the reality of offline school sales.",
      whyFailed:
        "Selling to local schools requires in-person visits, long admin approvals, and on-site training—nearly impossible to scale as a solo student.",
      whatHappened:
        "I planned the entire architecture and named the platform Sooku—covering attendance, fee records, classes, and notices. Before sinking months into building every module, I realized distribution and trust-building with local school principals was a much bigger hurdle than writing the code.",
      opinionPrompt:
        "Do you think local EdTech tools can grow online, or do they always require an offline sales team?",
      resources: {
        liveUrl: "",
        links: [],
        images: [
          { title: "Sooku", url: "./assets/Sooku.png" },
          { title: "Figma Designing", url: "./assets/sooku-figma.png" },
        ],
      },
    },
    {
      id: "tools-cave",
      giscusTerm: "graveyard-tools-cave",
      title: "Tools Cave",
      handle: "@toolscave-web",
      year: "2025",
      tag: "Browser Tools",
      avatarUrl: "./assets/toolscave.png",
      avatarEmoji: "🧰",
      bgColor: "#7ba6fcff", // Solid Mint
      badgeColor: "#3a7bfdb6",
      shortSummary:
        "Actually built and named a browser-based tools site for AdSense income, only to enter a flooded market.",
      whyFailed:
        "The free browser-tool niche is massively flooded with thousands of older sites already owning every search keyword.",
      whatHappened:
        "I coded and named this one Tools Cave—a clean hub of free browser utilities aimed at bringing in organic traffic and earning through AdSense. The tools worked fine, but getting search impressions against established giant tool directories felt like shouting into an ocean.",
      opinionPrompt:
        "Can an indie browser-tools site still rank for AdSense today, or do you need a super tiny niche?",
      resources: {
        liveUrl: "https://tools-cave.am-coders-web.workers.dev/",
        links: [],
        images: [
          { title: "ToolsCave", url: "./assets/toolscave.png" },
          { title: "Live Preview", url: "./assets/toolscave-preview.png" },
        ],
      },
    },
    {
      id: "saas-rental-marketplace",
      giscusTerm: "graveyard-saas-rental-marketplace",
      title: "SaaS Marketplace",
      handle: "@saas-marketplace",
      year: "2026",
      tag: "Marketplace",
      avatarUrl: "./assets/saas-marketplace.PNG",
      avatarEmoji: "🔑",
      bgColor: "#F6D5E4", // Solid Blush Pink
      badgeColor: "#EBB3CD",
      shortSummary:
        "An idea where founders could rent out SaaS products—stalled out as rapid AI growth changed how software gets built.",
      whyFailed:
        "Rapid AI growth made spinning up custom apps fast and cheap, shrinking demand to rent existing micro-SaaS tools—plus I'm still figuring out every reason it didn't click.",
      whatHappened:
        "The goal was a marketplace where founders with idle SaaS codebases could rent them out to operators instead of letting them collect dust. Between AI coding tools lowering the barrier to building from scratch and the hard two-sided marketplace problem, it never gained real traction.",
      opinionPrompt:
        "Honestly I'm still unsure on all the reasons this failed—what's your take on renting SaaS products in the AI era?",
      resources: {
        liveUrl: "",
        links: [{}],
        images: [],
      },
    },
  ],

  // 4. CURRENT PRODUCT — INDIEMONIAL (Primary Solid Pink #FF90E8 + Yellow #FFC900)
  product: {
    name: "Indiemonial",
    url: "https://indiemonial.co",
    status: "Live & Building",
    // Drop your logo image path/URL here (e.g. "./indiemonial-logo.png").
    // It renders inside a crisp WHITE 3D claymorphism frame.
    logoUrl: "./assets/indiemonial.png",
    // Optional product dashboard screenshot URL (e.g. "./indiemonial-dashboard.png").
    // Leave "" to display the built-in interactive Dashboard & Testimonial Wall preview.
    previewImageUrl: "",
    tagline:
      "Collect customer testimonials & showcase clean Walls of Love anywhere in minutes.",
    description:
      "Built for solo makers, creators, and small SaaS founders who want a straightforward way to collect text reviews, browser webcam videos, and social proof without bloated pricing or messy setups.",
    highlights: [
      {
        title: "Text & Video Capture",
        desc: "Share one clean link so clients can submit text or webcam praise.",
      },
      {
        title: "Clean Showcase",
        desc: "Display curated customer quotes, ratings, and avatars in a clean grid.",
      },
      {
        title: "Clean Tag Filtering",
        desc: "Organize client testimonials by launch, product, or tag.",
      },
      {
        title: "Fast Media Hosting",
        desc: "Fast video & screenshot media hosting without surprise fees.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Prisma",
      "Cloudflare R2",
    ],
    sampleTestimonials: [
      {
        author: "Sarah K.",
        role: "Indie Founder",
        quote:
          "Collected 14 video & text reviews in one afternoon. Super clean!",
        rating: 5,
      },
      {
        author: "Bilal M.",
        role: "SaaS Maker",
        quote: "Finally a testimonial dashboard that doesn't feel bloated.",
        rating: 5,
      },
    ],
  },

  // 5. SKILLS
  skills: [
    {
      group: "Frontend & UI",
      icon: "frontend",
      color: "#F7DFC4",
      items: [
        "HTML5 & CSS3",
        "JavaScript",
        "TypeScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Shadcn UI",
        "GSAP",
        "Framer Motion",
      ],
    },
    {
      group: "Backend & APIs",
      icon: "backend",
      color: "#D8E3FA",
      items: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Auth.js / JWT",
        "Shadow DOM Widgets",
        "CORS & Security",
      ],
    },
    {
      group: "Databases & Storage",
      icon: "database",
      color: "#CFECE0",
      items: [
        "PostgreSQL",
        "Prisma ORM",
        "Supabase",
        "MongoDB",
        "Firebase",
        "Cloudflare R2",
      ],
    },
    {
      group: "Workflow & Deploy",
      icon: "workflow",
      color: "#F6D5E4",
      items: [
        "Git & GitHub",
        "Vercel",
        "Cloudflare",
        "Chrome Extensions (MV3)",
        "Figma",
        "Postman",
      ],
    },
  ],

  // 6. CONTACT (X, GitHub, Email)
  contact: {
    giscusTerm: "contact-page-messages",
    email: "amdevbuilds@gmail.com",
    twitterHandle: "@amdevbuilds",
    twitterUrl: "https://x.com/amdevbuilds",
    githubHandle: "@MateenSohail-coder",
    githubUrl: "https://github.com/MateenSohail-coder",
  },
};
