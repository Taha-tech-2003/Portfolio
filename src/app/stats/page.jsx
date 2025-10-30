"use client";
import React, { useEffect, useState } from "react";
import {
  Menu,
  X,
  ExternalLink,
  Github,
  Music,
  Sun,
  Linkedin,
} from "lucide-react";
import clsx from "clsx";
import Lottie from "react-lottie-player";
import LikeAnimation from "../../assets/likeAnimation.json";

export default function TechStack() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [daysData, setDaysData] = useState([]);

  const sections = [
    { href: "", name: "Introduction" },
    { href: "tech-stack", name: "Skills" },
    { href: "Projects", name: "Projects" },
    { href: "stats", name: "Stats" },
  ];

  const months = [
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
    "Nov",
    "Dec",
  ];

  useEffect(() => {
    // ✅ Generate random data client-side to avoid hydration errors
    const data = Array.from({ length: 365 }, () =>
      Math.floor(Math.random() * 5)
    );
    setDaysData(data);
  }, []);

  // Group into weeks
  const weeksData = [];
  for (let i = 0; i < daysData.length; i += 7) {
    weeksData.push(daysData.slice(i, i + 7));
  }

  // Color classes
  const getColor = (val) =>
    clsx("w-3 h-3 rounded-sm transition-all duration-200", {
      "bg-[#161b22]": val === 0,
      "bg-[#0e4429]": val === 1,
      "bg-[#006d32]": val === 2,
      "bg-[#26a641]": val === 3,
      "bg-[#39d353]": val === 4,
    });

  return (
    <div className="min-h-screen bg-black text-gray-300 flex flex-col">
      {/* --- Header Desktop --- */}
      <header className="hidden lg:flex sticky top-0 left-0 right-0 bg-black border-b border-gray-800 px-6 py-3 z-50 items-center gap-6">
        <div className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M13 5H19V11" />
            <path d="M19 5L5 19" />
          </svg>
          <span className="text-white font-semibold text-sm">tahatahir.dev</span>
        </div>

        <div className="flex items-center gap-4 text-sm">
          <a
            href="#"
            className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            Resume <ExternalLink size={12} />
          </a>
        </div>

        <div className="flex-1 max-w-md mx-4 ml-auto">
          <div className="relative">
            <input
              type="text"
              placeholder="Search sections..."
              className="w-full bg-gray-900 text-gray-300 text-sm px-4 py-2 rounded-md border border-gray-800 focus:outline-none focus:border-gray-700 placeholder-gray-500"
            />
            <span className="absolute right-2 top-2 text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded border border-gray-700">
              ⌘ K
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {[Music, Sun, Github, Linkedin].map((Icon, idx) => (
            <div
              key={idx}
              className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer"
            >
              <Icon
                size={18}
                className="text-gray-400 group-hover:text-emerald-900 transition-colors"
              />
            </div>
          ))}
        </div>
      </header>

      {/* --- Header Mobile --- */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-black border-b border-gray-800 px-4 py-4 flex items-center justify-between z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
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

      {/* --- Mobile Menu --- */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-black z-40 pt-20 px-4">
          <nav className="space-y-1">
            {sections.map((section) => (
              <a
                key={section.href}
                href={`/${section.href.toLowerCase().replace(/\s+/g, "-")}`}
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {section.name}
              </a>
            ))}
          </nav>
        </div>
      )}

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="hidden lg:flex fixed left-0 top-[57px] h-[calc(100vh-57px)] w-64 bg-black border-r border-gray-800 flex-col">
          <div className="flex-1 overflow-y-auto p-6">
            <h3 className="text-white font-semibold text-sm mb-3">Sections</h3>
            <nav className="space-y-1">
              {sections.map((section, idx) => (
                <a
                  key={section.href}
                  href={`/${section.href.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${idx === 0
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                >
                  {section.name}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* --- Main --- */}
        <div className="lg:ml-64 flex flex-col flex-1 min-h-screen">
          <main className="flex-1 pt-16 lg:pt-0 px-6 lg:px-20">
            <div className="py-12 lg:py-20">
              <div className="flex flex-col items-left mx-auto">
                <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-2 leading-tight">
                  My Contributions & Projects
                </h1>
                <h2
                  style={{ color: "#9f9fa9" }}
                  className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight geist"
                >
                  A showcase of the meaningful work I’ve helped bring to life.
                </h2>

                {/* --- Heatmap --- */}
                <div className="p-4 bg-gray-900 border border-gray-800 rounded text-gray-300 text-sm">
                  <div className="flex space-x-2 mb-2">
                    {months.map((m, i) => (
                      <div key={i} className="text-xs w-6 text-center">
                        {m}
                      </div>
                    ))}
                  </div>

                  <div className="flex w-full">
                    {weeksData.map((week, weekIdx) => (
                      <div
                        key={weekIdx}
                        className="flex flex-col space-y-2 mr-1  w-full"
                      >
                        {week.map((dayVal, dayIdx) => (
                          <div style={{height:20,width:20}} key={dayIdx} className={getColor(dayVal)} />
                        ))}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs mt-2 flex justify-between">
                    <span>Less</span>
                    <div className="flex space-x-1">
                      {[0, 1, 2, 3, 4].map((v) => (
                        <div key={v} className={getColor(v)}></div>
                      ))}
                    </div>
                    <span>More</span>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* --- Footer --- */}
          <footer className="border-t border-gray-800 px-6 lg:px-20 py-6 text-center bg-black">
            <div className="text-xs text-gray-500 space-y-2">
              <p className="text-gray-500">
                ©2025 · Developed by{" "}
                <a
                  href="#"
                  className="text-purple-500 hover:text-purple-400 transition-colors"
                >
                  Taha Tahir
                </a>{" "}
                · Source code available on{" "}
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
