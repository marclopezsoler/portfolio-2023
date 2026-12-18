"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "@/app/_data/data";
import { localePath, projectScope, projectText } from "@/app/_data/i18n";
import { trackEvent } from "@/app/components/analytics";
import { usePreferences } from "@/app/components/LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

interface WorkDetailParams {
  params: { id: string };
}

export default function WorkDetailPage({ params }: WorkDetailParams) {
  const { lang, t } = usePreferences();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const workIndex = works.findIndex((work) => work.id === params.id);
  const work = works[workIndex];

  if (!work) {
    return (
      <main className={styles.page}>
        <p className={styles.kicker}>{"// 404"}</p>
        <h1 className={styles.title}>{t.detail.notFound}</h1>
        <Link href={localePath(lang, "/work")} className={styles.text_link}>
          {t.detail.backToWork}
        </Link>
      </main>
    );
  }

  const text = projectText[work.id]?.[lang];
  const title = text?.title ?? work.title;
  const subtitle = text?.subtitle ?? work.subtitle;
  const summary = text?.summary ?? work.summary;
  const description = text?.description ?? work.description;
  const highlights = text?.highlights ?? work.highlights;
  const nextWork = works[(workIndex + 1) % works.length];
  const nextTitle = projectText[nextWork.id]?.[lang]?.title ?? nextWork.title;
  const indexLabel = String(workIndex + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <main className={styles.page}>
        <Link href={localePath(lang, "/work")} className={styles.back_link}>
          {t.detail.back}
        </Link>
        <div className={styles.split}>
          <header>
            <p className={styles.kicker}>{`// ${indexLabel} ${t.detail.caseStudy}`}</p>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.lede}>{subtitle}.</p>
            <div className={styles.meta}>
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>{t.detail.role}</span>
                <p className={styles.meta_value}>{(text?.role ?? work.role).toLowerCase()}</p>
              </div>
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>{t.detail.context}</span>
                <p className={styles.meta_value}>
                  {(text?.context ?? work.context).toLowerCase()}
                </p>
              </div>
              {work.period ? (
                <div className={styles.meta_row}>
                  <span className={styles.meta_label}>{t.detail.period}</span>
                  <p className={styles.meta_value}>
                    {text?.period ?? work.period}
                  </p>
                </div>
              ) : null}
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>{t.detail.scope}</span>
                <p className={styles.meta_value}>
                  {projectScope[work.id]?.[lang]}
                </p>
              </div>
              <div className={styles.meta_row}>
                <span className={styles.meta_label}>{t.detail.stack}</span>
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
                onClick={() =>
                  trackEvent("outbound_click", { destination: work.id })
                }
              >
                {(text?.linkLabel ?? work.linkLabel ?? t.detail.openProject).toLowerCase()} {"->"}
              </a>
            ) : null}
          </header>
          <section aria-label={t.detail.whatIBuilt}>
            <h2 className={styles.section_title}>{t.detail.whatIBuilt}</h2>
            <ol className={styles.highlights}>
              {highlights.map((highlight, index) => (
                <li key={highlight} className={styles.highlight}>
                  <span className={styles.highlight_index}>
                    {`[${String(index + 1).padStart(2, "0")}]`}
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{t.detail.overview}</h2>
          <div className={styles.code_text}>
            <p className={styles.paragraph}>{summary}</p>
            {description.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.section_title}>{t.detail.stackHeading}</h2>
          <div className={styles.tags}>
            {work.stack.map((item) => (
              <span key={item}>{`[${item.toLowerCase()}]`}</span>
            ))}
          </div>
        </section>

        <div className={styles.next_bar}>
          <Link
            href={localePath(lang, `/work/${nextWork.id}`)}
            onClick={() =>
              trackEvent("project_click", { project_slug: nextWork.id })
            }
          >
            {t.detail.next}: {nextTitle.toLowerCase()} {"->"}
          </Link>
          <span>
            {indexLabel} / {String(works.length).padStart(2, "0")}
          </span>
        </div>
      </main>
    </motion.div>
  );
}
