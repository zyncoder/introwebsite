"use client";

import { useEffect, useRef } from "react";

const GLYPHS = "ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎ0123456789:.=*+-<>";
const CELL = 18;
const FRAME_MS = 75;

const glyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** Falling code behind the tools. Stops off screen, and holds still for reduced motion. */
export function Rain() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let cells: string[][] = [];
    let drops: { y: number; speed: number; length: number }[] = [];
    let rows = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drops.forEach((drop, x) => {
        const head = Math.floor(drop.y);
        for (let i = 0; i < drop.length; i++) {
          const y = head - i;
          if (y < 0 || y >= rows) continue;
          ctx.fillStyle = i ? `rgb(63 158 91 / ${0.5 * (1 - i / drop.length)})` : "rgb(140 255 175 / 0.75)";
          ctx.fillText(cells[x][y], x * CELL, y * CELL);
        }
      });
    };

    const step = () => {
      drops.forEach((drop, x) => {
        drop.y += drop.speed;
        if (drop.y - drop.length > rows) drop.y = -Math.random() * rows * 0.6;
        cells[x][Math.floor(Math.random() * rows)] = glyph();
      });
      draw();
    };

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.scale(ratio, ratio);
      ctx.font = `${CELL - 4}px ui-monospace, monospace`;
      ctx.textBaseline = "top";
      rows = Math.ceil(height / CELL);
      const columns = Math.ceil(width / CELL);
      cells = Array.from({ length: columns }, (_, x) => Array.from({ length: rows }, (_, y) => cells[x]?.[y] ?? glyph()));
      drops = Array.from({ length: columns }, (_, x) => drops[x] ?? {
        y: Math.random() * rows * 1.6 - rows * 0.3,
        speed: 0.25 + Math.random() * 0.6,
        length: 6 + Math.floor(Math.random() * 16),
      });
      draw();
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let timer: number | undefined;
    const update = () => {
      window.clearInterval(timer);
      timer = onScreen && !still.matches && !document.hidden ? window.setInterval(step, FRAME_MS) : undefined;
    };

    const sizes = new ResizeObserver(resize);
    const views = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    sizes.observe(canvas);
    views.observe(canvas);
    still.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      sizes.disconnect();
      views.disconnect();
      still.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
