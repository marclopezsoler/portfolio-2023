"use client";

import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "@/app/_data/data";

import styles from "@/public/styles/Minimal.module.scss";

interface WorkDetailParams {
  params: { id: string };
}

export default function WorkDetailPage({ params }: WorkDetailParams) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const workIndex = works.findIndex((work) => work.id === params.id);
  const work = works[workIndex];

  if (!work) {
    return (
      <main className={styles.page}>
        <p className={styles.kicker}>{"// 404"}</p>
        <h1 className={styles.title}>not found</h1>
        <Link href="/work" className={styles.text_link}>
          {"<- back to work"}
        </Link>
      </main>
    );
  }

  const nextWork = works[(workIndex + 1) % works.length];
  const indexLabel = String(workIndex + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet title={`${work.title} | marc lópez portfolio`} />
      <main className={styles.page}>
        <Link href="/work" className={styles.back_link}>
          {"<- work"}
        </Link>
        <div className={styles.split}>
          <header>
            <p className={styles.kicker}>{`// ${indexLabel} case study`}</p>
            <h1 className={styles.title}>{work.title}</h1>
            <p className={styles.lede}>{work.subtitle}.</p>
            <div className={styles.meta}>
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>role</span>
                <p className={styles.meta_value}>{work.role.toLowerCase()}</p>
              </div>
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>context</span>
                <p className={styles.meta_value}>
                  {work.context.toLowerCase()}
                </p>
              </div>
              {work.period ? (
                <div className={styles.meta_row}>
                  <span className={styles.meta_label}>period</span>
                  <p className={styles.meta_value}>{work.period}</p>
                </div>
              ) : null}
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>stack</span>
                <p className={styles.meta_value}>
                  {work.stack.join(" / ").toLowerCase()}
                </p>
              </div>
            </div>
            {work.link ? (
              <a
                href={work.link}
                target="_blank"
                rel="noreferrer"
                className={styles.text_link}
              >
                {(work.linkLabel ?? "Open project").toLowerCase()} {"->"}
              </a>
            ) : null}
          </header>
          <section aria-label="What I built">
            <h2 className={styles.section_title}>what i built</h2>
            <ol className={styles.highlights}>
              {work.highlights.map((highlight, index) => (
                <li key={highlight} className={styles.highlight}>
                  <span className={styles.highlight_index}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{"// overview"}</h2>
          <p className={styles.paragraph}>{work.summary}</p>
          {work.description.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{"// stack"}</h2>
          <div className={styles.tags}>
            {work.stack.map((item) => (
              <span key={item}>{item.toLowerCase()}</span>
            ))}
          </div>
        </section>

        <div className={styles.next_bar}>
          <Link href={`/work/${nextWork.id}`}>
            next: {nextWork.title.toLowerCase()} {"->"}
          </Link>
          <span>
            {indexLabel} / {String(works.length).padStart(2, "0")}
          </span>
        </div>
      </main>
    </motion.div>
  );
}
