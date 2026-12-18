"use client";

import { useEffect } from "react";

import { usePreferences } from "./LanguageThemeProvider";

/* Dark glossy theme ambience + pointer light.
 *
 * Renders one fixed, non-interactive glow layer and, while the
 * gloss theme is active, tracks the pointer with a lerped rAF loop
 * writing --mx/--my (percent) and --lx/--ly (-1..1) on <html>.
 * Glossy surfaces use those vars for their specular highlight
 * (background-attachment: fixed, so the light is consistent across
 * elements) and for cast-shadow shift. No WebGL, no layout work:
 * only CSS variable writes on transform-free backgrounds.
 * Reduced motion / coarse pointers keep the static centered light. */
export default function GlossBackground() {
  const { theme } = usePreferences();

  useEffect(() => {
    if (theme !== "metal") return;
    const root = document.documentElement;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let tx = 50;
    let ty = 38;
    let x = tx;
    let y = ty;
    let raf = 0;
    let running = false;

    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      root.style.setProperty("--mx", `${x.toFixed(2)}%`);
      root.style.setProperty("--my", `${y.toFixed(2)}%`);
      root.style.setProperty("--lx", ((x / 50) - 1).toFixed(3));
      root.style.setProperty("--ly", ((y / 50) - 1).toFixed(3));
      if (Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const onMove = (event: PointerEvent) => {
      tx = (event.clientX / window.innerWidth) * 100;
      ty = (event.clientY / window.innerHeight) * 100;
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [theme]);

  if (theme !== "metal") return null;
  return <div className="gloss_background" aria-hidden="true" />;
}
