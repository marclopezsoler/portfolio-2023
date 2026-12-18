"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "@/public/styles/components/Header.module.scss";

const navItems = [
  { href: "/work", label: "work" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

export default function Header() {
  const pathname = usePathname() ?? "/";
  const pathLabel =
    pathname === "/" ? "marc@barcelona:~" : `marc@barcelona:~${pathname}`;

  return (
    <>
      <div className={styles.crosshairs} aria-hidden="true">
        <span className={`${styles.cross} ${styles.cross_tl}`} />
        <span className={`${styles.cross} ${styles.cross_tr}`} />
        <span className={`${styles.cross} ${styles.cross_bl}`} />
        <span className={`${styles.cross} ${styles.cross_br}`} />
      </div>
      <header className={styles.header}>
        <Link href="/" className={styles.path} aria-label="Home">
          {pathLabel}
        </Link>
        <nav className={styles.nav} aria-label="Main">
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
      </header>
    </>
  );
}
