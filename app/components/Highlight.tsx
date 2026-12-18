import styles from "@/public/styles/components/Highlight.module.scss";
import Link from "next/link";
import { HighlightProps } from "@/app/types";

export default function Highlight({ work, index }: HighlightProps) {
  return (
    <Link href={`/work/${work.id}`} className={styles.highlight_box}>
      <div className={styles.top_row}>
        <span className={styles.index}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={styles.context}>{work.context}</span>
        <span className={styles.arrow} aria-hidden="true">
          {"->"}
        </span>
      </div>
      <h3 className={styles.title}>{work.title}</h3>
      <p className={styles.subtitle}>{work.subtitle}</p>
      <p className={styles.summary}>{work.summary}</p>
      <div className={styles.tags}>
        {work.tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
