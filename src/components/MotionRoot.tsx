"use client";

import { Loader, MOTION_READY_EVENT } from "@/components/Loader";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

type MotionRootProps = {
  children: ReactNode;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isMotionReady() {
  return document.documentElement.dataset.motionReady === "1";
}

export function MotionRoot({ children }: MotionRootProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const heroLinesRef = useRef<Element[]>([]);

  const playHeroReveal = () => {
    if (prefersReducedMotion()) {
      gsap.set("[data-hero-split]", { clearProps: "all" });
      return;
    }

    if (!heroLinesRef.current.length) {
      gsap.set("[data-hero-split]", { clearProps: "all" });
      return;
    }

    gsap.to(heroLinesRef.current, {
      yPercent: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: "power3.out",
    });
  };

  useEffect(() => {
    if (prefersReducedMotion()) {
      return;
    }

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
      lerp: 0.09,
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    if (!isMotionReady()) {
      lenis.stop();
    }

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onReady = () => {
      lenis.start();
      playHeroReveal();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const onResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener(MOTION_READY_EVENT, onReady);
    window.addEventListener("load", onResize);

    return () => {
      window.removeEventListener(MOTION_READY_EVENT, onReady);
      window.removeEventListener("load", onResize);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion() || !rootRef.current) {
        return;
      }

      const splits: SplitText[] = [];
      const heroLines: Element[] = [];

      try {
        rootRef.current.querySelectorAll<HTMLElement>("[data-hero-split]").forEach(
          (element) => {
            const split = SplitText.create(element, {
              type: "lines",
              mask: "lines",
            });
            splits.push(split);
            heroLines.push(...split.lines);
          },
        );

        heroLinesRef.current = heroLines;

        const reveal = () => {
          if (!heroLinesRef.current.length) {
            gsap.set("[data-hero-split]", { clearProps: "all" });
            return;
          }
          gsap.fromTo(
            heroLinesRef.current,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.8,
              stagger: 0.08,
              ease: "power3.out",
            },
          );
        };

        if (isMotionReady()) {
          reveal();
        } else {
          window.addEventListener(MOTION_READY_EVENT, reveal, { once: true });
        }

        const failsafe = window.setTimeout(() => {
          gsap.set(heroLinesRef.current, { yPercent: 0 });
        }, 1800);

        return () => {
          window.removeEventListener(MOTION_READY_EVENT, reveal);
          window.clearTimeout(failsafe);
          splits.forEach((split) => split.revert());
          heroLinesRef.current = [];
        };
      } catch {
        splits.forEach((split) => split.revert());
        heroLinesRef.current = [];
        gsap.set("[data-hero-split]", { clearProps: "all" });
      }

      return () => {
        splits.forEach((split) => split.revert());
        heroLinesRef.current = [];
        gsap.set("[data-hero-split]", { clearProps: "all" });
      };
    },
  );

  useGSAP(() => {
      if (prefersReducedMotion() || !rootRef.current) {
        return;
      }

      const root = rootRef.current;
      const splits: SplitText[] = [];
      const cleanups: Array<() => void> = [];

      try {
        root.querySelectorAll<HTMLElement>("[data-reveal-heading]").forEach(
          (element) => {
            const split = SplitText.create(element, {
              type: "words",
              mask: "words",
            });
            splits.push(split);
            gsap.from(split.words, {
              yPercent: 110,
              duration: 0.8,
              stagger: 0.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 88%",
                once: true,
              },
            });
          },
        );

        root.querySelectorAll("section").forEach((section) => {
          const bodies = section.querySelectorAll("[data-reveal-body]");
          if (!bodies.length) {
            return;
          }

          gsap.from(bodies, {
            y: 24,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 82%",
              once: true,
            },
          });
        });

        const shots = root.querySelectorAll("[data-reveal-shot]");
        if (shots.length) {
          gsap.from(shots, {
            y: 32,
            autoAlpha: 0,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: shots[0],
              start: "top 90%",
              once: true,
            },
          });
        }

        const timeline = root.querySelector<HTMLElement>("[data-timeline-line]");
        if (timeline) {
          gsap.fromTo(
            timeline,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: timeline.parentElement,
                start: "top 72%",
                end: "bottom 72%",
                scrub: 0.4,
              },
            },
          );
        }

        const magnetic = root.querySelector<HTMLElement>("[data-magnetic]");
        if (magnetic && window.matchMedia("(pointer: fine)").matches) {
          const xTo = gsap.quickTo(magnetic, "x", {
            duration: 0.4,
            ease: "power3.out",
          });
          const yTo = gsap.quickTo(magnetic, "y", {
            duration: 0.4,
            ease: "power3.out",
          });

          const onMove = (event: PointerEvent) => {
            const rect = magnetic.getBoundingClientRect();
            const x = event.clientX - (rect.left + rect.width / 2);
            const y = event.clientY - (rect.top + rect.height / 2);
            xTo(x * 0.28);
            yTo(y * 0.28);
          };

          const onLeave = () => {
            xTo(0);
            yTo(0);
          };

          magnetic.addEventListener("pointermove", onMove);
          magnetic.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            magnetic.removeEventListener("pointermove", onMove);
            magnetic.removeEventListener("pointerleave", onLeave);
            gsap.set(magnetic, { x: 0, y: 0 });
          });
        }

        const mm = gsap.matchMedia();
        mm.add(
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          () => {
            const pin = root.querySelector<HTMLElement>("[data-work-pin]");
            const track = root.querySelector<HTMLElement>("[data-staffora-track]");
            const gallery = root.querySelector<HTMLElement>(
              "[data-staffora-gallery]",
            );
            if (!pin || !track || !gallery) {
              return;
            }

            const getDistance = () =>
              Math.max(0, track.scrollWidth - gallery.clientWidth);

            gsap.to(track, {
              x: () => -getDistance(),
              ease: "none",
              scrollTrigger: {
                trigger: pin,
                start: "top top",
                end: () => `+=${getDistance()}`,
                pin: true,
                scrub: 0.4,
                anticipatePin: 0,
                invalidateOnRefresh: true,
              },
            });
          },
        );
        cleanups.push(() => mm.revert());

        const workLinks = document.querySelectorAll<HTMLAnchorElement>(
          'a[href="#work"]',
        );
        const onWorkClick = (event: Event) => {
          const work = document.getElementById("work");
          const lenis = lenisRef.current;
          if (!work || !lenis) {
            return;
          }
          event.preventDefault();
          lenis.scrollTo(work, { offset: 0 });
          history.replaceState(null, "", "#work");
        };
        workLinks.forEach((link) => link.addEventListener("click", onWorkClick));
        cleanups.push(() => {
          workLinks.forEach((link) =>
            link.removeEventListener("click", onWorkClick),
          );
        });
      } catch {
        splits.forEach((split) => split.revert());
        gsap.set("[data-reveal-body], [data-reveal-shot], [data-timeline-line]", {
          clearProps: "all",
        });
      }

      let refreshFrame = 0;
      const scheduleRefresh = () => {
        if (refreshFrame) {
          return;
        }
        refreshFrame = window.requestAnimationFrame(() => {
          refreshFrame = 0;
          ScrollTrigger.refresh();
        });
      };
      cleanups.push(() => window.cancelAnimationFrame(refreshFrame));

      root.querySelectorAll("img").forEach((image) => {
        if (!image.complete) {
          image.addEventListener("load", scheduleRefresh, { once: true });
          cleanups.push(() => image.removeEventListener("load", scheduleRefresh));
        }
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        splits.forEach((split) => split.revert());
      };
    },
  );

  return (
    <div ref={rootRef}>
      <Loader />
      {children}
    </div>
  );
}
