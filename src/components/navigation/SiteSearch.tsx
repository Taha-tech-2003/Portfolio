"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  BriefcaseBusiness,
  Code2,
  CornerDownLeft,
  FileText,
  Home,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";

const searchItems = [
  {
    title: "Introduction",
    description: "Landing page, about preview, featured projects, and contact.",
    href: "/",
    group: "Pages",
    keywords: ["home", "intro", "portfolio", "landing", "taha"],
    icon: Home,
  },
  {
    title: "Tech Stack",
    description: "Frontend tools, backend tools, mobile, workflow, and product stack.",
    href: "/tech-stack",
    group: "Pages",
    keywords: ["skills", "stack", "react", "next", "typescript", "tailwind"],
    icon: Code2,
  },
  {
    title: "Projects",
    description: "Selected product interfaces, dashboards, mobile screens, and case previews.",
    href: "/projects",
    group: "Pages",
    keywords: ["work", "portfolio", "dashboard", "apps", "case study"],
    icon: BriefcaseBusiness,
  },
  {
    title: "Git Stats",
    description: "Activity dashboard, contribution heatmap, streaks, and work rhythm.",
    href: "/stats",
    group: "Pages",
    keywords: ["github", "stats", "activity", "contributions", "heatmap"],
    icon: BarChart3,
  },
  {
    title: "About Preview",
    description: "Short personal intro and experience highlights.",
    href: "/#about",
    group: "Landing Sections",
    keywords: ["about", "bio", "developer", "experience"],
    icon: User,
  },
  {
    title: "Skills Section",
    description: "Frontend skill cards and stack progress details.",
    href: "/#skills",
    group: "Landing Sections",
    keywords: ["skills", "frontend", "tools", "stack"],
    icon: Sparkles,
  },
  {
    title: "Projects Preview",
    description: "Quick landing-page preview of selected work.",
    href: "/#projects",
    group: "Landing Sections",
    keywords: ["projects", "preview", "work"],
    icon: BriefcaseBusiness,
  },
  {
    title: "Contact CTA",
    description: "Start a conversation or open the contact area.",
    href: "/#contact",
    group: "Landing Sections",
    keywords: ["contact", "email", "hire", "message"],
    icon: FileText,
  },
];

type SearchItem = (typeof searchItems)[number];

function getScore(item: (typeof searchItems)[number], query: string) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return 1;
  }

  const haystack = [
    item.title,
    item.description,
    item.group,
    ...item.keywords,
  ]
    .join(" ")
    .toLowerCase();

  if (item.title.toLowerCase().startsWith(normalizedQuery)) {
    return 5;
  }

  if (item.title.toLowerCase().includes(normalizedQuery)) {
    return 4;
  }

  if (haystack.includes(normalizedQuery)) {
    return 3;
  }

  const queryParts = normalizedQuery.split(/\s+/);
  const matchedParts = queryParts.filter((part) => haystack.includes(part));

  return matchedParts.length ? 2 + matchedParts.length / queryParts.length : 0;
}

export default function SiteSearch() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const results = useMemo(() => {
    return searchItems
      .map((item) => ({ item, score: getScore(item, query) }))
      .filter((result) => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((result) => result.item);
  }, [query]);

  const groupedResults = useMemo(() => {
    return results.reduce<Record<string, SearchItem[]>>((groups, item) => {
      if (!groups[item.group]) {
        groups[item.group] = [];
      }

      groups[item.group].push(item);
      return groups;
    }, {});
  }, [results]);

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      const isSearchShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

      if (isSearchShortcut) {
        event.preventDefault();
        setIsOpen(true);
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
      setActiveIndex(0);
      return;
    }

    const timeout = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => window.clearTimeout(timeout);
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const openResult = (href: string) => {
    setIsOpen(false);

    if (href.includes("#")) {
      sessionStorage.setItem("portfolio-search-hash", href.split("#")[1] ?? "");
    }

    router.push(href);
  };

  const handleDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    }

    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      openResult(results[activeIndex].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="relative flex w-full items-center rounded-md border border-white/10 bg-white/[0.04] px-4 py-2 text-left text-sm text-gray-500 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
      >
        <Search size={15} className="mr-2 text-gray-500" />
        <span className="text-gray-500">Search sections...</span>
        <span className="ml-auto text-xs text-gray-500 bg-black/50 px-1.5 py-0.5 rounded border border-white/10">
          Ctrl K
        </span>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 px-4 py-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Site search"
          onMouseDown={() => setIsOpen(false)}
        >
          <div
            className="mx-auto max-w-2xl overflow-hidden rounded-lg border border-white/10 bg-[#10100f] shadow-[0_30px_100px_rgba(0,0,0,0.55)]"
            onMouseDown={(event) => event.stopPropagation()}
            onKeyDown={handleDialogKeyDown}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <Search size={18} className="text-emerald-300" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pages, sections, projects, skills..."
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-gray-500 transition-colors hover:bg-white/[0.06] hover:text-white"
                aria-label="Close search"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-white">No results found</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Try searching for projects, skills, stats, or contact.
                  </p>
                </div>
              ) : (
                Object.entries(groupedResults).map(([group, items]) => (
                  <div key={group} className="py-2">
                    <p className="px-3 pb-2 text-xs font-medium uppercase tracking-[0.14em] text-gray-600">
                      {group}
                    </p>
                    <div className="space-y-1">
                      {items.map((item) => {
                        const flatIndex = results.findIndex((result) => result.href === item.href);
                        const Icon = item.icon;
                        const isActive = flatIndex === activeIndex;

                        return (
                          <button
                            key={item.href}
                            type="button"
                            onClick={() => openResult(item.href)}
                            onMouseEnter={() => setActiveIndex(flatIndex)}
                            className={`flex w-full items-center gap-3 rounded-md px-3 py-3 text-left transition-colors ${
                              isActive
                                ? "bg-white/[0.08] text-white"
                                : "text-gray-400 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <span className="flex h-10 w-10 flex-none items-center justify-center rounded-md border border-white/10 bg-black/35 text-emerald-300">
                              <Icon size={17} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-gray-500">
                                {item.description}
                              </span>
                            </span>
                            {isActive && (
                              <span className="hidden items-center gap-1 rounded border border-white/10 bg-black/40 px-2 py-1 text-[11px] text-gray-500 sm:inline-flex">
                                Enter <CornerDownLeft size={12} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-xs text-gray-600">
              <span>Use arrow keys to move</span>
              <span>Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
