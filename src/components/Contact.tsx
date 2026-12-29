"use client";

import { profile } from "@/data/content";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) {
        return;
      }

      const heading = section.querySelector<HTMLElement>("[data-contact-split]");
      if (!heading) {
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(heading, { clearProps: "all" });
        return;
      }

      try {
        const split = SplitText.create(heading, {
          type: "words,chars",
          mask: "chars",
        });

        gsap.set(split.chars, { yPercent: 120 });

        gsap.to(split.chars, {
          yPercent: 0,
          stagger: 0.03,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 35%",
            scrub: 0.35,
          },
        });

        return () => {
          split.revert();
        };
      } catch {
        gsap.set(heading, { clearProps: "all" });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-tone="dark"
      aria-labelledby="contact-heading"
      className="contact-section flow-section"
    >
      <div className="contact-panel page-shell">
        <p className="kicker mb-6">06 — Contact</p>
        <h2
          id="contact-heading"
          data-contact-split
          className="display contact-title"
        >
          Let&apos;s work together
        </h2>
        <p className="type-body contact-copy">
          If you are building something useful, I would be glad to hear from
          you.
        </p>
        <div className="contact-actions">
          <a
            href={`mailto:${profile.email}`}
            data-magnetic
            className="magnetic-cta btn contact-email"
          >
            {profile.email}
          </a>
          <a href={profile.phoneHref} className="btn contact-phone">
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
