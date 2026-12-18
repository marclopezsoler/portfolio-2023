"use client";

import { useEffect } from "react";
import { Helmet } from "react-helmet";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "@/app/_data/data";
import NextWork from "@/app/components/NextWork";

import styles from "@/public/styles/WorkDetail.module.scss";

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
      <main className={styles.not_found}>
        <p className={styles.kicker}>projects</p>
        <h1 className={styles.not_found_title}>Project not found</h1>
        <Link href="/work" className={styles.back_link}>
          {"<- back to all projects"}
        </Link>
      </main>
    );
  }

  const nextWork = works[(workIndex + 1) % works.length];

  return (
    <motion.div
      className="container text-center bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Helmet title={`${work.title} | marc lópez portfolio`} />
      <main className={styles.work_detail}>
        <header className={styles.hero}>
          <Link href="/work" className={styles.back_link}>
            {"<- all projects"}
          </Link>
          <p className={styles.kicker}>
            {work.context}
            {work.period ? ` / ${work.period}` : ""}
          </p>
          <h1 className={styles.title}>{work.title}</h1>
          <p className={styles.subtitle}>{work.subtitle}</p>
          <p className={styles.summary}>{work.summary}</p>
          <div className={styles.tags}>
            {work.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
          {work.link ? (
            <a
              href={work.link}
              target="_blank"
              rel="noreferrer"
              className={styles.cta}
            >
              {work.linkLabel ?? "Open project"} {"->"}
            </a>
          ) : null}
        </header>

        <section className={styles.meta} aria-label="Project details">
          <div className={styles.meta_item}>
            <span className={styles.meta_label}>role</span>
            <p className={styles.meta_value}>{work.role}</p>
          </div>
          <div className={styles.meta_item}>
            <span className={styles.meta_label}>context</span>
            <p className={styles.meta_value}>{work.context}</p>
          </div>
          {work.period ? (
            <div className={styles.meta_item}>
              <span className={styles.meta_label}>period</span>
              <p className={styles.meta_value}>{work.period}</p>
            </div>
          ) : null}
          <div className={styles.meta_item}>
            <span className={styles.meta_label}>stack</span>
            <p className={styles.meta_value}>{work.stack.join(", ")}</p>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>overview</h2>
          {work.description.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>what I built</h2>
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

        <section className={styles.section}>
          <h2 className={styles.section_title}>stack</h2>
          <div className={styles.stack}>
            {work.stack.map((item) => (
              <span key={item} className={styles.stack_item}>
                {item}
              </span>
            ))}
          </div>
        </section>

        <NextWork nextWork={nextWork} />
      </main>
    </motion.div>
  );
}
