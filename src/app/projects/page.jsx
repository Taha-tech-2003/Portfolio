"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers3,
  Linkedin,
  Menu,
  Monitor,
  Music,
  Smartphone,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import SiteSearch from "@/components/navigation/SiteSearch";

const sections = [
  { href: "", name: "Introduction" },
  { href: "tech-stack", name: "Skills" },
  { href: "Projects", name: "Projects" },
  { href: "stats", name: "Git Stats" },
];

const projectStats = [
  { label: "Selected builds", value: "06" },
  { label: "Product surfaces", value: "04" },
  { label: "Mobile previews", value: "02" },
];

const projects = [
  {
    title: "Zeitblast Dashboard",
    type: "SaaS dashboard",
    description:
      "A dense product dashboard for lead operations, campaign activity, and team workflows with a clean scanning hierarchy.",
    image: "/Dashboard2.png",
    tags: ["Next.js", "Dashboard", "Analytics"],
    icon: Monitor,
  },
  {
    title: "Hero Interface",
    type: "Landing experience",
    description:
      "A polished hero and product surface with visual depth, responsive composition, and crisp frontend presentation.",
    image: "/herosection.png",
    tags: ["React", "Landing", "Motion"],
    icon: Sparkles,
  },
  {
    title: "Work Sage",
    type: "Web product",
    description:
      "A professional web app interface focused on clear information layout, repeatable UI patterns, and modern styling.",
    image: "/worksageWeb.png",
    tags: ["Web app", "UI system", "Responsive"],
    icon: Layers3,
  },
  {
    title: "Welab",
    type: "Product website",
    description:
      "A compact product page with a clean content system, subtle brand moments, and practical conversion sections.",
    image: "/welabSS.png",
    tags: ["Website", "Frontend", "Brand UI"],
    icon: Monitor,
  },
  {
    title: "Meenk Mobile",
    type: "Mobile app",
    description:
      "A mobile-focused product interface with app-friendly spacing, visual rhythm, and touch-first component behavior.",
    image: "/meenkApp.png",
    tags: ["Mobile", "App UI", "Product"],
    icon: Smartphone,
  },
  {
    title: "Peptide Product",
    type: "Commerce interface",
    description:
      "A product-focused page with clear visual priority, strong imagery, and responsive frontend implementation.",
    image: "/peptide.png",
    tags: ["Commerce", "Product", "UI polish"],
    icon: Sparkles,
  },
];

const processSteps = [
  {
    title: "Structure",
    text: "Start with layout, hierarchy, and the core user flow before styling gets loud.",
  },
  {
    title: "Polish",
    text: "Layer glass, spacing, hover states, motion, and responsive behavior until it feels intentional.",
  },
  {
    title: "Ship",
    text: "Keep the result performant, readable, and easy to iterate on after the first version.",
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
                idx === 2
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

function ProjectCard({ project, index, featured = false }) {
  const Icon = project.icon;

  return (
    <article
      className={`project-card projects-glass overflow-hidden rounded-lg ${
        featured ? "lg:grid lg:grid-cols-[1.1fr_0.9fr]" : ""
      }`}
      style={{ animation: `projectRise 640ms ease-out ${index * 0.07}s both` }}
    >
      <div
        className={`relative overflow-hidden bg-white/[0.04] ${
          featured ? "min-h-[320px]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          priority={index === 0}
          sizes={featured ? "(max-width: 1024px) 100vw, 45vw" : "(max-width: 1024px) 100vw, 30vw"}
          className="project-image object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-md border border-white/10 bg-black/40 px-3 py-2 text-xs text-gray-200 backdrop-blur-xl">
          <Icon size={14} className="text-emerald-300" />
          {project.type}
        </div>
      </div>

      <div className="flex flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Selected project</p>
              <h3 className="mt-1 text-2xl font-bold text-white">
                {project.title}
              </h3>
            </div>
            <a
              href="#"
              aria-label={`Open ${project.title}`}
              className="flex h-10 w-10 flex-none items-center justify-center rounded-md border border-white/10 bg-white/[0.05] text-gray-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="text-sm leading-6 text-gray-400">
            {project.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 bg-black/30 px-2.5 py-1 text-xs text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const featuredProject = projects[0];
  const otherProjects = projects.slice(1);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_34%),linear-gradient(180deg,#050505_0%,#0b0b0a_44%,#000_100%)] text-gray-300 flex flex-col lg:h-screen lg:overflow-hidden">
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
            <div className="absolute right-8 top-28 hidden h-52 w-52 rounded-full bg-emerald-400/10 blur-3xl lg:block" />
            <div className="absolute bottom-20 left-20 hidden h-48 w-48 rounded-full bg-sky-400/10 blur-3xl lg:block" />

            <div className="relative mx-auto max-w-6xl py-12 lg:py-20">
              <section className="max-w-4xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Selected frontend work
                </div>
                <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Projects
                </h1>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#9f9fa9] lg:text-4xl">
                  Product interfaces, dashboards, and polished web experiences.
                </h2>
                <p className="mt-6 max-w-3xl text-base leading-7 text-gray-400 lg:text-lg">
                  A curated look at the work I have shaped across responsive
                  web pages, product dashboards, mobile screens, and frontend
                  systems that need to feel clear, modern, and usable.
                </p>
              </section>

              <section className="mt-10 grid gap-4 sm:grid-cols-3">
                {projectStats.map((stat) => (
                  <div key={stat.label} className="projects-glass rounded-lg p-5">
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <h3 className="mt-2 text-3xl font-bold text-white">
                      {stat.value}
                    </h3>
                  </div>
                ))}
              </section>

              <section className="mt-8">
                <ProjectCard project={featuredProject} index={0} featured />
              </section>

              <section className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {otherProjects.map((project, index) => (
                  <ProjectCard
                    key={project.title}
                    project={project}
                    index={index + 1}
                  />
                ))}
              </section>

              <section className="mt-14 grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="projects-glass rounded-lg p-6">
                  <p className="text-sm text-gray-500">Project standard</p>
                  <h2 className="mt-2 text-2xl font-bold text-white">
                    Built to look good and hold up in real use.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    Every project is treated as a product surface: readable
                    layout, clean states, responsive behavior, and interactions
                    that support the user instead of distracting from the work.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {processSteps.map((step) => (
                    <div key={step.title} className="projects-glass rounded-lg p-5">
                      <span className="text-sm font-medium text-emerald-300">
                        {step.title}
                      </span>
                      <p className="mt-3 text-sm leading-6 text-gray-500">
                        {step.text}
                      </p>
                    </div>
                  ))}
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
        .projects-glass {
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

        .project-card {
          transition:
            transform 280ms ease,
            border-color 280ms ease,
            background 280ms ease;
        }

        .project-card:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.075);
        }

        .project-image {
          transform: scale(1.02);
          transition:
            transform 420ms ease,
            filter 420ms ease;
        }

        .project-card:hover .project-image {
          transform: scale(1.05);
          filter: saturate(1.06) contrast(1.03);
        }

        @keyframes projectRise {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .project-card,
          .project-image {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
