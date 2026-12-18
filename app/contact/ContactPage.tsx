"use client";

import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

import ContactForm from "../components/ContactForm";

import styles from "@/public/styles/Minimal.module.scss";

const ContactPage = () => {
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
      <Helmet title="contact | marc lópez portfolio" />
      <main className={styles.page}>
        <div className={styles.split}>
          <header>
            <p className={styles.kicker}>{"// ping"}</p>
            <h1 className={styles.title}>let&apos;s talk</h1>
            <p className={styles.lede}>Tell me what you are building.</p>
          </header>
          <section aria-label="Contact form">
            <ContactForm />
          </section>
        </div>
        <nav className={styles.links_row} aria-label="Profiles">
          <a
            href="https://www.linkedin.com/in/marclopezsoler/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin
          </a>
          <a
            href="https://github.com/marclopezsoler"
            target="_blank"
            rel="noreferrer"
          >
            github
          </a>
          <a
            href="https://www.instagram.com/lopezsmarc/"
            target="_blank"
            rel="noreferrer"
          >
            instagram
          </a>
        </nav>
      </main>
    </motion.div>
  );
};

export default ContactPage;
