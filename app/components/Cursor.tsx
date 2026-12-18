"use client";

import React, { useEffect, useRef } from "react";
import styles from "@/public/styles/components/Cursor.module.scss";

/* Chunky pixel cursors. Every cell is one big square block, so edges
   are straight staircases with uniform steps, no curve-like varying
   widths. B = outline block, W = fill block, . = empty.
   Arrow: 8x12 blocks, straight 45-degree diagonal, vertical left
   edge, square notch and tail. The tip (top-left block) is the
   hotspot. */
const ARROW = [
  "B.......",
  "BB......",
  "BWB.....",
  "BWWB....",
  "BWWWB...",
  "BWWWWB..",
  "BWWWWWB.",
  "BWWWWWWB",
  "BWWBBBBB",
  "BWBWWB..",
  "BB.BWWB.",
  "B...BBB.",
];

/* Pixel I-beam for text fields, hotspot at its center. 5x9 blocks
   at 2px = 10x18px. White stem and serifs with black outline, so
   the whole shape reads on both themes (a black-only stem vanished
   on dark, leaving two floating white bars). */
const TEXT = [
  "BBBBB",
  "BWWWB",
  ".BWB.",
  ".BWB.",
  ".BWB.",
  ".BWB.",
  ".BWB.",
  "BWWWB",
  "BBBBB",
];

/* Pixel not-allowed sign for disabled controls, center hotspot. */
const NOT_ALLOWED = [
  ".BBBB.",
  "BWWWWB",
  "BWBBWB",
  "BWBWWB",
  "BBWWWB",
  "BWWWWB",
  ".BBBB.",
];

/* Pixel open hand for draggable elements, center hotspot. */
const GRAB = [
  "...BB...",
  "..BWWB..",
  "..BWWBBB",
  "..BWWBWB",
  "BBBWWBWB",
  "BWWWWWWB",
  "BWWWWWWB",
  ".BWWWWWB",
  ".BWWWWWB",
  "..BBBBBB",
];

/* Pixel fist while dragging, center hotspot. */
const GRABBING = [
  ".BBBBBB.",
  "BWWWWWWB",
  "BWBWBWWB",
  "BWWWWWWB",
  "BBBBBBBB",
  "BWWWWWWB",
  ".BWWWWWB",
  "..BBBBBB",
];

/* Pixel hourglass for busy/wait states, center hotspot. */
const WAIT = [
  "BBBBBBB",
  "BWWWWWB",
  ".BWWWB.",
  "..BWB..",
  "...B...",
  "..BWB..",
  ".BWWWB.",
  "BWWWWWB",
  "BBBBBBB",
];

type Variant = "arrow" | "text" | "notAllowed" | "grab" | "grabbing" | "wait";

const MAPS: Record<Variant, string[]> = {
  arrow: ARROW,
  text: TEXT,
  notAllowed: NOT_ALLOWED,
  grab: GRAB,
  grabbing: GRABBING,
  wait: WAIT,
};

function PixelShape({ variant }: { variant: Variant }) {
  const rows = MAPS[variant];
  return (
    <svg
      className={`${styles.shape} ${styles[`shape_${variant}`]}`}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      focusable="false"
      aria-hidden="true"
    >
      {rows.flatMap((row, py) =>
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
  );
}

const TEXT_SELECTOR =
  'textarea, [contenteditable]:not([contenteditable="false"]), ' +
  'input:not([type="button"]):not([type="submit"]):not([type="reset"])' +
  ':not([type="checkbox"]):not([type="radio"]):not([type="range"])' +
  ':not([type="file"]):not([type="color"])';
const DISABLED_SELECTOR =
  ':disabled, [aria-disabled="true"], .disabled';
const BUSY_SELECTOR = '[aria-busy="true"], [data-cursor="wait"]';
const DRAGGABLE_SELECTOR = '[draggable="true"], [data-cursor="grab"]';
const HOVER_SELECTOR =
  'a, button, img, select, label, summary, [role="button"], [role="link"], ' +
  '[role="menuitem"], [role="option"], input[type="button"], ' +
  'input[type="submit"], input[type="reset"], input[type="checkbox"], ' +
  'input[type="radio"], input[type="range"], input[type="file"], ' +
  'input[type="color"]';

function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let rafId = 0;
    let x = -100;
    let y = -100;
    let variant: Variant = "arrow";
    let hovering = false;
    let pressing = false;
    let clickTimeout: ReturnType<typeof setTimeout> | undefined;

    const render = () => {
      rafId = 0;
      /* Outer element carries position only. Variant offset, hover
         scale and click animation live on inner elements, so scaling
         never scales the position (the old hover-jump bug). */
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const setVariant = (next: Variant) => {
      if (next === variant) return;
      cursor.classList.remove(styles[`variant_${variant}`]);
      variant = next;
      cursor.classList.add(styles[`variant_${variant}`]);
    };

    const updateContext = (target: Element | null) => {
      const isHovering = Boolean(target?.closest(HOVER_SELECTOR));
      if (isHovering !== hovering) {
        hovering = isHovering;
        cursor.classList.toggle(styles.hovering, hovering);
      }

      /* Priority: busy > disabled > text > draggable > arrow.
         The arrow itself inverts over links/buttons (hovering class),
         so no native hand ever appears; globals.scss forces
         cursor: none everywhere on hover-capable devices. */
      if (target?.closest(BUSY_SELECTOR)) {
        setVariant("wait");
      } else if (target?.closest(DISABLED_SELECTOR)) {
        setVariant("notAllowed");
      } else if (target?.closest(TEXT_SELECTOR)) {
        setVariant("text");
      } else if (target?.closest(DRAGGABLE_SELECTOR)) {
        setVariant(pressing ? "grabbing" : "grab");
      } else {
        setVariant("arrow");
      }
    };

    const handlePointerMove = (ev: PointerEvent) => {
      x = ev.clientX;
      y = ev.clientY;
      updateContext(ev.target as Element | null);
      cursor.classList.remove(styles.hidden);
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerDown = (ev: PointerEvent) => {
      pressing = true;
      updateContext(ev.target as Element | null);
      cursor.classList.remove(styles.click);
      void cursor.offsetWidth;
      cursor.classList.add(styles.click);
      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        cursor.classList.remove(styles.click);
      }, 220);
    };

    const handlePointerUp = (ev: PointerEvent) => {
      pressing = false;
      updateContext(ev.target as Element | null);
    };

    const handleLeave = () => {
      cursor.classList.add(styles.hidden);
    };

    const handleEnter = () => {
      cursor.classList.remove(styles.hidden);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleLeave);
    document.documentElement.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      document.documentElement.removeEventListener("mouseenter", handleEnter);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(clickTimeout);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`${styles.cursor} ${styles.variant_arrow} ${styles.hidden}`}
      aria-hidden="true"
    >
      <span className={styles.cursor_offset}>
        <span className={styles.cursor_inner}>
          {(Object.keys(MAPS) as Variant[]).map((variant) => (
            <PixelShape key={variant} variant={variant} />
          ))}
        </span>
      </span>
    </div>
  );
}

export default Cursor;
