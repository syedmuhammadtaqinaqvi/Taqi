"use client";

import { skillGroups } from "@/data/content";
import { useEffect, useRef } from "react";

const mobileSkills = [
  "Dart",
  "Flutter",
  "Android and iOS",
  "Cross-platform development",
  "Google Play Store",
  "Apple App Store",
] as const;

const webSkills = [
  "TypeScript",
  "JavaScript",
  "Next.js",
  "HTML",
  "CSS",
  "C++",
  "Python (Basic)",
  "CMS management",
  "Git / GitHub",
  "Cursor",
  "Claude Code",
  "Warp",
] as const;

const backendSkills = [
  "SQL",
  "REST APIs",
  "Node.js",
  "MongoDB",
  "Firebase Authentication",
  "Firestore",
  "Cloud Storage",
  "Hosting",
  "Push Notifications",
  "AI-assisted development",
  "Prompt engineering",
  "Agile / Scrum",
  "Cross-functional collaboration",
  "Code review",
] as const;

const rows = [
  { label: "Mobile", items: mobileSkills },
  { label: "Web", items: webSkills },
  { label: "Backend", items: backendSkills },
] as const;

const allSkills = Array.from(
  new Set(skillGroups.flatMap((group) => [...group.items])),
);

const COPY_COUNT = 6;

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tracks = [...section.querySelectorAll<HTMLElement>("[data-skill-track]")];
    const offsets = tracks.map(() => 0);
    const copyWidths = tracks.map(() => 0);
    let frame = 0;
    let lastY = window.scrollY;
    let velocity = 0;
    let running = true;
    let visible = true;

    const measure = () => {
      tracks.forEach((track, index) => {
        const copy = track.querySelector<HTMLElement>("[data-skill-copy]");
        copyWidths[index] = copy?.offsetWidth ?? 0;
      });
    };

    measure();
    window.addEventListener("resize", measure);

    const tick = () => {
      if (!running) {
        return;
      }

      if (!visible || reduceMotion.matches) {
        frame = 0;
        return;
      }

      const nextY = window.scrollY;
      const delta = nextY - lastY;
      lastY = nextY;
      velocity += (delta - velocity) * 0.12;
      const speedBoost = Math.min(Math.abs(velocity) * 0.085, 7.5);

      tracks.forEach((track, index) => {
        const width = copyWidths[index];
        const direction = index % 2 === 0 ? -1 : 1;
        const slow = track.dataset.slow === "1" ? 0.28 : 1;
        offsets[index] += direction * (0.55 + speedBoost) * slow;

        if (width > 0) {
          offsets[index] = ((offsets[index] % width) + width) % width - width;
        }

        track.style.transform = `translate3d(${offsets[index]}px, 0, 0)`;
      });

      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && running && visible && !reduceMotion.matches) {
        lastY = window.scrollY;
        frame = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          start();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.01 },
    );
    observer.observe(section);
    start();

    const setHot = (row: HTMLElement, word: HTMLElement | null) => {
      const track = row.querySelector<HTMLElement>("[data-skill-track]");
      row.classList.toggle("is-hover", Boolean(word));
      row.querySelectorAll("[data-skill-word]").forEach((node) => {
        node.classList.toggle("is-hot", node === word);
      });
      if (track) {
        track.dataset.slow = word ? "1" : "0";
      }
    };

    const onPointerOver = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const word = (event.target as HTMLElement).closest<HTMLElement>("[data-skill-word]");
      const row = word?.closest<HTMLElement>("[data-skill-row]");
      if (!word || !row) {
        return;
      }
      setHot(row, word);
    };

    const onPointerOut = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const row = (event.target as HTMLElement).closest<HTMLElement>("[data-skill-row]");
      if (!row) {
        return;
      }
      const next = event.relatedTarget as Node | null;
      if (next && row.contains(next)) {
        const nextWord = (next as HTMLElement).closest?.("[data-skill-word]");
        if (nextWord) {
          setHot(row, nextWord as HTMLElement);
        }
        return;
      }
      setHot(row, null);
    };

    const onTap = (event: PointerEvent) => {
      if (event.pointerType === "mouse") {
        return;
      }
      const word = (event.target as HTMLElement).closest<HTMLElement>("[data-skill-word]");
      const row = word?.closest<HTMLElement>("[data-skill-row]");
      if (!word || !row) {
        return;
      }
      const active = word.classList.contains("is-hot");
      section.querySelectorAll<HTMLElement>("[data-skill-row]").forEach((item) => {
        setHot(item, null);
      });
      if (!active) {
        setHot(row, word);
      }
    };

    section.addEventListener("pointerover", onPointerOver);
    section.addEventListener("pointerout", onPointerOut);
    section.addEventListener("pointerup", onTap);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
      observer.disconnect();
      section.removeEventListener("pointerover", onPointerOver);
      section.removeEventListener("pointerout", onPointerOut);
      section.removeEventListener("pointerup", onTap);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-tone="light"
      aria-labelledby="skills-heading"
      className="skills-section flow-section"
    >
      <div className="page-shell mb-10 md:mb-12">
        <p className="kicker mb-6">04 — Skills</p>
        <h2
          id="skills-heading"
          data-reveal-heading
          className="type-heading"
        >
          Skills.
        </h2>
      </div>

      <ul className="sr-only">
        {allSkills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <div className="skills-rows" aria-hidden="true">
        {rows.map((row) => (
          <div key={row.label} className="skill-row" data-skill-row>
            <p className="type-label skill-row-label">{row.label}</p>
            <div className="skill-viewport">
              <div className="skill-track" data-skill-track>
                {Array.from({ length: COPY_COUNT }, (_, copy) => (
                  <div key={copy} className="skill-copy" data-skill-copy>
                    {row.items.map((skill, skillIndex) => (
                      <span key={`${copy}-${skill}`} className="contents">
                        <span
                          data-skill-word
                          className={`skill-word${skillIndex % 2 === 1 ? " is-outline" : ""}`}
                        >
                          {skill}
                        </span>
                        <span className="skill-mark" />
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
