"use client";

import React, { useEffect, useRef } from "react";
import styles from "@/public/styles/components/Cursor.module.scss";

/* Chunky pixel arrow, 11x16 grid. B = outline pixel, W = fill pixel.
   The tip (top-left pixel) is the hotspot. */
const PIXELS = [
  "B..........",
  "BB.........",
  "BWB........",
  "BWWB.......",
  "BWWWB......",
  "BWWWWB.....",
  "BWWWWWB....",
  "BWWWWWWB...",
  "BWWWWWWWB..",
  "BWWWWBBBB..",
  "BWWBWWB....",
  "BWB.BWWB...",
  "BB...BWWB..",
  "B.....BWWB.",
  ".......BWWB",
  "........BBB",
];

function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId = 0;
    let x = -100;
    let y = -100;
    let hovering = false;
    let overTextField = false;
    let clickTimeout: ReturnType<typeof setTimeout> | undefined;

    const render = () => {
      rafId = 0;
      /* Outer element carries position only, tip aligned to the pointer.
         Hover/click transforms live on the inner element, so scaling
         never scales the position (the old hover-jump bug). */
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const handlePointerMove = (ev: PointerEvent) => {
      x = ev.clientX;
      y = ev.clientY;

      const target = ev.target as Element | null;
      const isHovering = Boolean(target?.closest("a, button, img"));
      if (isHovering !== hovering) {
        hovering = isHovering;
        cursor.classList.toggle(styles.hovering, hovering);
      }

      /* Over text fields the native I-beam takes over (see globals.scss)
         and the pixel arrow hides. */
      const isTextField = Boolean(
        target?.closest("input, textarea, select, [contenteditable]")
      );
      if (isTextField !== overTextField) {
        overTextField = isTextField;
        cursor.classList.toggle(styles.hidden, overTextField);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleClick = () => {
      cursor.classList.remove(styles.click);
      // Restart the animation on rapid clicks.
      void cursor.offsetWidth;
      cursor.classList.add(styles.click);

      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        cursor.classList.remove(styles.click);
      }, 220);
    };

    const handleLeave = () => {
      cursor.classList.add(styles.hidden);
    };

    const handleEnter = () => {
      if (!overTextField) cursor.classList.remove(styles.hidden);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("click", handleClick, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(clickTimeout);
    };
  }, []);

  return (
    <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
      <span className={styles.cursor_arrow}>
        <svg
          viewBox="0 0 11 16"
          shapeRendering="crispEdges"
          focusable="false"
        >
          {PIXELS.flatMap((row, py) =>
            row.split("").map((cell, px) =>
              cell === "." ? null : (
                <rect
                  key={`${px}-${py}`}
                  className={cell === "B" ? styles.outline : styles.fill}
                  x={px}
                  y={py}
                  width={1.02}
                  height={1.02}
                />
              )
            )
          )}
        </svg>
      </span>
    </div>
  );
}

export default Cursor;
