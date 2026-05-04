"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Menu,
  Monitor,
  Music,
  Server,
  Smartphone,
  Sun,
  TerminalSquare,
  X,
} from "lucide-react";
import {
  SiDocker,
  SiExpress,
  SiFigma,
  SiFirebase,
  SiFlutter,
  SiFramer,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import SiteSearch from "@/components/navigation/SiteSearch";

const sections = [
  { href: "", name: "Introduction" },
  { href: "tech-stack", name: "Skills" },
  { href: "Projects", name: "Projects" },
  { href: "stats", name: "Git Stats" },
];

const featuredStacks = [
  {
    title: "Frontend",
    description: "Interactive product interfaces with fast iteration loops.",
    icon: Monitor,
    tools: ["Next.js", "React", "TypeScript", "Tailwind"],
  },
  {
    title: "Backend",
    description: "APIs, auth flows, realtime data, and service integrations.",
    icon: Server,
    tools: ["Node.js", "Express", "MongoDB", "Firebase"],
  },
  {
    title: "Mobile",
    description: "Cross-platform app screens and production-ready UI systems.",
    icon: Smartphone,
    tools: ["Flutter", "React Native", "Firebase"],
  },
];

const stackGroups = [
  {
    title: "Build Surfaces",
    eyebrow: "Core app work",
    icon: Layers3,
    items: [
      {
        name: "Next.js",
        detail: "App Router, server rendering, image optimization",
        icon: SiNextdotjs,
        tone: "text-white",
      },
      {
        name: "React",
        detail: "Component systems, hooks, reusable UI patterns",
        icon: SiReact,
        tone: "text-sky-300",
      },
      {
        name: "TypeScript",
        detail: "Typed interfaces and safer product logic",
        icon: SiTypescript,
        tone: "text-blue-400",
      },
      {
        name: "Tailwind CSS",
        detail: "Responsive layouts and polished visual systems",
        icon: SiTailwindcss,
        tone: "text-cyan-300",
      },
    ],
  },
  {
    title: "Application Logic",
    eyebrow: "Services and data",
    icon: Braces,
    items: [
      {
        name: "Node.js",
        detail: "Runtime for APIs, jobs, and backend utilities",
        icon: SiNodedotjs,
        tone: "text-green-400",
      },
      {
        name: "Express",
        detail: "REST APIs, routing, middleware, and integrations",
        icon: SiExpress,
        tone: "text-zinc-100",
      },
      {
        name: "MongoDB",
        detail: "Document data modeling and app persistence",
        icon: SiMongodb,
        tone: "text-emerald-400",
      },
      {
        name: "Firebase",
        detail: "Auth, storage, realtime workflows, and hosting support",
        icon: SiFirebase,
        tone: "text-amber-300",
      },
    ],
  },
  {
    title: "Mobile And Product",
    eyebrow: "Client experiences",
    icon: Code2,
    items: [
      {
        name: "Flutter",
        detail: "Cross-platform mobile UI and app prototypes",
        icon: SiFlutter,
        tone: "text-sky-400",
      },
      {
        name: "React Native",
        detail: "Native-feeling product flows with React patterns",
        icon: SiReact,
        tone: "text-cyan-300",
      },
      {
        name: "Figma",
        detail: "Wireframes, handoff, UI polish, and design systems",
        icon: SiFigma,
        tone: "text-pink-300",
      },
      {
        name: "Framer",
        detail: "Motion ideas, landing pages, and interaction prototypes",
        icon: SiFramer,
        tone: "text-purple-300",
      },
    ],
  },
  {
    title: "Workflow",
    eyebrow: "Ship and operate",
    icon: TerminalSquare,
    items: [
      {
        name: "Git",
        detail: "Branching, review flows, and careful release history",
        icon: SiGit,
        tone: "text-orange-400",
      },
      {
        name: "Vercel",
        detail: "Preview deploys, production hosting, and web performance",
        icon: SiVercel,
        tone: "text-white",
      },
      {
        name: "Docker",
        detail: "Repeatable development and service environments",
        icon: SiDocker,
        tone: "text-blue-300",
      },
      {
        name: "Postman",
        detail: "API testing, collections, and integration checks",
        icon: SiPostman,
        tone: "text-orange-300",
      },
    ],
  },
];

const quickTools = [
  { label: "JavaScript", icon: SiJavascript, tone: "text-yellow-300" },
  { label: "Supabase", icon: SiSupabase, tone: "text-emerald-300" },
  { label: "Databases", icon: Database, tone: "text-indigo-300" },
  { label: "CLI", icon: TerminalSquare, tone: "text-zinc-200" },
];

const gravityTools = [
  {
    label: "React",
    icon: SiReact,
    tone: "text-cyan-300",
    position: "left-[64%] top-[5%]",
    duration: "8.8s",
    delay: "0s",
  },
  {
    label: "Next",
    icon: SiNextdotjs,
    tone: "text-white",
    position: "left-[78%] top-[28%]",
    duration: "9.5s",
    delay: "-2.2s",
  },
  {
    label: "Node",
    icon: SiNodedotjs,
    tone: "text-green-300",
    position: "left-[58%] top-[58%]",
    duration: "10.2s",
    delay: "-4.1s",
  },
  {
    label: "Docker",
    icon: SiDocker,
    tone: "text-blue-300",
    position: "left-[88%] top-[65%]",
    duration: "9.1s",
    delay: "-1.3s",
  },
  {
    label: "Figma",
    icon: SiFigma,
    tone: "text-pink-300",
    position: "left-[70%] top-[82%]",
    duration: "11s",
    delay: "-5.4s",
  },
];

function getSectionHref(section) {
  return `/${section.href.toLowerCase().replace(/\s+/g, "-")}`;
}

function Header({ isMobileMenuOpen, setIsMobileMenuOpen }) {
  return (
    <>
      <header className="hidden lg:flex fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 px-6 py-3 z-50 items-center gap-6">
        <a href="/" className="flex items-center gap-2">
          <ArrowUpRight size={24} strokeWidth={1.5} />
          <span className="text-white font-semibold text-sm">tahatahir.dev</span>
        </a>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="#"
            className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            Resume <ExternalLink size={12} />
          </a>
        </div>

        <div className="flex-1 max-w-md mx-4 ml-auto">
          <SiteSearch />
        </div>

        <div className="flex items-center gap-4">
          {[Music, Sun, Github, Linkedin].map((Icon, idx) => (
            <button
              key={idx}
              type="button"
              aria-label="Header action"
              className="group flex items-center justify-center hover:bg-emerald-200 text-sm text-gray-400 border border-white/10 p-3 rounded-full cursor-pointer transition-colors"
            >
              <Icon
                size={18}
                className="text-gray-400 group-hover:text-emerald-900 transition-colors"
              />
            </button>
          ))}
        </div>
      </header>

      <header className="lg:hidden fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 px-4 py-4 flex items-center justify-between z-50">
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-300 hover:text-white"
          aria-label="Toggle navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <a href="/" className="text-white text-sm font-semibold">
          tahatahir.dev
        </a>
        <div className="flex gap-4">
          {[Music, Sun, Github].map((Icon, idx) => (
            <Icon
              key={idx}
              size={20}
              className="text-gray-400 hover:text-white cursor-pointer"
            />
          ))}
        </div>
      </header>
    </>
  );
}

function Sidebar() {
  return (
    <aside className="hidden lg:flex fixed left-0 top-[57px] z-40 h-[calc(100dvh-57px)] w-64 flex-col overflow-hidden border-r border-white/10 bg-black/90 backdrop-blur-xl">
      <div className="flex-1 overflow-y-auto p-6">
        <h3 className="text-white font-semibold text-sm mb-3">Sections</h3>
        <nav className="space-y-1">
          {sections.map((section, idx) => (
            <a
              key={section.href}
              href={getSectionHref(section)}
              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                idx === 1
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {section.name}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}

function MobileMenu({ setIsMobileMenuOpen }) {
  return (
    <div className="lg:hidden fixed inset-0 bg-black z-40 pt-20 px-4">
      <nav className="space-y-1">
        {sections.map((section) => (
          <a
            key={section.href}
            href={getSectionHref(section)}
            className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {section.name}
          </a>
        ))}
      </nav>
    </div>
  );
}

function StackCard({ stack }) {
  const Icon = stack.icon;

  return (
    <article className="gravity-card glass-surface rounded-lg p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.075]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] text-stone-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <Icon size={22} />
        </div>
        <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-gray-400">
          Active
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-white">{stack.title}</h3>
      <p className="mt-2 min-h-12 text-sm leading-6 text-gray-400">
        {stack.description}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {stack.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-gray-300 backdrop-blur"
          >
            {tool}
          </span>
        ))}
      </div>
    </article>
  );
}

function ToolRow({ item }) {
  const Icon = item.icon;

  return (
    <div className="flex items-center justify-between gap-4 border-t border-white/10 px-1 py-4 first:border-t-0">
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-11 w-11 flex-none items-center justify-center rounded-md border border-white/10 bg-black/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
          <Icon className={`h-5 w-5 ${item.tone}`} />
        </div>
        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-white">
            {item.name}
          </h4>
          <p className="mt-1 text-sm leading-5 text-gray-500">{item.detail}</p>
        </div>
      </div>
      <button
        type="button"
        className="hidden flex-none rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
      >
        View
      </button>
    </div>
  );
}

function StackGroup({ group }) {
  const Icon = group.icon;

  return (
    <section className="gravity-card glass-surface rounded-lg p-5">
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 bg-white/[0.06] text-stone-100">
          <Icon size={20} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-gray-500">
            {group.eyebrow}
          </p>
          <h3 className="text-lg font-semibold text-white">{group.title}</h3>
        </div>
      </div>
      <div>
        {group.items.map((item) => (
          <ToolRow key={item.name} item={item} />
        ))}
      </div>
    </section>
  );
}

function GravityField() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
      {gravityTools.map((tool) => {
        const Icon = tool.icon;

        return (
          <div
            key={tool.label}
            className={`gravity-chip absolute ${tool.position} inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-3 py-2 text-xs text-gray-200 shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-md`}
          >
            <Icon className={`h-4 w-4 ${tool.tone}`} />
            {tool.label}
          </div>
        );
      })}
    </div>
  );
}

export default function TechStack() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const totalTools = useMemo(
    () => stackGroups.reduce((total, group) => total + group.items.length, 0),
    []
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_34%),linear-gradient(180deg,#050505_0%,#0b0b0a_45%,#000_100%)] text-gray-300 flex flex-col lg:h-screen lg:overflow-hidden">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {isMobileMenuOpen && (
        <MobileMenu setIsMobileMenuOpen={setIsMobileMenuOpen} />
      )}

      <div className="flex flex-1 pt-16 lg:block lg:h-screen lg:overflow-hidden lg:pt-0">
        <Sidebar />

        <div className="main-scroll min-h-[calc(100dvh-64px)] flex-1 lg:fixed lg:bottom-0 lg:left-64 lg:right-0 lg:top-[57px] lg:min-h-0 lg:overflow-y-auto">
          <main className="relative overflow-hidden px-6 lg:px-20">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/30 to-transparent" />
            <div className="pointer-events-none absolute right-8 top-28 hidden h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl lg:block" />
            <div className="pointer-events-none absolute bottom-20 left-20 hidden h-48 w-48 rounded-full bg-sky-400/10 blur-3xl lg:block" />
            <div className="mx-auto max-w-6xl py-12 lg:py-20">
              <section className="relative min-h-[430px] max-w-6xl">
                <GravityField />
                <div className="relative z-10 max-w-4xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {totalTools}+ tools across product engineering
                </div>
                <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Tech stack
                </h1>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#9f9fa9] lg:text-4xl">
                  The tools I use to design, build, and ship polished software.
                </h2>
                <p className="mt-6 max-w-3xl text-base leading-7 text-gray-400 lg:text-lg">
                  A practical stack shaped around modern web apps, mobile
                  products, backend services, and the workflow needed to move
                  from idea to deployed experience.
                </p>
                </div>
              </section>

              <section className="mt-10 grid gap-4 md:grid-cols-3">
                {featuredStacks.map((stack) => (
                  <StackCard key={stack.title} stack={stack} />
                ))}
              </section>

              <section className="mt-14">
                <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Get started
                    </p>
                    <h2 className="text-2xl font-bold text-white">
                      Main engineering toolkit
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {quickTools.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <span
                          key={tool.label}
                          className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.055] px-3 py-2 text-xs text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl"
                        >
                          <Icon className={`h-4 w-4 ${tool.tone}`} />
                          {tool.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 xl:grid-cols-2">
                  {stackGroups.map((group) => (
                    <StackGroup key={group.title} group={group} />
                  ))}
                </div>
              </section>

              <section className="gravity-card glass-surface mt-14 rounded-lg p-6 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Go further
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-white">
                      Built for product work, not just demos.
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-400">
                      I pair frontend polish with backend clarity, API testing,
                      deployment previews, and design handoff so projects stay
                      usable after the first version ships.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {["Reusable UI", "API design", "Auth flows", "Deployments"].map(
                      (item) => (
                        <div
                          key={item}
                          className="rounded-md border border-white/10 bg-black/35 px-4 py-3 text-gray-300 backdrop-blur"
                        >
                          {item}
                        </div>
                      )
                    )}
                  </div>
                </div>
              </section>
            </div>
          </main>

          <footer className="border-t border-white/10 px-6 lg:px-20 py-6 text-center bg-black">
            <div className="text-xs text-gray-500">
              <p>
                (c) 2025 - Developed by{" "}
                <a
                  href="#"
                  className="text-purple-500 hover:text-purple-400 transition-colors"
                >
                  Taha Tahir
                </a>{" "}
                - Source code available on{" "}
                <a
                  href="#"
                  className="text-purple-500 hover:text-purple-400 transition-colors"
                >
                  Github
                </a>
              </p>
            </div>
          </footer>
        </div>
      </div>
      <style jsx global>{`
        .glass-surface {
          border: 1px solid rgba(255, 255, 255, 0.1);
          background:
            linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.085),
              rgba(255, 255, 255, 0.03) 44%,
              rgba(16, 185, 129, 0.035)
            ),
            rgba(12, 12, 11, 0.74);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.1),
            0 24px 80px rgba(0, 0, 0, 0.32);
          backdrop-filter: blur(22px);
        }

        .gravity-card {
          animation: gravityDrop 760ms cubic-bezier(0.2, 0.82, 0.24, 1) both;
        }

        .gravity-chip {
          transform: translateZ(0);
        }

        @keyframes gravityDrop {
          0% {
            opacity: 0;
            transform: translateY(-34px) scale(0.985);
          }
          58% {
            opacity: 1;
            transform: translateY(8px) scale(1.004);
          }
          78% {
            transform: translateY(-3px);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gravity-card,
          .gravity-chip {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
