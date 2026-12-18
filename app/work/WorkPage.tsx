"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import works from "../_data/data";
import { localePath, projectText } from "../_data/i18n";
import { trackEvent } from "../components/analytics";
import { usePreferences } from "../components/LanguageThemeProvider";

import styles from "@/public/styles/Minimal.module.scss";

const filters = ["all", "product", "ai", "chatbots", "mobile"];

const shortNames: Record<string, string> = {
  nexen: "nexen",
  "citizen-ai-assistant": "citizen-ai",
  "ai-chat-voice-agents": "voice-agents",
  neuragest: "neuragest",
  notiflow: "notiflow",
  "rag-embeddings-research": "rag-research",
  "stroke-assessment-toolkit": "stroke-toolkit",
  "funerary-services-platform": "funerary-platform",
};

const WorkPage = () => {
  const { lang, t } = usePreferences();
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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <main className={styles.page}>
        <div className={styles.work_grid}>
          <header>
            <p className={styles.kicker}>
              {`// ${String(works.length).padStart(2, "0")} ${t.work.projects}`}
            </p>
            <h1 className={styles.title}>{t.work.title}</h1>
            <div
              className={styles.filters}
              role="group"
              aria-label={t.work.filterLabel}
            >
              {filters.map((filter, index) => (
                <span key={filter}>
                  {index > 0 ? <span aria-hidden="true">/ </span> : null}
                  <button
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={
                      activeFilter === filter ? styles.filter_active : ""
                    }
                    aria-pressed={activeFilter === filter}
                  >
                    {"--"}{t.work.filters[filter] ?? filter}
                  </button>
                </span>
              ))}
            </div>
            <p className={styles.count}>
              {`// ${visibleWorks.length}/${works.length} ${t.work.projects}`}
            </p>
            <p className={styles.sr_only}>
              Selected projects by Marc López:{" "}
              {works.map((work) => `${work.title}, ${work.subtitle}`).join(". ")}
              .
            </p>
          </header>
          <ul className={styles.index_list}>
            {visibleWorks.map((work) => (
              <li key={work.id}>
                <Link
                  href={localePath(lang, `/work/${work.id}`)}
                  onClick={() =>
                    trackEvent("project_click", { project_slug: work.id })
                  }
                  className={styles.index_row}
                  title={`${projectText[work.id]?.[lang]?.title ?? work.title}: ${
                    projectText[work.id]?.[lang]?.subtitle ?? work.subtitle
                  }`}
                >
                  <span className={styles.index_num}>
                    {`[${String(works.indexOf(work) + 1).padStart(2, "0")}]`}
                  </span>
                  <span className={styles.index_name}>
                    {`./${shortNames[work.id] ?? work.title.toLowerCase()}`}
                  </span>
                  <span className={styles.index_meta} aria-hidden="true">
                    {`${work.tags.find((tag) => filters.includes(tag)) ?? work.tags[0]} · ${work.stack.slice(0, 2).join("/").toLowerCase()}`}
                  </span>
                  <span className={styles.index_arrow} aria-hidden="true">
                    {"->"}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </motion.div>
  );
};

export default WorkPage;
