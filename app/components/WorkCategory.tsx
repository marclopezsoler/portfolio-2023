import styles from "@/public/styles/Work.module.scss";
import Link from "next/link";
import { WorkCategoryProps } from "@/app/types";

function WorkCategory({ works }: WorkCategoryProps) {
  return (
    <div className={styles.work_list}>
      {works.map((work, index) => (
        <Link
          key={work.id}
          href={`/work/${work.id}`}
          className={styles.work_card}
        >
          <div className={styles.card_top}>
            <span className={styles.card_index}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className={styles.card_context}>{work.context}</span>
            {work.period ? (
              <span className={styles.card_period}>{work.period}</span>
            ) : null}
            <span className={styles.card_arrow} aria-hidden="true">
              {"->"}
            </span>
          </div>
          <h2 className={styles.card_title}>{work.title}</h2>
          <p className={styles.card_subtitle}>{work.subtitle}</p>
          <p className={styles.card_summary}>{work.summary}</p>
          <div className={styles.card_tags}>
            {work.tags.map((tag) => (
              <span key={tag} className={styles.card_tag}>
                {tag}
              </span>
            ))}
          </div>
        </Link>
      ))}
    </div>
  );
}

export default WorkCategory;
