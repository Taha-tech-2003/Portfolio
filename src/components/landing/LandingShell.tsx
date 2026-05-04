"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Linkedin,
  Menu,
  Music,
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

function getSectionHref(section: (typeof sections)[number]) {
  return `/${section.href.toLowerCase().replace(/\s+/g, "-")}`;
}

function Header({
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}: {
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}) {
  return (
    <>
      <header className="hidden lg:flex fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 px-6 py-3 z-50 items-center gap-6">
        <a href="/" className="flex items-center gap-2">
          <ArrowUpRight size={24} strokeWidth={1.5} />
          <span className="text-white font-semibold text-sm">tahatahir.dev</span>
        </a>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="#contact"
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
                idx === 0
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

function MobileMenu({
  setIsMobileMenuOpen,
}: {
  setIsMobileMenuOpen: (open: boolean) => void;
}) {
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

export function LandingShell({ children }: { children: ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const scrollToHash = () => {
      const pendingHash = sessionStorage.getItem("portfolio-search-hash");
      const hash = pendingHash || window.location.hash.replace("#", "");

      if (!hash) {
        return;
      }

      sessionStorage.removeItem("portfolio-search-hash");

      window.setTimeout(() => {
        const target = document.getElementById(hash);
        const scrollPanel = document.querySelector<HTMLElement>(".main-scroll");

        if (!target || !scrollPanel) {
          return;
        }

        scrollPanel.scrollTo({
          top: target.offsetTop,
          behavior: "smooth",
        });
      }, 80);
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return (
    <div className="min-h-screen bg-black text-gray-300 flex flex-col lg:h-screen lg:overflow-hidden">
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
          {children}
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
    </div>
  );
}
