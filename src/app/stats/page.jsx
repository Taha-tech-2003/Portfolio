"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Code2,
  ExternalLink,
  Flame,
  Github,
  GitPullRequest,
  Linkedin,
  Menu,
  Music,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  X,
} from "lucide-react";
import clsx from "clsx";
import Tooltip from "../component/tooltip";
import SiteSearch from "@/components/navigation/SiteSearch";

const sections = [
  { href: "", name: "Introduction" },
  { href: "tech-stack", name: "Skills" },
  { href: "Projects", name: "Projects" },
  { href: "stats", name: "Git Stats" },
];

const months = [
  "Nov",
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
];

const focusAreas = [
  { name: "Frontend", value: 42, color: "bg-emerald-400" },
  { name: "Backend", value: 26, color: "bg-sky-400" },
  { name: "Mobile", value: 18, color: "bg-violet-400" },
  { name: "DevOps", value: 14, color: "bg-amber-300" },
];

const rhythm = [
  {
    title: "Feature work",
    detail: "UI flows, dashboards, and reusable components",
    icon: Code2,
  },
  {
    title: "PR rhythm",
    detail: "Small reviewable changes with steady iteration",
    icon: GitPullRequest,
  },
  {
    title: "Polish passes",
    detail: "Performance checks, responsive details, and cleanup",
    icon: Sparkles,
  },
];

function getSectionHref(section) {
  return `/${section.href.toLowerCase().replace(/\s+/g, "-")}`;
}

function generateContributionData() {
  const start = new Date(2025, 10, 1);

  return Array.from({ length: 365 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);

    const day = date.getDay();
    const wave = Math.sin(index / 9) + Math.cos(index / 17);
    const sprintPush = index % 31 > 21 ? 2 : 0;
    const weekdayBoost = day > 0 && day < 6 ? 2 : -1;
    const count = Math.max(
      0,
      Math.round(3 + wave * 1.6 + sprintPush + weekdayBoost + (index % 5) / 2)
    );

    const level =
      count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 9 ? 3 : 4;

    const label = date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
    });

    return {
      count,
      number: level,
      text: `${count} contribution${count === 1 ? "" : "s"} on ${label}`,
      month: date.toLocaleDateString("en-US", { month: "short" }),
    };
  });
}

function getLongestStreak(days) {
  let longest = 0;
  let current = 0;

  days.forEach((day) => {
    if (day.count > 0) {
      current += 1;
      longest = Math.max(longest, current);
      return;
    }

    current = 0;
  });

  return longest;
}

function getCurrentStreak(days) {
  let streak = 0;

  for (let index = days.length - 1; index >= 0; index -= 1) {
    if (days[index].count === 0) {
      break;
    }

    streak += 1;
  }

  return streak;
}

