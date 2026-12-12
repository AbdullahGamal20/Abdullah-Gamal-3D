// ✏️ Edit this file to make the portfolio yours. Everything on the page reads from here.

export const profile = {
  name: "Abdullah Gamal",
  role: "Front-End Developer",
  tagline:
    "Turning creative ideas into pixel-perfect, interactive, and seamless web experiences.",
  email: "abdullah.gamal022003@gmail.com",
  location: "Jiza, Egypt",
  mobile: "+20 1123347691",
  available: true,
  // Put your files in /public and point these at them (e.g. "/profile.jpg")
  logo: "/Logo.svg",
  photo: "/myPhoto3.jpeg",
  photoFallback: "/profile-placeholder.svg",
  socials: [
    { label: "GitHub", href: "https://github.com/AbdullahGamal20" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abdullah-gamal-mohamed/",
    },
    { label: "Facebook", href: "https://www.facebook.com/abdalla.gamal.7121" },
  ],
};

export const about = {
  heading: "Design-minded engineer, obsessed with details.",
  paragraphs: [
    "I'm a front-end developer who enjoys the space between design and engineering: turning pixel-perfect mockups into performant, accessible products people actually enjoy using.",
    "Lately I've been exploring WebGL and creative coding to make interfaces feel alive — without sacrificing Core Web Vitals or usability.",
  ],
  stats: [
    { value: "2+", label: "Years experience" },
    { value: "30+", label: "Projects shipped" },
    { value: "100", label: "Lighthouse goal" },
  ],
};

export const skillGroups = [
  {
    title: "Core",
    items: ["TypeScript", "JavaScript (ES2024)", "HTML5", "CSS3 / Sass"],
  },
  { title: "Frameworks", items: ["React", "Next.js", "Vue / Nuxt", "Astro"] },
  {
    title: "Creative",
    items: ["Three.js", "React Three Fiber", "GSAP", "Framer Motion"],
  },
  {
    title: "Tooling",
    items: ["Tailwind CSS", "Vite", "Storybook", "Playwright", "Git"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
  repo?: string;
  accent: string; // any CSS color
};

export const projects: Project[] = [
  {
    title: "Nebula Dashboard",
    description:
      "Real-time analytics dashboard with streaming charts, role-based views and a design system of 60+ components.",
    tags: ["Next.js", "TypeScript", "D3", "Tailwind"],
    href: "https://example.com",
    repo: "https://github.com/your-username/nebula",
    accent: "#3b82f6",
  },
  {
    title: "Orbit Commerce",
    description:
      "Headless storefront with 3D product viewer, instant search and a checkout that scores 98 on Lighthouse.",
    tags: ["React", "Three.js", "Stripe", "Shopify"],
    href: "https://example.com",
    repo: "https://github.com/your-username/orbit",
    accent: "#38bdf8",
  },
  {
    title: "Pulse Social",
    description:
      "Mobile-first social app with optimistic UI, offline support and buttery 60fps micro-interactions.",
    tags: ["PWA", "React", "Framer Motion", "Supabase"],
    href: "https://example.com",
    accent: "#818cf8",
  },
  {
    title: "Atlas Docs",
    description:
      "Documentation platform with MDX, full-text search and a live component playground used by 10k developers.",
    tags: ["Astro", "MDX", "Algolia", "Storybook"],
    href: "https://example.com",
    repo: "https://github.com/your-username/atlas",
    accent: "#06b6d4",
  },
];

export const experience = [
  {
    role: "Senior Front-End Developer",
    company: "Company Name",
    period: "2024 — Present",
    summary:
      "Leading the web platform team, shipping a design system and cutting bundle size by 40%.",
  },
  {
    role: "Front-End Developer",
    company: "Another Company",
    period: "2022 — 2024",
    summary:
      "Built customer-facing React apps and introduced a performance budget across squads.",
  },
  {
    role: "Junior Developer",
    company: "Studio Name",
    period: "2020 — 2022",
    summary:
      "Crafted marketing sites and interactive campaigns for international brands.",
  },
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];
