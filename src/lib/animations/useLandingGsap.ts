"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useLandingGsap() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const context = gsap.context(() => {
      if (reduceMotion) {
        return;
      }

      const heroTimeline = gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.85 },
      });

      heroTimeline
        .from("[data-hero='eyebrow']", { y: 18, opacity: 0 })
        .from("[data-hero='line']", { yPercent: 110, opacity: 0, stagger: 0.1 }, "-=0.45")
        .from("[data-hero='copy']", { y: 24, opacity: 0 }, "-=0.5")
        .from("[data-hero='cta']", { y: 20, opacity: 0, stagger: 0.08 }, "-=0.45")
        .from("[data-hero='social']", { y: 16, opacity: 0, stagger: 0.06 }, "-=0.35");

      // ScrollTrigger drives reveal, stagger, and counters from one scoped animation layer.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((container) => {
        const items = container.querySelectorAll("[data-stagger-item]");

        gsap.fromTo(
          items,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: container,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count-to]").forEach((element) => {
        const target = Number(element.dataset.countTo ?? 0);
        const suffix = element.dataset.countSuffix ?? "";

        gsap.fromTo(
          element,
          { innerText: 0 },
          {
            innerText: target,
            duration: 1.35,
            ease: "power2.out",
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
            onUpdate() {
              const value = Math.round(Number(element.innerText));
              element.textContent = `${value.toLocaleString()}${suffix}`;
            },
          }
        );
      });

    }, root);

    return () => {
      context.revert();
    };
  }, []);

  return rootRef;
}
