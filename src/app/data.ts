
export const profile = {
  email: "carolaymankamel@gmail.com",
  github: "https://github.com/carolayman",
  linkedin: "https://linkedin.com/in/carol-ayman",
  cv: "/Carol-Ayman-Kamel-CV.pdf",
};

export type Project = {
  name: string;
  type: string;
  description: string;
  stats: { value: string; label: string }[];
  stack: string[];
  github: string;
  live?: string;
  image?: string;
  screenshots?: string[];
  visual?: "tickets" | "video";
  featured?: boolean;
  demoAccount?: {
    email: string;
    password: string;
  };
};

export const projects: Project[] = [
  {
    name: "BuyHub",
    type: "E-commerce web application",
    description:
      "A responsive storefront with the full shopping flow: browsing, wishlist, cart, reviews, addresses, coupons and checkout, with NextAuth.js authentication and REST API integration.",
    stats: [
      { value: "77", label: "Performance" },
      { value: "94", label: "Accessibility" },
      { value: "100", label: "Best Practices" },
      { value: "100", label: "SEO" },
    ],
    stack: ["Next.js", "React.js", "TypeScript", "NextAuth.js", "REST API"],
    github: "https://github.com/carolayman/BuyHub",
    live: "https://buyhub-chi.vercel.app/",
    featured: true,
    screenshots: [
      "/buyhub-home.png",
      "/buyhub-products.png",
      "/buyhub-productdetails.png",
      "/buyhub-cart.png",
    ],
    demoAccount: {
      email: "demoo@gmail.com",
      password: "Pa$$w0rd!",
    },
  },
  {
    name: "Linky",
    type: "Social media web application",
    description:
      "Authentication, profiles, photo uploads, posts, comments and likes, built from reusable components with React Query for server state.",
    stats: [],
    stack: ["React.js", "JavaScript", "React Query", "Context API"],
    github: "https://github.com/carolayman/linky-social-app",
    live: "https://linky-social-app.vercel.app/",
    screenshots: [
      "/linky-home.png",
      "/linky-profile.png",
      "/linky-changepassword.png",
    ],
    demoAccount: {
      email: "demoo@gmail.com",
      password: "Pa$$w0rd!",
    },
  },
  {
    name: "Ticketaya",
    type: "Event and match reservation system",
    description:
      "A full-stack booking platform with role-based access control, event and match bookings, and blogging, secured with JWT.",
    stats: [
      { value: "25", label: "REST endpoints" },
      { value: "8", label: "MySQL tables" },
    ],
    stack: ["Django", "DRF", "JWT", "MySQL"],
    github: "https://github.com/carolayman/Ticketaya",
    visual: "tickets",
  },
  {
    name: "NutriPlan",
    type: "Nutrition and recipe web application",
    description:
      "Recipe discovery with search, category filtering and detailed recipe views, powered by TheMealDB API.",
    stats: [],
    screenshots: [
      "/NutriPlan-1.png",
      "/NutriPlan-2.png",
      "/NutriPlan-3.png",
    ],
    stack: ["JavaScript", "HTML5", "Bootstrap", "REST API"],
    github: "https://github.com/carolayman/Nutriplan",
    live: "https://carolayman.github.io/Nutriplan/",
  },
  {
    name: "Beyond GoogLeNet",
    type: "Graduation project · Video summarization",
    description:
      "Benchmarked CLIP, ConvNeXt, S3D and Swin against a GoogLeNet baseline in a team of 6. I contributed to feature extraction, fusion and training, and owned the evaluation.",
    stats: [
      { value: "A+", label: "Grade" },
      { value: "99/100", label: "Score" },
    ],
    stack: ["PyTorch", "CLIP", "ConvNeXt", "Swin", "S3D"],
    github: "https://github.com/carolayman/Grad-Project",
    visual: "video",
  },
];

export const journey = [
  {
    date: "Feb 2026 – Sep 2026",
    kind: "Training",
    title: "Frontend Development Diploma",
    place: "Route Academy",
    text: "React, TypeScript, Tailwind CSS, routing and API integration.",
  },
  {
    date: "Sep 2022 – Jun 2026",
    kind: "Education",
    title: "B.Sc. Computer Science and Artificial Intelligence",
    place: "Helwan University",
    text: "GPA 3.85/4.0, ranked 2nd in the Computer Science Department.",
  },
  {
    date: "2026",
    kind: "Competition",
    title: "Egyptian Collegiate Programming Contest",
    place: "ECPC",
    text: "Team participant.",
  },
  {
    date: "Oct 2024 – May 2025",
    kind: "Certification",
    title: "IBM Data Science Professional Certificate",
    place: "Digital Egypt Pioneers Initiative (DEPI)",
    text: "Python, SQL, data visualization and predictive modeling.",
  },
  {
    date: "Aug 2024 – Sep 2024",
    kind: "Experience",
    title: "Database Instructor",
    place: "Minders Student Activity, Giza",
    text: "Delivered an 8-session database course to 30 students and graduates, with 8 practical assignments covering ERD design, SQL and normalization.",
  },
];
