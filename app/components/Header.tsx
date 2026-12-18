"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { languages, Lang, localePath } from "../_data/i18n";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";
import { usePreferences } from "./LanguageThemeProvider";
import { METAL_THEME_ENABLED } from "./theme";

import styles from "@/public/styles/components/Header.module.scss";

/* Techy stroke icons: sun = core + short square-capped rays, moon = crescent outline. */
function SunIcon() {
  return (
    <svg
      className={styles.theme_icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      className={styles.theme_icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M20.4 13.2A8.8 8.8 0 1 1 10.8 3.6a7.4 7.4 0 1 0 9.6 9.6Z" />
    </svg>
  );
}

function HexIcon() {
  return (
    <svg
      className={styles.theme_icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z" />
      <path d="M12 8.2 15.4 10.1v3.8L12 15.8 8.6 13.9v-3.8Z" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const { lang, setLang, theme, toggleTheme, t } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const pathLabel =
    pathname === "/" ? "marc@barcelona:~" : `marc@barcelona:~${pathname}`;
  const shortPathLabel = pathname === "/" ? "~" : `~${pathname}`;

  const navItems = [
    { href: localePath(lang, "/work"), label: t.nav.work },
    { href: localePath(lang, "/about"), label: t.nav.about },
    { href: localePath(lang, "/contact"), label: t.nav.contact },
  ];

  /* Close the language menu on outside click or Escape. */
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!selectorRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  /* Close on navigation. */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const openMenu = () => {
    setMenuOpen(true);
    requestAnimationFrame(() => {
      const index = languages.findIndex((item) => item.code === lang);
      optionRefs.current[index]?.focus();
    });
  };

  const chooseLang = (code: Lang) => {
    setLang(code);
    setMenuOpen(false);
    buttonRef.current?.focus();
  };

  const onMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();
    const current = optionRefs.current.findIndex(
      (el) => el === document.activeElement
    );
    const delta = event.key === "ArrowDown" ? 1 : -1;
    const next = (current + delta + languages.length) % languages.length;
    optionRefs.current[next]?.focus();
  };

  return (
    <>
      <div className={styles.crosshairs} aria-hidden="true">
        <span className={`${styles.cross} ${styles.cross_tl}`} />
        <span className={`${styles.cross} ${styles.cross_tr}`} />
        <span className={`${styles.cross} ${styles.cross_bl}`} />
        <span className={`${styles.cross} ${styles.cross_br}`} />
      </div>
      <header className={styles.header}>
        <Link href={localePath(lang, "/")} className={styles.path} aria-label={t.header.homeLabel}>
          <span className={styles.path_full}>{pathLabel}</span>
          <span className={styles.path_short}>{shortPathLabel}</span>
        </Link>
        <div className={styles.right}>
          <nav className={styles.nav} aria-label={t.header.mainNav}>
            {navItems.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.nav_link} ${active ? styles.active : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className={styles.controls}>
            <button
              type="button"
              className={`${styles.control_button} ${styles.palette_button}`}
              aria-label={t.palette.openPalette}
              title={t.palette.openPalette}
              onClick={() =>
                window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))
              }
            >
              [{t.palette.hint}]
            </button>
            <div className={styles.selector} ref={selectorRef}>
              <button
                type="button"
                ref={buttonRef}
                className={styles.control_button}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                aria-label={`${t.header.language}: ${lang}`}
                onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
              >
                {lang} <span aria-hidden="true">{"▾"}</span>
              </button>
              {menuOpen ? (
                <div
                  className={styles.menu}
                  role="menu"
                  aria-label={t.header.language}
                  onKeyDown={onMenuKeyDown}
                >
                  {languages.map((item, index) => (
                    <button
                      key={item.code}
                      type="button"
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      role="menuitemradio"
                      aria-checked={item.code === lang}
                      className={`${styles.menu_item} ${
                        item.code === lang ? styles.menu_item_active : ""
                      }`}
                      onClick={() => chooseLang(item.code)}
                    >
                      <span>{item.code}</span>
                      <span className={styles.menu_name}>{item.name}</span>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <button
              type="button"
              className={`${styles.control_button} ${styles.theme_button}`}
              aria-label={
                theme === "dark"
                  ? t.header.themeToLight
                  : theme === "light" && METAL_THEME_ENABLED
                    ? t.header.themeToMetal
                    : t.header.themeToDark
              }
              title={
                theme === "dark"
                  ? t.header.themeToLight
                  : theme === "light" && METAL_THEME_ENABLED
                    ? t.header.themeToMetal
                    : t.header.themeToDark
              }
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <SunIcon />
              ) : theme === "light" && METAL_THEME_ENABLED ? (
                <HexIcon />
              ) : (
                <MoonIcon />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
