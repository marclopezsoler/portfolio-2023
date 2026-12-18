"use client";

import { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";

import works from "../_data/data";
import WorkCategory from "../components/WorkCategory";

import styles from "@/public/styles/Work.module.scss";

const filters = [
  "all",
  "product",
  "ai",
  "chatbots",
  "mobile",
  "health",
  "commerce",
  "personal",
  "open source",
];

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const visibleWorks = useMemo(
    () =>
      activeFilter === "all"
        ? works
        : works.filter((work) => work.tags.includes(activeFilter)),
    [activeFilter]
  );

  return (
    <motion.div
      className="container text-center bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet title="work | marc lópez portfolio" />
      <main className={styles.main}>
        <header className={styles.header}>
          <p className={styles.kicker}>selected work</p>
          <h1 className={styles.heading}>projects</h1>
          <p className={styles.intro}>
            Products, platforms and research I have built end to end, from
            AI assistants in production to open-source tools and interactive
            exhibitions. Open a project for what I built, the stack and my
            role in it.
          </p>
          <div className={styles.filters} role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`${styles.filter} ${
                  activeFilter === filter ? styles.filter_active : ""
                }`}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <p className={styles.count}>
            {visibleWorks.length}{" "}
            {visibleWorks.length === 1 ? "project" : "projects"}
          </p>
        </header>
        <section className={styles.work_container}>
          <WorkCategory works={visibleWorks} />
        </section>
      </main>
    </motion.div>
  );
};

export default WorkPage;
