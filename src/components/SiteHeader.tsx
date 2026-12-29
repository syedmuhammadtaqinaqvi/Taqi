"use client";

import { navItems, profile } from "@/data/content";
import { SocialLinks } from "@/components/SocialLinks";
import { useEffect, useRef, useState } from "react";

export function SiteHeader() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;

      if (reduceMotion.matches || y < 48) {
        setHidden(false);
        return;
      }

      if (delta > 4) {
        setHidden(true);
      } else if (delta < -4) {
        setHidden(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${hidden ? " is-hidden" : ""}`}>
      <div className="page-shell site-header-inner">
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="link type-subheading text-paper">
            {profile.displayName}
          </a>
          <div className="md:hidden">
            <SocialLinks className="text-sm" />
          </div>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-8">
          <nav aria-label="Primary">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden md:block">
            <SocialLinks className="text-sm" />
          </div>
        </div>
      </div>
    </header>
  );
}