function getMonthlyTotals(days) {
  const totals = months.map((month) => ({ month, total: 0 }));

  days.forEach((day) => {
    const monthIndex = months.indexOf(day.month);

    if (monthIndex >= 0) {
      totals[monthIndex].total += day.count;
    }
  });

  return totals;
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
                idx === 3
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

function StatCard({ title, value, detail, icon: Icon, accent }) {
  return (
    <article className="stats-glass stats-pop rounded-lg p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-white">{value}</h3>
        </div>
        <div
          className={clsx(
            "flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/[0.06]",
            accent
          )}
        >
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-4 text-sm leading-6 text-gray-400">{detail}</p>
    </article>
  );
}

function Heatmap({ days }) {
  const getColor = (val) =>
    clsx(
      "h-3.5 w-3.5 rounded-[3px] border transition-all duration-200 hover:scale-125",
      {
        "border-white/[0.03] bg-white/[0.055]": val === 0,
        "border-emerald-900/70 bg-[#0e4429]": val === 1,
        "border-emerald-800/80 bg-[#006d32]": val === 2,
        "border-emerald-500/70 bg-[#26a641] shadow-[0_0_16px_rgba(38,166,65,0.22)]":
          val === 3,
        "border-emerald-300/80 bg-[#39d353] shadow-[0_0_18px_rgba(57,211,83,0.34)]":
          val === 4,
      }
    );

  return (
    <section className="stats-glass rounded-lg p-5 sm:p-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">Activity heatmap</p>
          <h2 className="text-2xl font-bold text-white">
            Daily contribution intensity
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className={getColor(level)} />
          ))}
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-2 scrollbar-hide">
        <div className="min-w-[760px]">
          <div className="ml-9 grid grid-cols-12 gap-1 pb-3 text-xs text-gray-500">
            {months.map((month) => (
              <span key={month}>{month}</span>
            ))}
          </div>

          <div className="flex gap-3">
            <div className="grid grid-rows-7 gap-1 text-[11px] text-gray-600">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            <div className="grid grid-flow-col grid-rows-7 gap-1">
              {days.map((day, index) => (
                <Tooltip key={index} text={day.text}>
                  <div className={getColor(day.number)} />
                </Tooltip>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MonthlyChart({ monthlyTotals }) {
  const maxTotal = Math.max(...monthlyTotals.map((month) => month.total));

  return (
    <section className="stats-glass rounded-lg p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Monthly pace</p>
          <h2 className="text-xl font-bold text-white">Contribution volume</h2>
        </div>
        <BarChart3 className="text-emerald-300" size={22} />
      </div>

      <div className="flex h-48 items-end gap-2">
        {monthlyTotals.map((month, index) => (
          <div key={month.month} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-36 w-full items-end rounded-md bg-white/[0.035]">
              <div
                className="w-full rounded-md bg-gradient-to-t from-emerald-700 via-emerald-400 to-lime-200 shadow-[0_0_24px_rgba(16,185,129,0.18)]"
                style={{
                  height: `${Math.max(10, (month.total / maxTotal) * 100)}%`,
                  animation: `barRise 650ms ease-out ${index * 0.04}s both`,
                }}
              />
            </div>
            <span className="text-[11px] text-gray-500">{month.month}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FocusPanel() {
  return (
    <section className="stats-glass rounded-lg p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Focus areas</p>
          <h2 className="text-xl font-bold text-white">Where the work goes</h2>
        </div>
        <Target className="text-violet-300" size={22} />
      </div>

      <div className="space-y-5">
        {focusAreas.map((area) => (
          <div key={area.name}>
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-gray-300">{area.name}</span>
              <span className="text-gray-500">{area.value}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className={clsx("h-full rounded-full", area.color)}
                style={{ width: `${area.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RhythmPanel() {
  return (
    <section className="stats-glass rounded-lg p-5">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-gray-500">Work rhythm</p>
          <h2 className="text-xl font-bold text-white">How the year felt</h2>
        </div>
        <Activity className="text-sky-300" size={22} />
      </div>

      <div className="space-y-3">
        {rhythm.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-md border border-white/10 bg-black/30 p-4"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-white/[0.06] text-emerald-300">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-gray-500">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default function StatsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const daysData = useMemo(() => generateContributionData(), []);
  const monthlyTotals = useMemo(() => getMonthlyTotals(daysData), [daysData]);

  const summary = useMemo(() => {
    const total = daysData.reduce((sum, day) => sum + day.count, 0);
    const activeDays = daysData.filter((day) => day.count > 0).length;
    const busiest = daysData.reduce((max, day) =>
      day.count > max.count ? day : max
    );

    return {
      total,
      activeDays,
      longestStreak: getLongestStreak(daysData),
      currentStreak: getCurrentStreak(daysData),
      activeRate: Math.round((activeDays / daysData.length) * 100),
      busiest,
    };
  }, [daysData]);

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
                  {summary.activeRate}% active days this year
                </div>
                <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
                  Git stats
                </h1>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#9f9fa9] lg:text-4xl">
                  A cleaner look at consistency, momentum, and shipping habits.
                </h2>
                <p className="mt-6 max-w-3xl text-base leading-7 text-gray-400 lg:text-lg">
                  A portfolio-style snapshot of my development activity, shaped
                  around contribution rhythm, streaks, and the kind of work that
                  turns ideas into shipped products.
                </p>
              </section>

              <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  title="Total contributions"
                  value={summary.total.toLocaleString()}
                  detail="Combined commits, fixes, and project updates across the year."
                  icon={Github}
                  accent="text-white"
                />
                <StatCard
                  title="Active days"
                  value={summary.activeDays}
                  detail={`${summary.activeRate}% of tracked days included development activity.`}
                  icon={CalendarDays}
                  accent="text-emerald-300"
                />
                <StatCard
                  title="Longest streak"
                  value={`${summary.longestStreak}d`}
                  detail="Best run of consecutive days with visible progress."
                  icon={Flame}
                  accent="text-amber-300"
                />
                <StatCard
                  title="Current pace"
                  value={`${summary.currentStreak}d`}
                  detail={`Busiest day logged ${summary.busiest.count} contributions.`}
                  icon={TrendingUp}
                  accent="text-sky-300"
                />
              </section>

              <div className="mt-8">
                <Heatmap days={daysData} />
              </div>

              <section className="mt-8 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
                <MonthlyChart monthlyTotals={monthlyTotals} />
                <div className="grid gap-4">
                  <FocusPanel />
                  <RhythmPanel />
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
        .stats-glass {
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

        .stats-pop {
          animation: statsPop 680ms cubic-bezier(0.2, 0.82, 0.24, 1) both;
        }

        @keyframes statsPop {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes barRise {
          from {
            transform: scaleY(0);
            transform-origin: bottom;
          }
          to {
            transform: scaleY(1);
            transform-origin: bottom;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .stats-pop,
          [style*="barRise"] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
