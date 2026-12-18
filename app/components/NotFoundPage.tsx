"use client";

import Link from "next/link";

import { localePath } from "../_data/i18n";
import { usePreferences } from "./LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

export default function NotFoundPage() {
  const { lang, t } = usePreferences();

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>{"// 404"}</p>
        <h1 className={styles.title}>
          {t.notFound.title}
          <span className={styles.block_cursor} aria-hidden="true" />
        </h1>
        <p className={styles.lede}>{t.notFound.text}</p>
        <nav className={styles.links_row} aria-label={t.notFound.backLabel}>
          <Link href={localePath(lang, "/")}>{t.notFound.home}</Link>
          <Link href={localePath(lang, "/work")}>{t.notFound.work}</Link>
        </nav>
      </section>
      <span className={styles.edge_left} aria-hidden="true">
        41.3874, 2.1686
      </span>
      <span className={styles.edge_right} aria-hidden="true">
        ts / react / node
      </span>
    </main>
  );
}
