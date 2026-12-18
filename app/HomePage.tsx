"use client";

import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "./_data/data";

import styles from "@/public/styles/Minimal.module.scss";

const HomePage = () => {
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
      <Helmet title="marc lópez portfolio" />
      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>{"// product engineer"}</p>
          <h1 className={styles.title}>marc lópez</h1>
          <p className={styles.lede}>
            I build AI assistants and SaaS products.
          </p>
          <div>
            <Link href="/work" className={styles.text_link}>
              {"view work ->"}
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
        <nav className={styles.bottom_bar} aria-label="Highlighted projects">
          {featuredWorks.map((work, index) => (
            <Link key={work.id} href={`/work/${work.id}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {work.title.toLowerCase()}
            </Link>
          ))}
        </nav>
      </main>
    </motion.div>
  );
};

export default HomePage;
