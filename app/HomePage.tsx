"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "./_data/data";
import { localePath, projectText } from "./_data/i18n";
import { trackEvent } from "./components/analytics";
import { usePreferences } from "./components/LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

const HomePage = () => {
  const { lang, t } = usePreferences();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const featuredWorks = works.filter((work) => work.featured);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>{t.home.kicker}</p>
          <h1 className={styles.title}>marc lópez</h1>
          <p className={styles.lede}>
            {t.home.lede}
          </p>
          <div>
            <Link href={localePath(lang, "/work")} className={styles.text_link}>
              {t.home.viewWork}
            </Link>
            <span className={styles.block_cursor} aria-hidden="true" />
          </div>
          <p className={styles.sr_only}>
            Marc López Soler is a product engineer based in Barcelona building
            AI assistants, SaaS platforms and mobile products with TypeScript,
            React, React Native, Node.js and NestJS. Selected work includes
            NEXEN, a citizen AI assistant, AI chat and voice agents, neuragest,
            notiflow and RAG and embeddings research.
          </p>
        </section>
        <span className={styles.edge_left} aria-hidden="true">
          41.3874, 2.1686
        </span>
        <span className={styles.edge_right} aria-hidden="true">
          ts / react / node
        </span>
        <nav className={styles.bottom_bar} aria-label={t.home.highlighted}>
          {featuredWorks.map((work, index) => (
            <Link
              key={work.id}
              href={localePath(lang, `/work/${work.id}`)}
              onClick={() =>
                trackEvent("project_click", { project_slug: work.id })
              }
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {(projectText[work.id]?.[lang]?.title ?? work.title).toLowerCase()}
            </Link>
          ))}
        </nav>
      </main>
    </motion.div>
  );
};

export default HomePage;
