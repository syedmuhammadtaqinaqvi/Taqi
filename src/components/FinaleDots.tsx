"use client";

import { useEffect, useRef } from "react";

type Shape = "circle" | "star" | "plus" | "triangle";

type Dot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  rot: number;
  shape: Shape;
};

const SHAPES: Shape[] = ["circle", "star", "plus", "triangle"];

export function FinaleDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest("section");
    if (!canvas || !section) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dots: Dot[] = [];
    const buckets: number[][] = [];
    const pointer = {
      x: 0,
      y: 0,
      ex: 0,
      ey: 0,
      px: 0,
      py: 0,
      vx: 0,
      vy: 0,
      active: false,
      moving: false,
    };

    let frame = 0;
    let running = true;
    let visible = false;
    let asleep = false;
    let idleFrames = 0;
    let lastMoveAt = 0;
    let width = 0;
    let height = 0;

    const compact = () => width < 768;
    const gap = () => (compact() ? 7.5 : 8.5);

    const makeDot = (x: number, y: number, index: number): Dot => {
      const shape = SHAPES[index % SHAPES.length];
      const base = compact() ? 6.75 + Math.random() * 1.75 : 8.25 + Math.random() * 2.25;
      return {
        x,
        y,
        vx: 0,
        vy: 0,
        r: shape === "circle" ? base : base * 1.08,
        rot: Math.random() * Math.PI * 2,
        shape,
      };
    };

    const targetCount = () => {
      const spacing = compact() ? 22 : 28;
      const poolHeight = height * 0.36;
      return Math.max(
        1,
        Math.round((width / spacing) * (poolHeight / spacing) * 1.08 * 1.25),
      );
    };

    const seed = () => {
      dots.length = 0;
      const count = targetCount();
      const poolTop = height * 0.64;
      for (let index = 0; index < count; index += 1) {
        dots.push(
          makeDot(
            14 + Math.random() * Math.max(1, width - 28),
            poolTop + Math.random() * Math.max(1, height - poolTop - 14),
            index,
          ),
        );
      }
    };

    const freeze = () => {
      for (const dot of dots) {
        dot.vx = 0;
        dot.vy = 0;
      }
      idleFrames = 0;
      pointer.moving = false;
      pointer.vx = 0;
      pointer.vy = 0;
      asleep = true;
    };

    const wake = () => {
      asleep = false;
      idleFrames = 0;
      start();
    };

    const localPoint = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const setPointer = (event: PointerEvent) => {
      const point = localPoint(event);
      if (!pointer.active) {
        pointer.ex = point.x;
        pointer.ey = point.y;
        pointer.px = point.x;
        pointer.py = point.y;
      }
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.active = true;
    };

    const inPool = () => pointer.y > height * 0.5;

    const onPointerMove = (event: PointerEvent) => {
      setPointer(event);
      const speed = Math.hypot(pointer.x - pointer.px, pointer.y - pointer.py);
      pointer.px = pointer.x;
      pointer.py = pointer.y;
      if (speed > 0.45 && inPool()) {
        pointer.moving = true;
        lastMoveAt = performance.now();
        wake();
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.moving = false;
    };

    const drawShape = (dot: Dot) => {
      context.save();
      context.translate(dot.x, dot.y);
      context.rotate(dot.rot);
      context.beginPath();

      if (dot.shape === "circle") {
        context.arc(0, 0, dot.r, 0, Math.PI * 2);
      } else if (dot.shape === "star") {
        const spikes = 5;
        const inner = dot.r * 0.42;
        for (let index = 0; index < spikes * 2; index += 1) {
          const radius = index % 2 === 0 ? dot.r : inner;
          const angle = (Math.PI / spikes) * index - Math.PI / 2;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          if (index === 0) {
            context.moveTo(x, y);
          } else {
            context.lineTo(x, y);
          }
        }
        context.closePath();
      } else if (dot.shape === "plus") {
        const arm = dot.r * 0.34;
        context.moveTo(-arm, -dot.r);
        context.lineTo(arm, -dot.r);
        context.lineTo(arm, -arm);
        context.lineTo(dot.r, -arm);
        context.lineTo(dot.r, arm);
        context.lineTo(arm, arm);
        context.lineTo(arm, dot.r);
        context.lineTo(-arm, dot.r);
        context.lineTo(-arm, arm);
        context.lineTo(-dot.r, arm);
        context.lineTo(-dot.r, -arm);
        context.lineTo(-arm, -arm);
        context.closePath();
      } else {
        context.moveTo(0, -dot.r);
        context.lineTo(dot.r * 0.92, dot.r * 0.7);
        context.lineTo(-dot.r * 0.92, dot.r * 0.7);
        context.closePath();
      }

      context.fill();
      context.restore();
    };

    const paint = () => {
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#f1f1f6";
      for (const dot of dots) {
        drawShape(dot);
      }
    };

    const clampDot = (dot: Dot) => {
      if (dot.x < dot.r) {
        dot.x = dot.r;
        dot.vx = 0;
      } else if (dot.x > width - dot.r) {
        dot.x = width - dot.r;
        dot.vx = 0;
      }

      if (dot.y > height - dot.r) {
        dot.y = height - dot.r;
        if (dot.vy > 0) {
          dot.vy = 0;
        }
      } else if (dot.y < dot.r) {
        dot.y = dot.r;
        if (dot.vy < 0) {
          dot.vy = 0;
        }
      }
    };

    const separate = (soft = false) => {
      const cell = compact() ? 34 : 44;
      const cols = Math.max(1, Math.ceil(width / cell));
      const rows = Math.max(1, Math.ceil(height / cell) + 2);
      const total = cols * rows;
      const minGap = gap();

      while (buckets.length < total) {
        buckets.push([]);
      }
      for (let index = 0; index < total; index += 1) {
        buckets[index].length = 0;
      }

      for (let index = 0; index < dots.length; index += 1) {
        const dot = dots[index];
        const col = Math.min(cols - 1, Math.max(0, Math.floor(dot.x / cell)));
        const row = Math.min(rows - 1, Math.max(0, Math.floor(dot.y / cell)));
        buckets[row * cols + col].push(index);
      }

      for (let index = 0; index < dots.length; index += 1) {
        const dot = dots[index];
        const col = Math.min(cols - 1, Math.max(0, Math.floor(dot.x / cell)));
        const row = Math.min(rows - 1, Math.max(0, Math.floor(dot.y / cell)));

        for (let oy = -1; oy <= 1; oy += 1) {
          for (let ox = -1; ox <= 1; ox += 1) {
            const nextCol = col + ox;
            const nextRow = row + oy;
            if (nextCol < 0 || nextRow < 0 || nextCol >= cols || nextRow >= rows) {
              continue;
            }

            const bucket = buckets[nextRow * cols + nextCol];
            for (const otherIndex of bucket) {
              if (otherIndex <= index) {
                continue;
              }

              const other = dots[otherIndex];
              const dx = other.x - dot.x;
              const dy = other.y - dot.y;
              const minDist = dot.r + other.r + minGap;
              const distSq = dx * dx + dy * dy;
              if (distSq === 0 || distSq >= minDist * minDist) {
                continue;
              }

              const dist = Math.sqrt(distSq);
              const push = ((minDist - dist) / dist) * (soft ? 0.34 : 0.5);
              const px = dx * push;
              const py = dy * push;
              dot.x -= px;
              dot.y -= py;
              other.x += px;
              other.y += py;
            }
          }
        }
      }
    };

    const settleInstantly = () => {
      for (let stepIndex = 0; stepIndex < 48; stepIndex += 1) {
        for (const dot of dots) {
          dot.vy += 0.45;
          dot.x += dot.vx;
          dot.y += dot.vy;
          clampDot(dot);
          dot.vx *= 0.7;
          dot.vy *= 0.7;
        }
        separate();
        separate();
        for (const dot of dots) {
          clampDot(dot);
        }
      }
    };

    const step = () => {
      const prevEx = pointer.ex;
      const prevEy = pointer.ey;
      pointer.ex += (pointer.x - pointer.ex) * 0.48;
      pointer.ey += (pointer.y - pointer.ey) * 0.48;
      pointer.vx = pointer.ex - prevEx;
      pointer.vy = pointer.ey - prevEy;

      const cursorLive =
        pointer.moving && performance.now() - lastMoveAt < 120;
      const radius = compact() ? 104 : 148;

      for (const dot of dots) {
        if (cursorLive) {
          const dx = pointer.ex - dot.x;
          const dy = pointer.ey - dot.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius) {
            const falloff = 1 - dist / radius;
            const weight = falloff * falloff * (3 - 2 * falloff);
            dot.x += pointer.vx * weight * 1.42;
            dot.y += pointer.vy * weight * 1.42;
            dot.vx += pointer.vx * weight * 0.62;
            dot.vy += pointer.vy * weight * 0.62;
            dot.vx += dx * weight * 0.07;
            dot.vy += dy * weight * 0.07;
          }
          dot.vy += 0.16;
        } else {
          dot.vy += 0.55;
        }

        const speed = Math.hypot(dot.vx, dot.vy);
        if (speed > 14) {
          dot.vx = (dot.vx / speed) * 14;
          dot.vy = (dot.vy / speed) * 14;
        }

        dot.x += dot.vx;
        dot.y += dot.vy;
        clampDot(dot);
        dot.vx *= cursorLive ? 0.84 : 0.62;
        dot.vy *= cursorLive ? 0.84 : 0.62;
      }

      separate(cursorLive);
      separate(cursorLive);

      for (const dot of dots) {
        clampDot(dot);
      }

      if (!cursorLive) {
        pointer.moving = false;
        let moving = false;
        for (const dot of dots) {
          if (Math.hypot(dot.vx, dot.vy) < 0.18) {
            dot.vx = 0;
            dot.vy = 0;
          } else {
            moving = true;
          }
        }
        idleFrames = moving ? 0 : idleFrames + 1;
      } else {
        idleFrames = 0;
      }
    };

    const draw = () => {
      if (!running) {
        return;
      }

      if (!visible) {
        frame = 0;
        return;
      }

      if (reduceMotion.matches || asleep) {
        paint();
        frame = 0;
        return;
      }

      step();
      paint();
      if (
        !pointer.moving &&
        (idleFrames > 5 || (lastMoveAt > 0 && performance.now() - lastMoveAt > 1800))
      ) {
        freeze();
        paint();
        frame = 0;
        return;
      }
      frame = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (!frame && running && visible) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const nextWidth = rect.width;
      const nextHeight = rect.height;
      if (
        dots.length > 0 &&
        Math.abs(nextWidth - width) < 1 &&
        Math.abs(nextHeight - height) < 1
      ) {
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      settleInstantly();
      freeze();
      paint();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          resize();
        }
      },
      { threshold: 0.05 },
    );

    resize();
    observer.observe(section);
    window.addEventListener("resize", resize);
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="finale-dots" aria-hidden="true" />;
}
