"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MousePointer2,
  Sparkles,
} from "lucide-react";
import { aboutStats, experience, heroRoles, projects, skills } from "@/lib/landing-data";
import { useLandingGsap } from "@/lib/animations/useLandingGsap";
import { useTypewriter } from "@/lib/animations/useTypewriter";
import { GlassCard } from "@/components/landing/GlassCard";
import { LandingShell } from "@/components/landing/LandingShell";
import { MagneticButton } from "@/components/landing/MagneticButton";

const socialLinks = [
  { label: "GitHub", href: "#", icon: Github },
  { label: "LinkedIn", href: "#", icon: Linkedin },
  { label: "Email", href: "mailto:hello@tahatahir.dev", icon: Mail },
];

export default function PortfolioLandingPage() {
  const rootRef = useLandingGsap();
  const typedRole = useTypewriter(heroRoles);

  return (
    <LandingShell>
      <main
        ref={rootRef}
        className="relative flex-1 overflow-hidden bg-[linear-gradient(180deg,#050505_0%,#0b0b0a_42%,#000_100%)]"
      >
        <HeroSection typedRole={typedRole} />
        <AboutPreview />
        <SkillsSection />
        <ProjectsPreview />
        <ExperienceTimeline />
        <ContactCTA />

        <style jsx global>{`
          .premium-glass {
            background:
              linear-gradient(
                135deg,
                rgba(255, 255, 255, 0.085),
                rgba(255, 255, 255, 0.03) 44%,
                rgba(16, 185, 129, 0.035)
              ),
              rgba(12, 12, 11, 0.74);
          }

          .hero-line-mask {
            display: block;
            overflow: hidden;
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

          .timeline-line {
            background: linear-gradient(
              180deg,
              rgba(16, 185, 129, 0),
              rgba(16, 185, 129, 0.7),
              rgba(255, 255, 255, 0.1)
            );
          }

          @media (prefers-reduced-motion: reduce) {
            .project-image {
              transition: none;
            }
          }
        `}</style>
      </main>
    </LandingShell>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div data-reveal className="max-w-3xl">
      <p className="text-sm font-medium text-emerald-300">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white lg:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-gray-400">{description}</p>
    </div>
  );
}

