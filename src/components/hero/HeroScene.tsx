"use client";

import { HeroFallback } from "@/components/hero/HeroFallback";
import type { PointerState } from "@/components/hero/HeroCanvas";
import { MOTION_READY_EVENT } from "@/components/Loader";
import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const HeroCanvas = dynamic(
  () =>
    import("@/components/hero/HeroCanvas").catch(() => ({
      default: function HeroCanvasUnavailable() {
        return null;
      },
    })),
  { ssr: false },
);

class HeroCanvasBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function subscribeMotion(onStoreChange: () => void) {
  window.addEventListener(MOTION_READY_EVENT, onStoreChange);
  return () => window.removeEventListener(MOTION_READY_EVENT, onStoreChange);
}

function getMotionReady() {
  return document.documentElement.dataset.motionReady === "1";
}

function subscribeMedia(onStoreChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compact = window.matchMedia("(max-width: 1023px)");
  motion.addEventListener("change", onStoreChange);
  compact.addEventListener("change", onStoreChange);
  return () => {
    motion.removeEventListener("change", onStoreChange);
    compact.removeEventListener("change", onStoreChange);
  };
}

function getReduceMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getCompact() {
  return window.matchMedia("(max-width: 1023px)").matches;
}

let webglSupport: boolean | null = null;

function detectWebGL() {
  if (webglSupport !== null) {
    return webglSupport;
  }

  try {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    webglSupport = false;
  }

  return webglSupport;
}

export function HeroScene() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pointer = useRef<PointerState>({
    x: 0,
    y: 0,
    active: false,
    burst: 0,
  });
  const gesture = useRef({ x: 0, y: 0, t: 0, moved: false });
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);
  const [allow3d, setAllow3d] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);

  const motionReady = useSyncExternalStore(subscribeMotion, getMotionReady, () => false);
  const reduceMotion = useSyncExternalStore(subscribeMedia, getReduceMotion, () => true);
  const compact = useSyncExternalStore(subscribeMedia, getCompact, () => true);
  const webgl = useSyncExternalStore(
    () => () => {},
    detectWebGL,
    () => false,
  );

  const canLoad3d = motionReady && webgl && !reduceMotion && !sceneFailed;
  const live = canLoad3d && allow3d;

  useEffect(() => {
    if (!canLoad3d) {
      return;
    }

    const start = () => setAllow3d(true);
    const idle = window.requestIdleCallback;
    if (idle) {
      const id = idle(start, { timeout: 900 });
      return () => window.cancelIdleCallback(id);
    }

    const timer = window.setTimeout(start, 200);
    return () => window.clearTimeout(timer);
  }, [canLoad3d]);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: "80px 0px", threshold: 0.05 },
    );
    observer.observe(node);

    const onVisibility = () => {
      setPageVisible(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    const node = wrapRef.current;
    if (!node || !live) {
      pointer.current.active = false;
      return;
    }

    const setPointer = (event: PointerEvent, active: boolean) => {
      const rect = node.getBoundingClientRect();
      pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.current.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.current.active = active;
    };

    const onMove = (event: PointerEvent) => {
      const fine = event.pointerType === "mouse" || event.pointerType === "pen";
      if (fine) {
        setPointer(event, true);
        return;
      }

      if (!pointer.current.active) {
        return;
      }

      const dx = event.clientX - gesture.current.x;
      const dy = event.clientY - gesture.current.y;
      if (Math.hypot(dx, dy) > 12) {
        gesture.current.moved = true;
      }
      setPointer(event, true);
    };

    const onDown = (event: PointerEvent) => {
      gesture.current = {
        x: event.clientX,
        y: event.clientY,
        t: performance.now(),
        moved: false,
      };
      setPointer(event, true);
    };

    const onUp = (event: PointerEvent) => {
      const elapsed = performance.now() - gesture.current.t;
      const tapped = !gesture.current.moved && elapsed < 450;
      if (tapped) {
        pointer.current.burst += 1;
      }
      const fine = event.pointerType === "mouse" || event.pointerType === "pen";
      pointer.current.active = fine;
      if (fine) {
        setPointer(event, true);
      }
    };

    const onLeave = () => {
      pointer.current.active = false;
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerdown", onDown);
    node.addEventListener("pointerup", onUp);
    node.addEventListener("pointercancel", onLeave);
    node.addEventListener("pointerleave", onLeave);
    return () => {
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerdown", onDown);
      node.removeEventListener("pointerup", onUp);
      node.removeEventListener("pointercancel", onLeave);
      node.removeEventListener("pointerleave", onLeave);
    };
  }, [live]);

  return (
    <div
      ref={wrapRef}
      className={`hero-scene${live && sceneReady && !sceneFailed ? " is-live" : ""}`}
    >
      <HeroFallback />
      {live ? (
        <HeroCanvasBoundary
          onError={() => {
            setSceneFailed(true);
            setSceneReady(false);
            setAllow3d(false);
          }}
        >
          <HeroCanvas
            key={compact ? "compact" : "wide"}
            active={inView && pageVisible}
            compact={compact}
            pointer={pointer}
            onReady={() => setSceneReady(true)}
          />
        </HeroCanvasBoundary>
      ) : null}
    </div>
  );
}
