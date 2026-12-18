"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import { usePreferences } from "../components/LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

const AboutPage = () => {
  const { t } = usePreferences();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <main className={styles.page}>
        <div className={styles.split}>
          <header>
            <p className={styles.kicker}>{t.about.kicker}</p>
            <h1 className={styles.title}>marc lópez</h1>
            <p className={styles.lede}>
              {t.about.ledeTop}
              <br />
              {t.about.ledeBottom}
            </p>
            <span className={styles.block_cursor} aria-hidden="true" />
          </header>
          <div className={styles.meta} style={{ marginTop: 0 }}>
            {t.about.facts.map(([label, value]) => (
              <div key={label} className={styles.meta_row}>
                <span className={styles.meta_label}>{label}</span>
                <p className={styles.meta_value}>{value}</p>
              </div>
            ))}
          </div>
        </div>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{t.about.background}</h2>
          <p className={styles.paragraph}>{t.about.intro}</p>
          {t.about.paragraphs.map(([lead, rest]) => (
            <p key={lead} className={styles.paragraph}>
              <b>{lead}</b> {rest}
            </p>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{t.about.skillsHeading}</h2>
          <div className={styles.tags}>
            {t.about.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <nav className={styles.links_row} aria-label={t.about.profiles}>
          <a
            href="https://www.linkedin.com/in/marclopezsoler/"
            target="_blank"
            rel="noreferrer"
          >
            {"linkedin ->"}
          </a>
          <a
            href="https://github.com/marclopezsoler"
            target="_blank"
            rel="noreferrer"
          >
            {"github ->"}
          </a>
          <a href="/assets/CV_MarcLopez.pdf" target="_blank">
            {"cv ->"}
          </a>
          <Link href="/contact">{t.about.contactLink}</Link>
        </nav>
      </main>
    </motion.div>
  );
};

export default AboutPage;