function HeroSection({ typedRole }: { typedRole: string }) {
  return (
    <section className="relative min-h-[78svh] overflow-hidden px-6 lg:px-20">
      <Image
        src="/Dashboard2.png"
        alt="Dashboard interface preview"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 80vw"
        className="object-cover opacity-[0.18]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.88)_34%,rgba(5,5,5,0.42)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.68)_78%,#050505_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40" />

      <div className="relative z-10 flex min-h-[78svh] max-w-6xl flex-col justify-center py-16">
        <div
          data-hero="eyebrow"
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs text-gray-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-xl"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Available for polished frontend builds
        </div>

        <h1 className="max-w-5xl text-5xl font-extrabold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
          <span className="hero-line-mask">
            <span data-hero="line" className="block">
              Taha Tahir
            </span>
          </span>
          <span className="hero-line-mask">
            <span data-hero="line" className="block text-[#9f9fa9]">
              crafts interfaces that feel alive.
            </span>
          </span>
        </h1>

        <p
          data-hero="copy"
          className="mt-6 min-h-8 text-xl font-semibold text-emerald-300"
        >
          {typedRole}
          <span className="ml-1 inline-block h-5 w-px translate-y-1 bg-emerald-300" />
        </p>

        <p
          data-hero="copy"
          className="mt-5 max-w-3xl text-base leading-7 text-gray-400 lg:text-lg"
        >
          I build modern frontend experiences with Next.js, React, TypeScript,
          Tailwind CSS, and motion systems that make product interfaces feel
          premium without sacrificing usability.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <MagneticButton
            data-hero="cta"
            href="#projects"
            variant="primary"
            icon={<ArrowUpRight size={16} />}
          >
            View projects
          </MagneticButton>
          <MagneticButton
            data-hero="cta"
            href="#contact"
            variant="secondary"
            icon={<Mail size={16} />}
          >
            Start a conversation
          </MagneticButton>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                data-hero="social"
                key={link.label}
                href={link.href}
                aria-label={link.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-gray-300 backdrop-blur transition-colors hover:border-white/20 hover:text-white"
              >
                <Icon size={18} />
              </a>
            );
          })}
        </div>
      </div>

      <div
        data-float
        className="absolute right-[9%] top-[18%] hidden rounded-lg border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:block"
      >
        <span className="text-emerald-300">React</span> + motion
      </div>
      <div
        data-float
        className="absolute bottom-[18%] right-[18%] hidden rounded-lg border border-white/10 bg-black/35 px-4 py-3 text-sm text-gray-300 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur-xl lg:block"
      >
        <MousePointer2 className="mr-2 inline h-4 w-4 text-emerald-300" />
        Smooth interactions
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section id="about" className="px-6 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionHeading
          eyebrow="About"
          title="Frontend engineering with product taste."
          description="I care about the small details that make interfaces feel effortless: spacing, hierarchy, motion timing, responsive behavior, and the quiet parts of the experience users notice only when they are wrong."
        />

        <div data-stagger className="grid gap-4 sm:grid-cols-3">
          {aboutStats.map((stat) => (
            <GlassCard
              as="article"
              key={stat.label}
              data-stagger-item
              className="p-5"
            >
              <h3
                data-count-to={stat.value}
                data-count-suffix={stat.suffix}
                className="text-3xl font-bold text-white"
              >
                {stat.value}
                {stat.suffix}
              </h3>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                {stat.label}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="A focused frontend stack for polished product work."
          description="The toolkit is practical and production-minded: interface architecture, typed React, responsive systems, animation, handoff, and deployment."
        />

        <div data-stagger className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <GlassCard
                as="article"
                key={skill.name}
                data-stagger-item
                className="group p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.08]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-black/35">
                    <Icon className={`h-5 w-5 ${skill.tone}`} />
                  </div>
                  <span className="text-sm font-semibold text-gray-400">
                    {skill.level}%
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {skill.name}
                </h3>
                <p className="mt-2 min-h-16 text-sm leading-6 text-gray-500">
                  {skill.description}
                </p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-700 via-emerald-400 to-lime-200"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectsPreview() {
  return (
    <section id="projects" className="px-6 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Interfaces with depth, clarity, and movement."
            description="A quick preview of product surfaces, dashboards, and mobile experiences built with a frontend-first eye for craft."
          />
          <MagneticButton
            href="/projects"
            variant="ghost"
            icon={<ArrowUpRight size={16} />}
            className="w-fit"
          >
            See all work
          </MagneticButton>
        </div>

        <div data-stagger className="mt-8 grid gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <GlassCard
              as="article"
              key={project.title}
              data-stagger-item
              className="project-card group overflow-hidden p-0"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-white/[0.04]">
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 1024px) 100vw, 26vw"
                  className="project-image object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-4 left-4 rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-xs text-gray-200 backdrop-blur-xl">
                  {project.metric}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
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
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceTimeline() {
  return (
    <section className="px-6 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="A timeline shaped by frontend craft."
          description="The through-line is simple: build sharper interfaces, keep the codebase understandable, and make every shipped version feel a little more refined."
        />

        <div data-stagger className="relative mt-10">
          <div className="timeline-line absolute left-[13px] top-1 h-full w-px" />
          <div className="space-y-5">
            {experience.map((item) => (
              <div
                key={item.title}
                data-stagger-item
                className="relative grid gap-4 pl-11 md:grid-cols-[160px_1fr]"
              >
                <span className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-emerald-300/30 bg-emerald-300/10">
                  <span className="h-2 w-2 rounded-full bg-emerald-300" />
                </span>
                <p className="text-sm font-semibold text-emerald-300">
                  {item.period}
                </p>
                <GlassCard as="article" className="p-5">
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>
                </GlassCard>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section id="contact" className="px-6 py-16 lg:px-20 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <GlassCard
          as="section"
          data-reveal
          className="relative overflow-hidden p-6 sm:p-8 lg:p-10"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent" />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs text-gray-300">
                <Sparkles size={14} className="text-emerald-300" />
                Let&apos;s build something polished
              </div>
              <h2 className="text-3xl font-extrabold leading-tight text-white lg:text-4xl">
                Have a frontend idea that needs to feel premium?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-gray-400">
                I can help turn it into a responsive, animated, production-ready
                interface that looks good and behaves even better.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <MagneticButton
                href="mailto:hello@tahatahir.dev"
                variant="primary"
                icon={<Mail size={16} />}
              >
                Send mail
              </MagneticButton>
              <MagneticButton
                href="/projects"
                variant="secondary"
                icon={<ArrowUpRight size={16} />}
              >
                Explore work
              </MagneticButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
