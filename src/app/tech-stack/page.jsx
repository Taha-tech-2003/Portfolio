"use client";
import React, { useState } from "react";
import { Menu, X, ExternalLink, Mail, Github, Music, Sun, Linkedin } from "lucide-react";


export default function TechStack() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

 const sections = [
    { href: "", name: 'Introduction' },
    { href: "tech-stack", name: 'Skills' },
    { href: "Projects", name: 'Projects' },
    { href: "stats", name: 'Git Stats' },
  ];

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
              <TechStackSectionForm
                title={techStackData.title}
                subtitle={techStackData.subtitle}
                categories={techStackData.categories}
                technologies={techStackData.technologies}
              />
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
    </div>
  )

}





function TechStackSectionForm({
  title,
  subtitle,
  categories,
  technologies,
}) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  // Filter technologies based on active category
  const filteredTechs = technologies.filter(
    (tech) => tech.category === activeCategory
  );

  return (
    <div>
      <div className="flex flex-col items-left mx-auto">
        {/* Header */}
        <h1 className="text-3xl lg:text-5xl font-extrabold text-white mb-2 leading-tight">
          {title}
        </h1>
        <h2 style={{ color: '#9f9fa9' }} className="text-3xl lg:text-4xl font-extrabold mb-6 leading-tight geist">
          {subtitle}
        </h2>

        {/* Category Tabs Container */}
        <div className="w-full overflow-x-auto scrollbar-hide">
          <div className="flex justify-center gap-2 p-1 sm:gap-3 rounded-lg bg-gray-900 w-fit min-w-min border-gray-800 border">
            {categories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveCategory(category)}
                className={`font-sfpro text-xs sm:text-sm text-gray-500 cursor-pointer px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium transition-all duration-300 whitespace-nowrap flex-shrink-0 ${activeCategory === category
                  ? "bg-emerald-800 font-medium shadow-[3px_3px_8px_0_rgba(0,0,0,0.06)] scale-105 text-white"
                  : "bg-transparent font-normal hover:scale-105"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Technology Cards Grid */}
        <div className="flex flex-wrap justify-start gap-6">
          {filteredTechs.map((tech, index) => (
            <div
              key={tech.name}
              className="group flex flex-col items-center cursor-pointer "
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="border-gray-800 bg-gray-900 border mt-4 rounded-2xl p-4 w-24 h-24 flex items-center justify-center hover:shadow-sm hover:scale-101 transition-all duration-300">
                {/* Icon */}
                {tech.icon}
              </div>
              {/* Name */}
              <h3 className="mt-3 text-base font-sfpro text-gray-600 text-center group-hover:text-emerald-800 transition-colors">
                {tech.name}
              </h3>
            </div>
          ))}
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
  );
}

export const technologiesData = [
  // ========== MOBILE ==========
  {
    category: "Mobile",
    name: "Flutter",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M31.6807 0.583496L4.375 27.8892L12.8267 36.3408L48.5841 0.583496H31.6807Z"
          fill="#47C5FB"
        />
        <path
          d="M31.4835 25.7642L16.8633 40.3844L25.3467 48.9945L33.7827 40.5585L48.5772 25.7642H31.4835Z"
          fill="#47C5FB"
        />
        <path
          d="M25.3516 48.9946L31.7737 55.4167H48.582L33.7874 40.5586L25.3516 48.9946Z"
          fill="#00569E"
        />
        <path
          d="M16.7754 40.4792L25.2272 32.0273L33.7898 40.5584L25.3539 48.9944L16.7754 40.4792Z"
          fill="#00B5F8"
        />
        <path
          d="M25.3516 48.9944L32.3761 46.6635L33.0738 41.272L25.3516 48.9944Z"
          fill="url(#paint0_linear_4950_6534)"
          fillOpacity="0.8"
        />
        <defs>
          <linearGradient
            id="paint0_linear_4950_6534"
            x1="55.8679"
            y1="249.725"
            x2="611.45"
            y2="449.931"
            gradientUnits="userSpaceOnUse"
          >
            <stop />
            <stop offset="1" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    category: "Mobile",
    name: "Dart",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <g clipPath="url(#clip0_4950_6543)">
          <path
            d="M11.7667 44.2341L2.38596 34.8534C1.27333 33.7126 0.583984 32.1 0.583984 30.5238C0.583984 29.7941 0.995176 28.6533 1.30558 28.0002L9.96474 9.96436L11.7667 44.2341Z"
            fill="#01579B"
          />
          <path
            d="M43.8738 11.7662L34.493 2.38547C33.6747 1.56309 31.9695 0.583496 30.5263 0.583496C29.2846 0.583496 28.0672 0.833437 27.2811 1.30509L9.9668 9.96425L43.8738 11.7662Z"
            fill="#40C4FF"
          />
          <path
            d="M22.9466 55.4172H45.6749V45.6776L28.7194 40.2637L13.207 45.6776L22.9466 55.4172Z"
            fill="#40C4FF"
          />
          <path
            d="M9.96289 39.183C9.96289 42.0774 10.3257 42.7869 11.7649 44.2341L13.2081 45.6774H45.676L29.8048 27.6415L9.96289 9.96436V39.183Z"
            fill="#29B6F6"
          />
          <path
            d="M38.8228 9.95996H9.96289L45.676 45.673H55.4155V23.3075L43.87 11.7619C42.2493 10.1373 40.8102 9.95996 38.8228 9.95996Z"
            fill="#01579B"
          />
          <path
            opacity="0.2"
            d="M12.1278 44.5929C10.6847 43.1457 10.3259 41.7186 10.3259 39.183V10.3231L9.96712 9.96436V39.183C9.9631 41.7186 9.9631 42.4201 12.1278 44.5929Z"
            fill="white"
          />
          <path
            opacity="0.2"
            d="M55.0579 22.9482V45.3137H45.3184L45.6771 45.6765H55.4167V23.307L55.0579 22.9482Z"
            fill="#263238"
          />
          <path
            opacity="0.2"
            d="M43.8738 11.7663C42.0839 9.97643 40.6206 9.96436 38.4639 9.96436H9.9668L10.3255 10.3231H38.4639C39.5402 10.3231 42.2573 10.1417 43.8738 11.7663Z"
            fill="white"
          />
          <path
            opacity="0.2"
            d="M55.0584 22.949L43.8757 11.7662L34.4949 2.38547C33.6766 1.56309 31.9713 0.583496 30.5282 0.583496C29.2865 0.583496 28.069 0.833437 27.2829 1.30509L9.96863 9.96425L1.30949 28.0002C0.999076 28.6573 0.587891 29.7981 0.587891 30.5237C0.587891 32.0999 1.28126 33.7084 2.38987 34.8533L11.0329 43.4359C11.2385 43.6898 11.4804 43.9479 11.7666 44.2341L12.1254 44.5928L13.2058 45.6732L22.5865 55.054L22.9453 55.4128H45.6696V45.6732H55.4091V23.3078L55.0584 22.949Z"
            fill="url(#paint0_radial_4950_6543)"
          />
        </g>
        <defs>
          <radialGradient
            id="paint0_radial_4950_6543"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(2741.65 2741.74) scale(2741.26 2741.26)"
          >
            <stop stopColor="white" stopOpacity="0.1" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <clipPath id="clip0_4950_6543">
            <rect width="56" height="56" fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    category: "Mobile",
    name: "React Native",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M45.668 19.4194C45.0991 19.2236 44.5097 19.0384 43.9028 18.8632C44.0026 18.4561 44.0941 18.0542 44.1755 17.6593C45.5117 11.1733 44.6381 5.94809 41.6549 4.22777C38.7943 2.57819 34.1161 4.29814 29.3914 8.40993C28.9371 8.80531 28.4814 9.22397 28.026 9.6627C27.7226 9.37243 27.4197 9.09191 27.1174 8.82357C22.1658 4.42698 17.2025 2.57419 14.2222 4.29951C11.3644 5.95386 10.5181 10.866 11.7208 17.0128C11.837 17.6065 11.9728 18.2128 12.1263 18.8293C11.4238 19.0287 10.7457 19.2413 10.0968 19.4674C4.29152 21.4914 0.583984 24.6635 0.583984 27.9538C0.583984 31.352 4.56402 34.7605 10.6107 36.8273C11.0879 36.9904 11.583 37.1445 12.0933 37.2909C11.9277 37.9577 11.7836 38.611 11.6627 39.2483C10.5158 45.2884 11.4114 50.0845 14.2616 51.7284C17.2056 53.4261 22.1464 51.6811 26.9576 47.4756C27.3378 47.1432 27.7195 46.7906 28.1017 46.4211C28.5973 46.8983 29.0921 47.3499 29.5842 47.7734C34.2443 51.7837 38.8469 53.403 41.6945 51.7545C44.6356 50.0519 45.5914 44.8998 44.3504 38.6313C44.2557 38.1526 44.1454 37.6635 44.0215 37.1657C44.3685 37.0631 44.7091 36.9572 45.0413 36.8471C51.3274 34.7644 55.4173 31.3974 55.4173 27.9538C55.4173 24.6516 51.5902 21.4582 45.668 19.4194ZM44.3046 34.6236C44.0047 34.7229 43.6971 34.8189 43.3836 34.9119C42.6896 32.7149 41.753 30.3789 40.6069 27.9652C41.7006 25.6091 42.601 23.3028 43.2756 21.1201C43.8365 21.2825 44.3809 21.4537 44.9055 21.6343C49.9797 23.3811 53.0749 25.9638 53.0749 27.9538C53.0749 30.0735 49.7322 32.8252 44.3046 34.6236ZM42.0525 39.0863C42.6012 41.8581 42.6796 44.3641 42.3161 46.3232C41.9896 48.0835 41.3328 49.2572 40.5207 49.7273C38.7927 50.7275 35.0972 49.4274 31.1119 45.9978C30.6549 45.6047 30.1947 45.1848 29.7331 44.7406C31.2782 43.0508 32.8223 41.0863 34.3294 38.9046C36.9802 38.6694 39.4846 38.2848 41.7557 37.7598C41.8675 38.211 41.9669 38.6536 42.0525 39.0863ZM19.2779 49.5544C17.5896 50.1507 16.2449 50.1677 15.4321 49.6991C13.7024 48.7015 12.9834 44.8507 13.9643 39.6851C14.0765 39.0936 14.2103 38.4859 14.3644 37.8648C16.6106 38.3615 19.0967 38.7189 21.7538 38.9343C23.271 41.0691 24.8598 43.0315 26.4609 44.7496C26.1111 45.0874 25.7626 45.4088 25.4161 45.7118C23.2887 47.5714 21.1567 48.8908 19.2779 49.5544ZM11.3683 34.6107C8.69459 33.6968 6.4865 32.5091 4.97298 31.213C3.61298 30.0483 2.92635 28.892 2.92635 27.9538C2.92635 25.9571 5.90311 23.4104 10.8679 21.6794C11.4703 21.4694 12.1009 21.2714 12.7553 21.0855C13.4415 23.3175 14.3416 25.651 15.4278 28.0108C14.3275 30.4056 13.4146 32.7763 12.7218 35.0345C12.2552 34.9004 11.8032 34.7592 11.3683 34.6107ZM14.0197 16.563C12.9892 11.2966 13.6736 7.32371 15.3958 6.32679C17.2302 5.2648 21.2867 6.77899 25.562 10.5753C25.8353 10.8179 26.1097 11.0719 26.3848 11.3346C24.7917 13.0453 23.2174 14.9928 21.7137 17.1151C19.1348 17.3541 16.6663 17.7381 14.3966 18.2523C14.2539 17.6783 14.1275 17.1143 14.0197 16.563ZM37.6723 22.4034C37.1297 21.4663 36.5727 20.5512 36.0049 19.6612C37.7544 19.8823 39.4306 20.1759 41.0047 20.5352C40.5322 22.0498 39.9431 23.6334 39.2498 25.2568C38.7524 24.3125 38.2262 23.3604 37.6723 22.4034ZM28.0268 13.0087C29.1073 14.1792 30.1893 15.4861 31.2535 16.9041C30.1811 16.8534 29.0953 16.8271 28.0007 16.8271C26.9163 16.8271 25.8386 16.8529 24.7727 16.9026C25.8381 15.4978 26.9295 14.1927 28.0268 13.0087ZM18.3195 22.4196C17.7776 23.3594 17.2612 24.3064 16.7717 25.2551C16.0895 23.6373 15.5059 22.0465 15.0292 20.5104C16.5937 20.1603 18.2621 19.8741 20.0005 19.6571C19.4246 20.5553 18.863 21.4773 18.3195 22.4196ZM20.0505 36.4176C18.2544 36.2172 16.561 35.9457 14.997 35.6052C15.4813 34.0418 16.0777 32.417 16.7743 30.7644C17.2652 31.7124 17.7835 32.6597 18.3288 33.6016C18.8843 34.5611 19.4598 35.501 20.0505 36.4176ZM28.0916 43.064C26.9814 41.8661 25.874 40.5411 24.7924 39.1158C25.8424 39.157 26.9128 39.1781 28.0007 39.1781C29.1183 39.1781 30.2232 39.1529 31.3107 39.1045C30.2429 40.5555 29.1647 41.8825 28.0916 43.064ZM39.2721 30.6801C40.005 32.3506 40.6228 33.9669 41.1133 35.5037C39.5235 35.8664 37.8069 36.1586 35.9984 36.3756C36.5676 35.4736 37.1295 34.5429 37.6817 33.5854C38.2402 32.6169 38.7706 31.6468 39.2721 30.6801ZM35.6526 32.4152C34.7954 33.9014 33.9155 35.3201 33.0221 36.6594C31.395 36.7757 29.714 36.8356 28.0007 36.8356C26.2943 36.8356 24.6344 36.7826 23.0361 36.6789C22.1067 35.3221 21.2076 33.8991 20.3559 32.428C19.5065 30.9608 18.7249 29.4813 18.0165 28.01C18.7247 26.5353 19.5045 25.0541 20.349 23.5896C21.1958 22.1212 22.0868 20.7054 23.0076 19.3572C24.6383 19.2339 26.3106 19.1696 28.0005 19.1696C29.6982 19.1696 31.3726 19.2344 33.0029 19.3587C33.9096 20.6971 34.7948 22.1086 35.6449 23.5772C36.5047 25.0623 37.2945 26.5337 38.0087 27.9767C37.2966 29.4446 36.5086 30.9307 35.6526 32.4152ZM40.4848 6.25714C42.321 7.31601 43.0351 11.5865 41.8814 17.1865C41.8078 17.5438 41.725 17.9078 41.635 18.2766C39.36 17.7517 36.8897 17.3611 34.3033 17.1185C32.7966 14.9728 31.2353 13.0222 29.6681 11.3335C30.0895 10.9282 30.5102 10.5417 30.9292 10.177C34.9774 6.65398 38.7609 5.26304 40.4848 6.25714ZM28.0007 23.0574C30.7048 23.0574 32.8971 25.2495 32.8971 27.9538C32.8971 30.658 30.7048 32.8502 28.0007 32.8502C25.2965 32.8502 23.1042 30.658 23.1042 27.9538C23.1042 25.2495 25.2965 23.0574 28.0007 23.0574Z"
          fill="#00D8FF"
        />
      </svg>
    ),
  },
  {
    category: "Mobile",
    name: "Kotlin",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M6.94531 6.94385V49.0558H49.062V48.9858L38.6133 38.4602L28.16 27.9252L38.6133 17.3902L48.9803 6.94385H6.94531Z"
          fill="url(#paint0_linear_4950_6561)"
        />
        <defs>
          <linearGradient
            id="paint0_linear_4950_6561"
            x1="6.64627"
            y1="49.8836"
            x2="49.2895"
            y2="6.76512"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7C4DFF" />
            <stop offset="0.5" stopColor="#D500F9" />
            <stop offset="1" stopColor="#EF5350" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },

  // ========== WEB ==========
  {
    category: "Web",
    name: "JavaScript",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <g clipPath="url(#clip0_4984_12216)">
          <path d="M0 0H56V56H0V0Z" fill="#F7DF1E" />
          <path
            d="M14.7229 46.7978L19.0082 44.2043C19.8351 45.6702 20.5871 46.9105 22.3912 46.9105C24.1204 46.9105 25.2108 46.2341 25.2108 43.603V25.7097H30.4733V43.6774C30.4733 49.128 27.2783 51.609 22.6167 51.609C18.4068 51.609 15.9632 49.4288 14.7227 46.7974M33.3317 46.2339L37.6166 43.7531C38.7447 45.5952 40.2108 46.9483 42.8043 46.9483C44.985 46.9483 46.3753 45.8581 46.3753 44.3544C46.3753 42.5502 44.9469 41.911 42.5411 40.8588L41.2258 40.2944C37.4289 38.6785 34.9104 36.6485 34.9104 32.3632C34.9104 28.4161 37.9176 25.4087 42.6166 25.4087C45.9621 25.4087 48.3679 26.5742 50.0969 29.619L45.9993 32.2505C45.097 30.6342 44.12 29.9952 42.6163 29.9952C41.075 29.9952 40.0977 30.9726 40.0977 32.2505C40.0977 33.8293 41.075 34.4687 43.3303 35.446L44.6459 36.0098C49.1193 37.9271 51.6378 39.8816 51.6378 44.2794C51.6378 49.0162 47.9164 51.6097 42.9169 51.6097C38.0303 51.6097 34.8726 49.2791 33.3315 46.2341"
            fill="black"
          />
        </g>
        <defs>
          <clipPath id="clip0_4984_12216">
            <rect width={56} height={56} fill="white" />
          </clipPath>
        </defs>
      </svg>
    ),
  },
  {
    category: "Web",
    name: "React JS",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M45.6661 19.4194C45.0972 19.2236 44.5078 19.0384 43.9009 18.8632C44.0006 18.4561 44.0922 18.0542 44.1736 17.6593C45.5098 11.1733 44.6361 5.94809 41.6529 4.22777C38.7923 2.57819 34.1142 4.29814 29.3894 8.40993C28.9351 8.80531 28.4795 9.22397 28.0241 9.6627C27.7206 9.37243 27.4177 9.09191 27.1155 8.82357C22.1638 4.42698 17.2006 2.57419 14.2202 4.29951C11.3624 5.95386 10.5161 10.866 11.7189 17.0128C11.835 17.6065 11.9708 18.2128 12.1243 18.8293C11.4219 19.0287 10.7438 19.2413 10.0949 19.4674C4.28956 21.4914 0.582031 24.6635 0.582031 27.9538C0.582031 31.352 4.56207 34.7605 10.6088 36.8273C11.0859 36.9904 11.5811 37.1445 12.0913 37.2909C11.9257 37.9577 11.7816 38.611 11.6607 39.2483C10.5139 45.2884 11.4095 50.0845 14.2597 51.7284C17.2036 53.4261 22.1445 51.6811 26.9556 47.4756C27.3359 47.1432 27.7175 46.7906 28.0998 46.4211C28.5953 46.8983 29.0901 47.3499 29.5822 47.7734C34.2423 51.7837 38.845 53.403 41.6926 51.7545C44.6336 50.0519 45.5894 44.8998 44.3485 38.6313C44.2537 38.1526 44.1434 37.6635 44.0196 37.1657C44.3666 37.0631 44.7072 36.9572 45.0393 36.8471C51.3254 34.7644 55.4154 31.3974 55.4154 27.9538C55.4154 24.6516 51.5883 21.4582 45.6661 19.4194ZM44.3026 34.6236C44.0028 34.7229 43.6951 34.8189 43.3817 34.9119C42.6877 32.7149 41.7511 30.3789 40.6049 27.9652C41.6987 25.6091 42.5991 23.3028 43.2736 21.1201C43.8345 21.2825 44.3789 21.4537 44.9036 21.6343C49.9777 23.3811 53.0729 25.9638 53.0729 27.9538C53.0729 30.0735 49.7302 32.8252 44.3026 34.6236ZM42.0506 39.0863C42.5992 41.8581 42.6776 44.3641 42.3142 46.3232C41.9876 48.0835 41.3308 49.2572 40.5188 49.7273C38.7907 50.7275 35.0953 49.4274 31.1099 45.9978C30.653 45.6047 30.1928 45.1848 29.7311 44.7406C31.2762 43.0508 32.8204 41.0863 34.3275 38.9046C36.9782 38.6694 39.4826 38.2848 41.7538 37.7598C41.8656 38.211 41.9649 38.6536 42.0506 39.0863ZM19.2759 49.5544C17.5876 50.1507 16.243 50.1677 15.4301 49.6991C13.7005 48.7015 12.9815 44.8507 13.9623 39.6851C14.0746 39.0936 14.2083 38.4859 14.3625 37.8648C16.6086 38.3615 19.0947 38.7189 21.7518 38.9343C23.2691 41.0691 24.8579 43.0315 26.4589 44.7496C26.1091 45.0874 25.7607 45.4088 25.4142 45.7118C23.2868 47.5714 21.1548 48.8908 19.2759 49.5544ZM11.3663 34.6107C8.69264 33.6968 6.48455 32.5091 4.97102 31.213C3.61103 30.0483 2.92439 28.892 2.92439 27.9538C2.92439 25.9571 5.90116 23.4104 10.8659 21.6794C11.4683 21.4694 12.099 21.2714 12.7533 21.0855C13.4395 23.3175 14.3396 25.651 15.4258 28.0108C14.3255 30.4056 13.4127 32.7763 12.7198 35.0345C12.2532 34.9004 11.8013 34.7592 11.3663 34.6107ZM14.0177 16.563C12.9872 11.2966 13.6716 7.32371 15.3938 6.32679C17.2283 5.2648 21.2847 6.77899 25.5601 10.5753C25.8334 10.8179 26.1078 11.0719 26.3829 11.3346C24.7897 13.0453 23.2155 14.9928 21.7117 17.1151C19.1328 17.3541 16.6643 17.7381 14.3947 18.2523C14.252 17.6783 14.1256 17.1143 14.0177 16.563ZM37.6703 22.4034C37.1277 21.4663 36.5707 20.5512 36.0029 19.6612C37.7524 19.8823 39.4286 20.1759 41.0028 20.5352C40.5302 22.0498 39.9412 23.6334 39.2478 25.2568C38.7504 24.3125 38.2243 23.3604 37.6703 22.4034ZM28.0248 13.0087C29.1053 14.1792 30.1874 15.4861 31.2516 16.9041C30.1791 16.8534 29.0934 16.8271 27.9987 16.8271C26.9143 16.8271 25.8366 16.8529 24.7708 16.9026C25.8361 15.4978 26.9275 14.1927 28.0248 13.0087ZM18.3176 22.4196C17.7756 23.3594 17.2593 24.3064 16.7697 25.2551C16.0876 23.6373 15.504 22.0465 15.0273 20.5104C16.5918 20.1603 18.2601 19.8741 19.9985 19.6571C19.4226 20.5553 18.8611 21.4773 18.3176 22.4196ZM20.0486 36.4176C18.2525 36.2172 16.5591 35.9457 14.995 35.6052C15.4793 34.0418 16.0758 32.417 16.7723 30.7644C17.2632 31.7124 17.7816 32.6597 18.3269 33.6016C18.8823 34.5611 19.4579 35.501 20.0486 36.4176ZM28.0896 43.064C26.9794 41.8661 25.872 40.5411 24.7905 39.1158C25.8404 39.157 26.9108 39.1781 27.9987 39.1781C29.1164 39.1781 30.2212 39.1529 31.3087 39.1045C30.2409 40.5555 29.1628 41.8825 28.0896 43.064ZM39.2702 30.6801C40.0031 32.3506 40.6209 33.9669 41.1114 35.5037C39.5216 35.8664 37.805 36.1586 35.9964 36.3756C36.5656 35.4736 37.1276 34.5429 37.6797 33.5854C38.2383 32.6169 38.7687 31.6468 39.2702 30.6801ZM35.6506 32.4152C34.7935 33.9014 33.9135 35.3201 33.0201 36.6594C31.393 36.7757 29.712 36.8356 27.9987 36.8356C26.2923 36.8356 24.6325 36.7826 23.0341 36.6789C22.1048 35.3221 21.2057 33.8991 20.354 32.428C19.5045 30.9608 18.7229 29.4813 18.0145 28.01C18.7228 26.5353 19.5025 25.0541 20.3471 23.5896C21.1939 22.1212 22.0849 20.7054 23.0057 19.3572C24.6364 19.2339 26.3086 19.1696 27.9986 19.1696C29.6962 19.1696 31.3707 19.2344 33.001 19.3587C33.9076 20.6971 34.7928 22.1086 35.6429 23.5772C36.5027 25.0623 37.2925 26.5337 38.0068 27.9767C37.2946 29.4446 36.5066 30.9307 35.6506 32.4152ZM40.4828 6.25714C42.3191 7.31601 43.0331 11.5865 41.8795 17.1865C41.8058 17.5438 41.723 17.9078 41.633 18.2766C39.3581 17.7517 36.8878 17.3611 34.3014 17.1185C32.7947 14.9728 31.2333 13.0222 29.6662 11.3335C30.0875 10.9282 30.5083 10.5417 30.9273 10.177C34.9754 6.65398 38.759 5.26304 40.4828 6.25714ZM27.9987 23.0574C30.7029 23.0574 32.8951 25.2495 32.8951 27.9538C32.8951 30.658 30.7029 32.8502 27.9987 32.8502C25.2945 32.8502 23.1023 30.658 23.1023 27.9538C23.1023 25.2495 25.2945 23.0574 27.9987 23.0574Z"
          fill="#00D8FF"
        />
      </svg>
    ),
  },
  {
    category: "Web",
    name: "Next JS",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M26.473 5.61134L25.766 5.67434C19.1393 6.27167 12.9303 9.84868 8.9963 15.3437C6.82271 18.3615 5.4099 21.8595 4.87797 25.5403C4.6913 26.819 4.66797 27.197 4.66797 28.9353C4.66797 30.6737 4.6913 31.0517 4.87797 32.335C6.14497 41.0967 12.382 48.4583 20.838 51.186C22.3546 51.6737 23.9506 52.005 25.766 52.208C26.473 52.285 29.5296 52.285 30.2366 52.208C33.3703 51.858 36.0233 51.0857 38.6436 49.7487C39.045 49.5433 39.122 49.4873 39.0683 49.443C39.031 49.415 37.3206 47.1213 35.2673 44.347L31.5363 39.307L26.8603 32.3887C25.3059 30.0743 23.7371 27.7697 22.154 25.475C22.1353 25.4703 22.1166 28.5433 22.1073 32.2977C22.0933 38.8707 22.0886 39.1343 22.007 39.2907C21.9265 39.4722 21.7843 39.6194 21.6056 39.706C21.4586 39.776 21.3326 39.7923 20.6443 39.7923H19.8533L19.6433 39.6593C19.5164 39.5746 19.4123 39.46 19.34 39.3257L19.242 39.1203L19.2513 29.976L19.2653 20.827L19.4053 20.6497C19.4993 20.5358 19.6142 20.4407 19.7436 20.3697C19.9303 20.2787 20.005 20.2693 20.7936 20.2693C21.7246 20.2693 21.8786 20.3067 22.1213 20.5727C22.1913 20.6427 24.7206 24.4577 27.7493 29.0497L36.9566 42.9937L40.6503 48.589L40.837 48.4677C42.4936 47.3897 44.2436 45.859 45.632 44.2607C48.5722 40.8968 50.4794 36.7559 51.1246 32.335C51.3113 31.0517 51.3346 30.6737 51.3346 28.9353C51.3346 27.1993 51.3113 26.819 51.1246 25.538C49.8576 16.7763 43.6206 9.41467 35.1646 6.68701C33.5832 6.18417 31.9547 5.8433 30.3043 5.66967C29.868 5.62301 26.851 5.57634 26.473 5.61134ZM36.0256 19.7233C36.245 19.833 36.4223 20.043 36.4853 20.26C36.5226 20.379 36.532 22.9153 36.5226 28.6297L36.5086 36.8313L35.062 34.6147L33.613 32.398V26.4363C33.613 22.5817 33.6316 20.4163 33.6596 20.3113C33.6923 20.1903 33.749 20.0771 33.8264 19.9785C33.9038 19.8799 34.0002 19.7979 34.11 19.7373C34.2966 19.6417 34.3666 19.6323 35.0806 19.6323C35.7573 19.6323 35.874 19.6417 36.0256 19.7233Z"
          fill="black"
        />
      </svg>
    ),
  },
  {
    category: "Web",
    name: "Vue JS",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M44.4487 4.35352H55.4154L27.9987 51.6473L0.582031 4.35352H21.5558L27.9987 15.3202L34.3045 4.35352H44.4487Z"
          fill="#41B883"
        />
        <path
          d="M0.582031 4.35352L27.9987 51.6473L55.4154 4.35352H44.4487L27.9987 32.7298L11.4116 4.35352H0.582031Z"
          fill="#41B883"
        />
        <path
          d="M11.4102 4.35352L27.9972 32.8669L44.4472 4.35352H34.3031L27.9972 15.3202L21.5543 4.35352H11.4102Z"
          fill="#35495E"
        />
      </svg>
    ),
  },
  {
    category: "Web",
    name: "Angular JS",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M27.921 0.449219L1.99609 9.57284L6.09241 43.539L27.9486 55.5515L49.9172 43.3767L54.0122 9.41141L27.921 0.449219Z"
          fill="#B3B3B3"
        />
        <path
          d="M51.4288 11.3743L27.8633 3.33789V52.6813L47.6125 41.7513L51.4288 11.3743Z"
          fill="#A6120D"
        />
        <path
          d="M4.89453 11.519L8.40591 41.8964L27.8502 52.6812V3.33691L4.89453 11.519Z"
          fill="#DD1B16"
        />
        <path
          d="M34.3441 29.6053L27.8573 32.6389H21.02L17.8057 40.6775L11.8281 40.7887L27.8573 5.12891L34.3441 29.6053ZM33.7167 28.078L27.9001 16.5625L23.1287 27.8798H27.8568L33.7167 28.078Z"
          fill="#F2F2F2"
        />
        <path
          d="M27.8516 5.12891L27.8944 16.5625L33.3085 27.8885H27.8634L27.8516 32.6315L35.3805 32.6389L38.8989 40.7895L44.6187 40.8954L27.8516 5.12891Z"
          fill="#B3B3B3"
        />
      </svg>
    ),
  },
  {
    category: "Web",
    name: "Typescript",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={56}
        height={56}
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M50.204 3.5H5.796C4.52795 3.5 3.5 4.52795 3.5 5.796V50.204C3.5 51.472 4.52795 52.5 5.796 52.5H50.204C51.472 52.5 52.5 51.472 52.5 50.204V5.796C52.5 4.52795 51.472 3.5 50.204 3.5Z"
          fill="#3178C6"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M31.9279 41.5783V46.9473C32.9035 47.4286 33.9431 47.7675 35.0149 47.9536C36.2536 48.1818 37.5108 48.2943 38.7704 48.2896C39.998 48.295 41.2227 48.1712 42.4244 47.9203C43.5033 47.7027 44.5327 47.2874 45.4606 46.6953C46.3223 46.1393 47.0325 45.378 47.5274 44.4798C48.4138 42.6201 48.5307 40.4858 47.8529 38.5403C47.5671 37.8126 47.1407 37.1484 46.5981 36.5856C46.0166 35.9862 45.3553 35.4698 44.6329 35.0508C43.8018 34.5639 42.9381 34.1347 42.0481 33.7663C41.3481 33.4758 40.7181 33.1935 40.1581 32.9193C39.6607 32.6812 39.1847 32.4007 38.7354 32.0811C38.3837 31.834 38.0781 31.5272 37.8324 31.1746C37.6213 30.8537 37.511 30.4771 37.5156 30.0931C37.5111 29.7395 37.6096 29.3923 37.7991 29.0938C38.0051 28.7815 38.2799 28.5205 38.6024 28.3308C38.9961 28.0976 39.4252 27.9304 39.8729 27.8356C40.422 27.7134 40.9833 27.6547 41.5459 27.6606C42.019 27.6625 42.4914 27.6964 42.9599 27.7621C43.4661 27.8288 43.9667 27.9323 44.4579 28.0718C44.9578 28.2104 45.4468 28.3859 45.9209 28.5968C46.3806 28.8022 46.8206 29.0495 47.2351 29.3353V24.3251C46.3726 23.9986 45.4781 23.764 44.5664 23.6251C43.4655 23.4647 42.3539 23.3892 41.2414 23.3993C40.0254 23.3933 38.8129 23.5314 37.6294 23.8106C36.5592 24.0536 35.5418 24.4882 34.6264 25.0933C33.7755 25.6605 33.0729 26.4232 32.5771 27.3176C32.052 28.311 31.7922 29.4231 31.8229 30.5463C31.7859 32.0314 32.275 33.4818 33.2036 34.6413C34.345 35.926 35.7841 36.9109 37.3949 37.5096C38.1299 37.8129 38.8153 38.1098 39.4511 38.4003C40.0247 38.6559 40.576 38.9585 41.0996 39.3051C41.521 39.5807 41.8916 39.9271 42.1951 40.3288C42.4612 40.694 42.6023 41.1353 42.5976 41.5871C42.6 41.9256 42.5131 42.2588 42.3456 42.5531C42.1578 42.8679 41.8966 43.1327 41.5844 43.3248C41.1917 43.5635 40.7625 43.7361 40.3139 43.8358C39.7292 43.9662 39.1313 44.0278 38.5324 44.0196C37.357 44.0165 36.1911 43.8092 35.0866 43.4071C33.9335 42.9899 32.8638 42.3707 31.9279 41.5783ZM22.9084 28.2118H29.9084V23.7896H10.3906V28.2118H17.3591V47.9063H22.9084V28.2118Z"
          fill="white"
        />
      </svg>
    ),
  },
  // ========== DESIGN ==========
  {
    category: "Design",
    name: "Figma",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <rect x="19" y="12" width="9" height="9" rx="4.5" fill="#F24E1E" />
        <rect x="19" y="21" width="9" height="9" rx="4.5" fill="#FF7262" />
        <rect x="19" y="30" width="9" height="9" rx="4.5" fill="#A259FF" />
        <rect x="28" y="12" width="9" height="9" rx="4.5" fill="#1ABCFE" />
        <circle cx="32.5" cy="34.5" r="4.5" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    category: "Design",
    name: "Adobe XD",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <rect width="56" height="56" rx="8" fill="#FF61F6" />
        <path
          d="M16 18L26 38L36 18"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M20 30H32"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    category: "Design",
    name: "Sketch",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M28 8L8 22L28 48L48 22L28 8Z" fill="#FDB300" />
        <path d="M28 8L15 22L28 30L41 22L28 8Z" fill="#EA6C00" />
        <path d="M15 22L28 48L28 30L15 22Z" fill="#FDAD00" />
        <path d="M41 22L28 48L28 30L41 22Z" fill="#F68D00" />
      </svg>
    ),
  },
  {
    category: "Design",
    name: "Framer",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M14 8H42V26H28L14 38V26H28V8Z" fill="#0055FF" />
        <path d="M28 26V38L14 48V38L28 26Z" fill="#00AAFF" />
      </svg>
    ),
  },

  // ========== CLOUD ==========
  {
    category: "Cloud",
    name: "AWS",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M18 24C18 22 19 21 21 21C23 21 24 22 24 24V29H18V24Z"
          fill="#FF9900"
        />
        <path
          d="M26 26C26 24 27 23 29 23C31 23 32 24 32 26V29H26V26Z"
          fill="#FF9900"
        />
        <path
          d="M12 33H44C45 33 46 34 46 35C46 36 45 37 44 37H12C11 37 10 36 10 35C10 34 11 33 12 33Z"
          fill="#FF9900"
        />
      </svg>
    ),
  },
  {
    category: "Cloud",
    name: "Azure",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M20 10L10 38H26L30 44H46L20 10Z" fill="#0078D4" />
        <path d="M30 22H18L26 36L30 22Z" fill="#50E6FF" opacity="0.9" />
      </svg>
    ),
  },
  {
    category: "Cloud",
    name: "Google Cloud",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M36 18V14H32V18H28V22H32V26H36V22H40V18H36Z" fill="#EA4335" />
        <path
          d="M18 26C18 22 21 19 25 19V25C21 25 18 28 18 32C18 36 21 39 25 39V33C21 33 18 30 18 26Z"
          fill="#4285F4"
        />
        <path
          d="M38 32C38 36 35 39 31 39V33C35 33 38 30 38 26C38 22 35 19 31 19V25C35 25 38 28 38 32Z"
          fill="#34A853"
        />
      </svg>
    ),
  },
  {
    category: "Cloud",
    name: "Vercel",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M28 10L48 44H8L28 10Z" fill="black" />
      </svg>
    ),
  },

  // ========== BACKEND ==========
  {
    category: "Backend",
    name: "Node.js",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M28 8L46 18V38L28 48L10 38V18L28 8Z"
          stroke="#339933"
          strokeWidth="3"
          fill="none"
        />
        <path
          d="M28 8V48M10 18L46 38M46 18L10 38"
          stroke="#339933"
          strokeWidth="2"
          opacity="0.3"
        />
      </svg>
    ),
  },
  {
    category: "Backend",
    name: "Python",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M20 10H28C32 10 34 12 34 16V24H22V26H38C40 26 42 28 42 32V40C42 44 40 46 36 46H28C24 46 22 44 22 40V32H34V30H18C16 30 14 28 14 24V16C14 12 16 10 20 10Z"
          fill="url(#grad_python)"
        />
        <circle cx="26" cy="16" r="2" fill="white" />
        <circle cx="30" cy="40" r="2" fill="white" />
        <defs>
          <linearGradient
            id="grad_python"
            x1="28"
            y1="10"
            x2="28"
            y2="46"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#3776AB" />
            <stop offset="1" stopColor="#FFD343" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    category: "Backend",
    name: "Java",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M22 36C22 36 18 37 22 39C26 41 28 41 34 40C34 40 36 41 38 42C26 46 12 40 22 36Z"
          fill="#E76F00"
        />
        <path
          d="M20 30C20 30 16 32 20 33C25 35 30 35 36 33C36 33 38 34 39 35C24 38 10 34 20 30Z"
          fill="#E76F00"
        />
        <path
          d="M32 20C34 22 32 24 32 24C32 24 38 21 35 17C32 13 29 11 40 6C40 6 22 10 32 20Z"
          fill="#5382A1"
        />
      </svg>
    ),
  },
  {
    category: "Backend",
    name: "Go",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M10 24H18M10 28H16M10 32H18"
          stroke="#00ADD8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle
          cx="36"
          cy="28"
          r="8"
          fill="none"
          stroke="#00ADD8"
          strokeWidth="3"
        />
        <path
          d="M36 20C40 20 44 24 44 28C44 32 40 36 36 36"
          stroke="#00ADD8"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    category: "Backend",
    name: "Ruby",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M10 28L28 10L46 28L28 46L10 28Z" fill="#CC342D" />
        <path d="M28 10L46 28L28 28L10 28L28 10Z" fill="#FB7655" />
        <path d="M28 28L46 28L28 46L28 28Z" fill="#CC342D" opacity="0.7" />
        <path d="M10 28L28 46L28 28L10 28Z" fill="#9B111E" />
      </svg>
    ),
  },

  // ========== DATABASE ==========
  {
    category: "Database",
    name: "PostgreSQL",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <ellipse cx="28" cy="18" rx="14" ry="6" fill="#336791" />
        <path
          d="M14 18V38C14 41 20 44 28 44C36 44 42 41 42 38V18"
          fill="#336791"
        />
        <ellipse cx="28" cy="28" rx="14" ry="6" fill="#336791" opacity="0.6" />
      </svg>
    ),
  },
  {
    category: "Database",
    name: "MongoDB",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M28 10C28 10 24 14 24 24V36C24 42 28 46 28 46C28 46 32 42 32 36V24C32 14 28 10 28 10Z"
          fill="#47A248"
        />
        <path
          d="M26 24C26 24 22 26 22 32C22 38 26 42 26 42L28 46L30 42C30 42 34 38 34 32C34 26 30 24 30 24L28 10L26 24Z"
          fill="#3FA037"
        />
      </svg>
    ),
  },
  {
    category: "Database",
    name: "MySQL",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path
          d="M18 26H24V32C24 34 22 36 20 36C18 36 16 34 16 32V26Z"
          fill="#00758F"
        />
        <path
          d="M26 20V36H30V28C30 26 32 24 34 24C36 24 38 26 38 28V36H42V28C42 23 39 20 34 20C32 20 30 21 28 22C27 21 26 20 24 20H26Z"
          fill="#00758F"
        />
      </svg>
    ),
  },
  {
    category: "Database",
    name: "Redis",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <ellipse cx="28" cy="20" rx="16" ry="7" fill="#DC382D" />
        <ellipse cx="28" cy="28" rx="16" ry="7" fill="#DC382D" />
        <ellipse cx="28" cy="36" rx="16" ry="7" fill="#DC382D" />
        <path
          d="M12 20V36C12 39 19 43 28 43C37 43 44 39 44 36V20"
          fill="#DC382D"
          opacity="0.8"
        />
      </svg>
    ),
  },
  {
    category: "Database",
    name: "Firebase",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M18 12L22 24L28 10L18 12Z" fill="#FFA611" />
        <path d="M28 10L22 24L28 40L28 10Z" fill="#F57C00" />
        <path d="M28 40L22 24L8 36L28 46L48 36L28 40Z" fill="#FFCA28" />
      </svg>
    ),
  },

  // ========== DEVOPS ==========
  {
    category: "DevOps",
    name: "Docker",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <rect x="16" y="22" width="6" height="6" fill="#2496ED" />
        <rect x="24" y="22" width="6" height="6" fill="#2496ED" />
        <rect x="32" y="22" width="6" height="6" fill="#2496ED" />
        <rect x="16" y="14" width="6" height="6" fill="#2496ED" />
        <rect x="24" y="14" width="6" height="6" fill="#2496ED" />
        <path
          d="M40 24C40 24 42 22 46 24C48 28 46 32 42 32H14C10 32 8 28 10 24C14 22 16 24 16 24"
          stroke="#2496ED"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    ),
  },
  {
    category: "DevOps",
    name: "Kubernetes",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M28 8L42 16V32L28 40L14 32V16L28 8Z" fill="#326CE5" />
        <circle cx="28" cy="24" r="6" fill="white" />
        <path
          d="M28 18V12M28 30V36M34 24H40M16 24H22"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    category: "DevOps",
    name: "GitHub Actions",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <circle cx="28" cy="28" r="20" fill="#2088FF" />
        <path
          d="M28 18C32 18 35 21 35 25C35 27 34 29 32 30C34 31 35 33 35 35C35 39 32 42 28 42C24 42 21 39 21 35C21 33 22 31 24 30C22 29 21 27 21 25C21 21 24 18 28 18Z"
          fill="white"
        />
      </svg>
    ),
  },
  {
    category: "DevOps",
    name: "Jenkins",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <circle cx="28" cy="20" r="6" fill="#D24939" />
        <rect x="22" y="26" width="12" height="16" rx="2" fill="#D24939" />
        <rect x="20" y="42" width="16" height="4" rx="2" fill="#D24939" />
        <circle cx="25" cy="18" r="1.5" fill="white" />
        <circle cx="31" cy="18" r="1.5" fill="white" />
      </svg>
    ),
  },
  {
    category: "DevOps",
    name: "Terraform",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="56"
        height="56"
        viewBox="0 0 56 56"
        fill="none"
      >
        <path d="M16 14L26 20V32L16 26V14Z" fill="#5C4EE5" />
        <path d="M28 14L38 20V32L28 26V14Z" fill="#5C4EE5" />
        <path d="M28 34L38 40V28L28 22V34Z" fill="#4040B2" />
      </svg>
    ),
  },
];
export const techStackData = {
  title: "Our Tech-Stack",
  subtitle:
    "We craft digital products that make a measurable impact.",
  categories: [
    "Mobile",
    "Web",
    "Design",
    "Cloud",
    "Backend",
    "Database",
    "DevOps",
  ],
  technologies: technologiesData,
};



