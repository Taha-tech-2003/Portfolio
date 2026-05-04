import type { IconType } from "react-icons";
import {
  SiFigma,
  SiGit,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type Skill = {
  name: string;
  description: string;
  level: number;
  icon: IconType;
  tone: string;
};

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
  metric: string;
};

export type Experience = {
  period: string;
  title: string;
  description: string;
};

export const heroRoles = [
  "Frontend Developer",
  "React Interface Engineer",
  "Next.js Product Builder",
  "UI Motion Specialist",
];

export const aboutStats = [
  { label: "Projects shipped", value: 24, suffix: "+" },
  { label: "Core stack tools", value: 16, suffix: "+" },
  { label: "Interface focus", value: 100, suffix: "%" },
];

export const skills: Skill[] = [
  {
    name: "Next.js",
    description: "App Router, rendering strategy, image performance",
    level: 92,
    icon: SiNextdotjs,
    tone: "text-white",
  },
  {
    name: "React",
    description: "Component systems, hooks, product-grade UI patterns",
    level: 94,
    icon: SiReact,
    tone: "text-cyan-300",
  },
  {
    name: "TypeScript",
    description: "Typed interfaces, safer states, maintainable logic",
    level: 88,
    icon: SiTypescript,
    tone: "text-blue-400",
  },
  {
    name: "Tailwind CSS",
    description: "Responsive systems, dark UI, precise layout craft",
    level: 91,
    icon: SiTailwindcss,
    tone: "text-sky-300",
  },
  {
    name: "GSAP",
    description: "ScrollTrigger, timeline choreography, subtle motion",
    level: 84,
    icon: SiJavascript,
    tone: "text-yellow-300",
  },
  {
    name: "Figma",
    description: "Design handoff, visual polish, interaction thinking",
    level: 86,
    icon: SiFigma,
    tone: "text-pink-300",
  },
  {
    name: "Vercel",
    description: "Preview deploys, production hosting, performance checks",
    level: 82,
    icon: SiVercel,
    tone: "text-white",
  },
  {
    name: "Git",
    description: "Clean branches, reviewable changes, release discipline",
    level: 89,
    icon: SiGit,
    tone: "text-orange-400",
  },
];

export const projects: Project[] = [
  {
    title: "Zeitblast Dashboard",
    description:
      "A dense SaaS dashboard experience for lead generation workflows, analytics, and team operations.",
    image: "/Dashboard2.png",
    tags: ["Next.js", "Dashboard", "SaaS"],
    metric: "Operational UI",
  },
  {
    title: "Work Sage",
    description:
      "A polished web product interface with responsive pages, clear hierarchy, and fast scanning patterns.",
    image: "/worksageWeb.png",
    tags: ["React", "Landing", "UI System"],
    metric: "Product web",
  },
  {
    title: "Meenk Mobile",
    description:
      "A mobile-focused interface with careful spacing, strong visual rhythm, and reusable app screens.",
    image: "/meenkApp.png",
    tags: ["Mobile", "Interface", "Product"],
    metric: "App design",
  },
];

export const experience: Experience[] = [
  {
    period: "Now",
    title: "Frontend Developer",
    description:
      "Building responsive product interfaces with React, Next.js, Tailwind CSS, and motion systems.",
  },
  {
    period: "2025",
    title: "Full-stack Product Work",
    description:
      "Connected frontend polish with APIs, auth flows, dashboards, and database-backed workflows.",
  },
  {
    period: "2024",
    title: "UI Engineering Foundation",
    description:
      "Focused on component structure, design translation, performance, and project delivery habits.",
  },
];
