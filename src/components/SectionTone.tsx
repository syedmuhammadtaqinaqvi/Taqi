"use client";

import { useEffect } from "react";

export function SectionTone() {
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-tone]")];
    if (!sections.length) {
      document.documentElement.dataset.tone = "dark";
      return;
    }

    const ratios = new Map<HTMLElement, number>();

    const apply = () => {
      let tone = "dark";
      let best = 0;
      ratios.forEach((ratio, section) => {
        if (ratio > best) {
          best = ratio;
          tone = section.dataset.tone ?? "dark";
        }
      });
      document.documentElement.dataset.tone = tone;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target as HTMLElement, entry.intersectionRatio);
        });
        apply();
      },
      { rootMargin: "-20% 0px -20% 0px", threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    document.documentElement.dataset.tone = "dark";

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.tone;
    };
  }, []);

  return null;
}
