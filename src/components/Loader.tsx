"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useSyncExternalStore } from "react";

export const LOADER_KEY = "taqi-loader-seen";
export const MOTION_READY_EVENT = "taqi:motion-ready";

type LoaderMode = "pending" | "show" | "skip";

function subscribe() {
  return () => {};
}

function getClientMode(): LoaderMode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "skip";
  }

  try {
    return sessionStorage.getItem(LOADER_KEY) === "1" ? "skip" : "show";
  } catch {
    return "show";
  }
}

function markMotionReady() {
  document.documentElement.classList.remove("is-loading");
  document.documentElement.dataset.motionReady = "1";
  window.dispatchEvent(new Event(MOTION_READY_EVENT));
}

export function Loader() {
  const mode = useSyncExternalStore<LoaderMode>(
    subscribe,
    getClientMode,
    () => "pending",
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    try {
      sessionStorage.setItem(LOADER_KEY, "1");
    } catch {
      // The page should still continue if storage is unavailable.
    }
    markMotionReady();
    if (rootRef.current) {
      rootRef.current.style.display = "none";
      rootRef.current.setAttribute("aria-hidden", "true");
    }
  };

  useGSAP(
    () => {
      if (mode === "pending") {
        return;
      }

      if (mode === "skip") {
        markMotionReady();
        return;
      }

      document.documentElement.classList.add("is-loading");
      const counter = { value: 0 };
      const failsafe = window.setTimeout(finish, 2800);

      const timeline = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(failsafe);
          finish();
        },
      });

      timeline.to(counter, {
        value: 100,
        duration: 1.55,
        ease: "power3.inOut",
        onUpdate: () => {
          if (countRef.current) {
            countRef.current.textContent = String(Math.round(counter.value)).padStart(
              2,
              "0",
            );
          }
        },
      });

      timeline.to(rootRef.current, {
        yPercent: -100,
        duration: 0.8,
        ease: "power3.inOut",
      });

      return () => {
        window.clearTimeout(failsafe);
      };
    },
    { dependencies: [mode] },
  );

  if (mode !== "show") {
    return null;
  }

  return (
    <div
      ref={rootRef}
      className="site-loader"
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <p className="kicker">Taqi Naqvi</p>
      <p className="display site-loader-count">
        <span ref={countRef}>00</span>
      </p>
    </div>
  );
}
