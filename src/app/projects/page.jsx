"use client";
import React, { useEffect, useState } from "react";
import { Menu, X, ExternalLink, Mail, Github, Music, Sun, Linkedin, Heart, TestTube } from "lucide-react";
import Image from "next/image";
import Lottie from "react-lottie-player";
import LikeAnimation from "../../assets/likeAnimation.json";



export default function TechStack() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showImage, setShowImage] = useState(false);


  useEffect(() => {
    const timer = setTimeout(() => {
      setShowImage(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);





  const sections = [
    { href: "", name: 'Introduction' },
    { href: "tech-stack", name: 'Skills' },
    { href: "Projects", name: 'Projects' },
    { href: "stats", name: 'Git Stats' },
  ];


  const [PortImages, setPortImages] = useState([
    "/herosection.png",
    "/Dashboard2.png",
    "/worksageWeb.png",
    "/welabSS.png",
    "/meenkApp.png",
    "/peptide.png",
  ])

  const [isLiked, setIsliked] = useState(false)


  return (
    <div className="min-h-screen bg-black text-gray-300 flex flex-col">
      {/* Top Bar - Desktop (Sticky) */}
      <header className="hidden lg:flex sticky top-0 left-0 right-0 bg-black border-b border-gray-800 px-6 py-3 z-50 items-center gap-6">
        {/* Logo */}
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

        {/* Current Tab / Navigation Links */}
        <div className="flex items-center gap-4 text-sm">
          <a
            href="#"
            className="text-gray-400 hover:text-white flex items-center gap-1 transition-colors"
          >
            Resume <ExternalLink size={12} />
          </a>
        </div>

        {/* Search Bar */}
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

        {/* Right Side Icons */}
        <div className="flex items-center gap-4 ">
          <div className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer">
            <Music
              size={18}
              className="text-gray-400 group-hover:text-emerald-900 cursor-pointer transition-colors"
            />
          </div>

          <div className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer">
            <Sun
              size={18}
              className="text-gray-400 group-hover:text-emerald-900 cursor-pointer transition-colors"
            />
          </div>

          <div className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer">
            <Github
              size={18}
              className="text-gray-400 group-hover:text-emerald-900 cursor-pointer transition-colors"
            />
          </div>

          <div className="group flex items-center gap-2 hover:bg-emerald-200 text-sm text-gray-400 border-1 border-gray-800 p-3 rounded-4xl cursor-pointer">
            <Linkedin
              size={18}
              className="text-gray-400 group-hover:text-emerald-900 cursor-pointer transition-colors"
            />
          </div>
        </div>
      </header>

      {/* Header - Mobile Only */}
      <header className="lg:hidden fixed top-0 left-0 right-0 bg-black border-b border-gray-800 px-4 py-4 flex items-center justify-between z-50">
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-gray-300 hover:text-white"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <div className="flex gap-4">
          <Music
            size={20}
            className="text-gray-400 hover:text-white cursor-pointer"
          />
          <Sun
            size={20}
            className="text-gray-400 hover:text-white cursor-pointer"
          />
          <Github
            size={20}
            className="text-gray-400 hover:text-white cursor-pointer"
          />
        </div>
      </header>

      {/* Mobile Menu Overlay */}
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

      {/* Desktop Layout */}
      <div className="flex flex-1">
        {/* Sidebar - Desktop Only (Sections Menu) */}
        <aside className="hidden lg:flex fixed left-0 top-[57px] h-[calc(100vh-57px)] w-64 bg-black border-r border-gray-800 flex-col">
          {/* Sections Navigation */}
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

        {/* Main Content Area */}
        <div className="lg:ml-64 flex flex-col flex-1 min-h-screen">
          {/* Hero Content */}
          <main className="flex-1 pt-16 lg:pt-0 px-6 lg:px-20">
            <div className="py-12 lg:py-20">
              <div>
                <div className="flex flex-col items-left mx-auto">
                  <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-2 leading-tight">
                    My Contributions & Projects
                  </h1>
                  <h2 style={{ color: '#9f9fa9' }} className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight geist">
                    A showcase of the meaningful work I’ve helped bring to life.
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 pt-5 imageCOl">
                    {PortImages?.map((data, index) =>
                      <div
                        style={{
                          animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                        }}
                        className="group relative aspect-[16/9] overflow-hidden bg-gray-900 rounded">
                        {showImage &&
                          <div
                            className="flex flex-col justify-center p-5  group-hover:bg-[rgba(16,24,40,0.9)] transition-opacity opacity-0 group-hover:opacity-100 absolute inset-0 cursor-pointer"
                            style={{ zIndex: 999 }}
                          >
                            <h1 className="text-white font-bold text-2xl">Zeitblast Dashboard</h1>
                            <p className="mt-1">At Zeitblast, we believe in the power of meaningful connections. Our mission is to create opportunities for real estate professionals and any industry aiming to generate leads through SMS text messaging</p>
                            <div className="mt-3 flex items-center">
                              {!isLiked &&
                                <div className="w-16 h-16 flex items-center justify-center">
                                  <Heart color="#FF3144" onClick={() => {
                                    setIsliked(true)
                                    setTimeout(() => {
                                      setIsliked(false)
                                    }, 800);
                                  }} className="w-7 h-7" />
                                </div>
                              }
                              {isLiked &&
                                <Lottie
                                  loop
                                  play
                                  animationData={LikeAnimation}
                                  style={{ width: 64, height: 64 }}
                                />
                              }
                              <button className="bg-emerald-800 rounded cursor-pointer pr-4 pl-4 ml-3 hover:bg-emerald-900 h-10 text-white">Visit Site</button>
                            </div>
                          </div>
                        }

                        {!showImage && (
                          <div className="absolute inset-0 skeleton"></div>
                        )}

                        <Image
                          src={data}
                          alt=""
                          fill
                          quality={100}
                          sizes="(max-width: 600px) 100vw, 33vw"
                          className={`object-cover transition-opacity duration-700 relate ${showImage ? "opacity-100" : "opacity-0"}`}
                        />
                      </div>
                    )}
                  </div>


                </div>
              </div>
            </div>
          </main>

          {/* Footer - Both Desktop and Mobile */}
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

      <style jsx>{`
                    @keyframes fadeInUp {
                      from {
                        opacity: 0;
                        transform: translateY(20px);
                      }
                      to {
                        opacity: 1;
                        transform: translateY(0);
                      }
                    }
                  `}</style>
    </div>
  )

}




