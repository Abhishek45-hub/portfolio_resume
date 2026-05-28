import {
  Code2,
  Database,
  GraduationCap,
  Layers3,
  Rocket,
  Server,
  Sparkles,
  TerminalSquare,
  Wrench
} from "lucide-react";

export const profile = {
  name: "Abhishek G M",
  title: "Full Stack Developer | AI Enthusiast | Software Engineer",
  email: "abhibhama45@gmail.com",
  github: "https://github.com/Abhishek45-hub/",
  linkedin: "https://www.linkedin.com/in/abhishek-gm-0a4716275",
  resumePath: "/Abhishek_G_M7.pdf"
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" }
];

export const highlights = [
  "Full-stack engineering",
  "AI-powered products",
  "Cloud-ready systems",
  "Agile collaboration"
];

export const summary =
  "Full Stack Developer and AI enthusiast focused on building scalable software systems, backend APIs, responsive web interfaces, and AI-powered applications. Comfortable across the stack with modern JavaScript, Node.js, databases, cloud deployment workflows, Git/GitHub collaboration, and agile development practices. I enjoy turning complex problems into reliable, usable products.";

export const experience = {
  company: "4Good.AI",
  role: "Software Developer Intern (ILP)",
  duration: "Feb 2026 - Present",
  bullets: [
    "Developed scalable full-stack applications with maintainable backend and frontend architecture.",
    "Built backend APIs and responsive frontend interfaces for production-oriented workflows.",
    "Worked with Docker environments to improve local setup consistency.",
    "Collaborated through Git and GitHub workflows including branching, reviews, and version control.",
    "Deployed applications on Vercel and Replit for fast iteration and public demos.",
    "Converted Figma UI designs into polished, responsive web interfaces.",
    "Improved software performance, usability, and overall product quality."
  ]
};

export const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["C", "C++", "Python", "JavaScript", "SQL"]
  },
  {
    title: "Frontend",
    icon: Layers3,
    skills: ["React.js", "HTML", "CSS", "Tailwind CSS"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express.js", "NestJS"]
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB", "MySQL"]
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "GitHub", "Docker", "VS Code", "Vercel", "Replit"]
  },
  {
    title: "Development Practices",
    icon: TerminalSquare,
    skills: ["API Integration", "Debugging", "Agile/SCRUM", "Version Control"]
  }
];

export const projects = [
  {
    title: "E-Commerce Hypermart",
    description:
      "Logistics dashboard for inventory and routing analytics with a real-time ETA and pricing engine for large-scale dataset processing.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-cyan-400 to-blue-500"
  },
  {
    title: "Adaptive Text Summarization with Tailored Readability for Kannada",
    description:
      "Kannada NLP summarization pipeline using a custom translated dataset to generate readability-controlled summaries.",
    stack: ["Python", "NLP"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-violet-400 to-fuchsia-500"
  },
  {
    title: "Event Management System",
    description:
      "Role-based event management platform with admin and student dashboards, authentication, and database integration.",
    stack: ["React", "Node.js", "Express.js", "MySQL"],
    liveUrl: "#",
    githubUrl: "#",
    accent: "from-emerald-400 to-cyan-500"
  }
];

export const education = {
  school: "PES University",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  duration: "2022 - 2026",
  icon: GraduationCap,
  coursework: [
    "Data Structures",
    "Web Development",
    "DBMS",
    "OOP",
    "Cloud Computing",
    "Operating Systems"
  ]
};

export const metrics = [
  { label: "Core Stack", value: "MERN" },
  { label: "Focus", value: "AI + Web" },
  { label: "Deployment", value: "Vercel" }
];

export const principles = [
  { icon: Sparkles, title: "Product polish", text: "Interfaces that feel refined, fast, and intentional." },
  { icon: Rocket, title: "Scalable delivery", text: "Backend and frontend systems designed to grow cleanly." },
  { icon: Code2, title: "Engineering clarity", text: "Readable code, pragmatic decisions, and steady iteration." }
];
