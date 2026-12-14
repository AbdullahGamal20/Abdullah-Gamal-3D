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
  logo: "/Logo-modern.svg",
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
  { title: "Frameworks", items: ["React.js", "Next.js", "Angular.js"] },
  {
    title: "Creative",
    items: ["Three.js", "React Three Fiber", "GSAP", "Framer Motion"],
  },
  {
    title: "Tooling",
    items: [
      "Tailwind CSS",
      "Bootstrap",
      "Vite",
      "Storybook",
      "Playwright",
      "Git",
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  accent: string; // any CSS color
};

export const projects: Project[] = [
  {
    title: "RealEye — Deepfake Detection Platform",
    description:
      "An AI-powered deepfake detection platform developed as our graduation project at Ain Shams University. Features advanced image and video manipulation detection with up to 97.38% accuracy, Grad-CAM visual explanations, frame-by-frame video analysis, and downloadable reports.",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "Flask",
      "Node.js",
      "MongoDB",
      "Machine Learning",
      "Flutter",
    ],
    href: "https://lnkd.in/p/e3jcpK2i",
    repo: "https://github.com/AbdullahGamal20/DeepFakeApp",
    accent: "#8b5cf6",
  },
  {
    title: "Nakheel — Farm Management Platform",
    description:
      "Built the front-end of a large-scale farm management platform from scratch at Platfarm. Developed modern, responsive interfaces and integrated backend APIs to deliver real-world farm management workflows for the Saudi Arabian market.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API"],
    // href: "",
    // repo: "",
    accent: "#22c55e",
  },
  {
    title: "Electronics E-Commerce Platform",
    description:
      "A full-featured electronics e-commerce platform with a comprehensive admin dashboard. Includes secure authentication, product management, shopping cart, wishlist, order tracking, payment gateway integration, and complete user and admin experiences.",
    tags: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Bootstrap",
    ],
    href: "https://lnkd.in/p/eG3begTq",
    repo: "https://github.com/AbdoTarek2211/E-Commerce-Web-Application/tree/front-end",
    accent: "#06b6d4",
  },
  {
    title: "Decorations — Interior Design Website",
    description:
      "Developed a modern, responsive website for a premium interior and exterior design company in Kuwait. Focused on creating an elegant digital experience, showcasing the company's portfolio through high-quality visuals, optimized image loading, and intuitive navigation.",
    tags: [
      "React",
      "JavaScript",
      "CSS",
      "Responsive Design",
      "Performance Optimization",
    ],
    href: "https://www.decorations-kuwait.com/",
    repo: "https://lnkd.in/p/ePARCCpe",
    accent: "#d4a574",
  },
  {
    title: "Chirp — Social Media Platform",
    description:
      "A social networking application designed to connect users through an interactive social experience. Focused on building dynamic user interfaces and implementing core social media interactions.",
    tags: ["React", "JavaScript", "CSS", "REST API"],
    href: "https://chrip-social-site.vercel.app/",
    repo: "https://github.com/AbdullahGamal20/Chrip-Social-Site",
    accent: "#f472b6",
  },
];

export const experience = [
  {
    role: "Front-End Developer",
    company: "Platfarm",
    period: "2024 — Present",
    summary:
      "Developed the Nakheel farm management platform from scratch using modern front-end technologies. Built responsive, scalable interfaces and integrated APIs to deliver a complete platform now operating in the Saudi Arabian market (SRA).",
  },
  {
    role: "Front-End Developer — Top Performer",
    company: "Eva Pharma",
    period: "Jul 2025 — Oct 2025",
    summary:
      "Participated in Eva Pharma's Hackathon program for the second time, contributing to front-end development and delivering high-quality user interfaces. Recognized as a Top Performer within the Front-End team for outstanding performance and contribution.",
  },
  {
    role: "Front-End Developer",
    company: "RAFIKI",
    period: "Jan 2024 — Oct 2024",
    summary:
      "Contributed to developing an educational platform for Helwan University students. Built features including doctor-student communication, course material uploads and downloads, AI-powered assistance, and a rating system to improve the overall learning experience.",
  },
  {
    role: "Front-End Developer",
    company: "Eva Pharma",
    period: "Jul 2024 — Oct 2024",
    summary:
      "Joined Eva Pharma's Hackathon program as a Front-End Developer, collaborating with a development team to build interactive web applications, implement user interfaces, and deliver functional solutions within an intensive hackathon environment.",
  },
];

export const navLinks = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];
