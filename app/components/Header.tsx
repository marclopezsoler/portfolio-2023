"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { languages, Lang } from "../_data/i18n";
import { usePreferences } from "./LanguageThemeProvider";

import styles from "@/public/styles/components/Header.module.scss";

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
    { href: "/work", label: t.nav.work },
    { href: "/about", label: t.nav.about },
    { href: "/contact", label: t.nav.contact },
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
        <Link href="/" className={styles.path} aria-label={t.header.homeLabel}>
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
              className={styles.control_button}
              aria-pressed={theme === "light"}
              aria-label={
                theme === "dark" ? t.header.themeToLight : t.header.themeToDark
              }
              onClick={toggleTheme}
            >
              [{theme === "dark" ? t.header.light : t.header.dark}]
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
