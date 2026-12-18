"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

import ContactForm from "../components/ContactForm";
import { trackEvent } from "../components/analytics";
import { usePreferences } from "../components/LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

const ContactPage = () => {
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
            <p className={styles.kicker}>{t.contact.kicker}</p>
            <h1 className={styles.title}>{t.contact.title}</h1>
            <p className={`${styles.lede} ${styles.lede_mono}`}>{`// ${t.contact.lede}`}</p>
          </header>
          <section aria-label={t.contact.formLabel}>
            <ContactForm />
          </section>
        </div>
        <nav className={styles.links_row} aria-label={t.contact.profiles}>
          <a
            href="https://www.linkedin.com/in/marclopezsoler/"
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("outbound_click", { destination: "linkedin" })}
          >
            linkedin
          </a>
          <a
            href="https://github.com/marclopezsoler"
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("outbound_click", { destination: "github" })}
          >
            github
          </a>
          <a
            href="https://www.instagram.com/lopezsmarc/"
            target="_blank"
            rel="noreferrer"
            onClick={() => trackEvent("outbound_click", { destination: "instagram" })}
          >
            instagram
          </a>
        </nav>
      </main>
    </motion.div>
  );
};

export default ContactPage;
