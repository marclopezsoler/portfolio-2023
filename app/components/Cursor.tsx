"use client";

import React, { useEffect, useRef } from "react";
import styles from "@/public/styles/components/Cursor.module.scss";

function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorSmallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorSmall = cursorSmallRef.current;
    if (!cursor || !cursorSmall) return;

    let rafId = 0;
    let x = -100;
    let y = -100;
    let hovering = false;
    let clickTimeout: ReturnType<typeof setTimeout> | undefined;

    const render = () => {
      rafId = 0;
      const transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      cursor.style.transform = transform;
      cursorSmall.style.transform = transform;
    };

    const handlePointerMove = (ev: PointerEvent) => {
      x = ev.clientX;
      y = ev.clientY;

      const target = ev.target as Element | null;
      const isHovering = Boolean(target?.closest("a, button, img"));
      if (isHovering !== hovering) {
        hovering = isHovering;
        cursor.classList.toggle(styles.hovering, hovering);
        cursorSmall.classList.toggle(styles.hovering_small, hovering);
      }

      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleClick = () => {
      cursor.classList.remove(styles.clickBig);
      cursorSmall.classList.remove(styles.clickSmall);
      // Restart the animation on rapid clicks.
      void cursor.offsetWidth;
      cursor.classList.add(styles.clickBig);
      cursorSmall.classList.add(styles.clickSmall);

      clearTimeout(clickTimeout);
      clickTimeout = setTimeout(() => {
        cursor.classList.remove(styles.clickBig);
        cursorSmall.classList.remove(styles.clickSmall);
      }, 300);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("click", handleClick, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("click", handleClick);
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(clickTimeout);
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
        <span className={styles.cursor_ring}></span>
      </div>
      <div
        ref={cursorSmallRef}
        className={styles.cursor_small}
        aria-hidden="true"
      >
        <span className={styles.cursor_dot}></span>
      </div>
    </>
  );
}

export default Cursor;
