import Link from "next/link";
import styles from "@/public/styles/components/NextWork.module.scss";
import { NextWorkProps } from "@/app/types";

export default function NextWork({ nextWork }: NextWorkProps) {
  return (
    <nav className={styles.main} aria-label="Next project">
      <Link href={`/work/${nextWork.id}`} className={styles.card}>
        <span className={styles.kicker}>next project</span>
        <span className={styles.title}>{nextWork.title}</span>
        <span className={styles.subtitle}>{nextWork.subtitle}</span>
        <span className={styles.arrow} aria-hidden="true">
          {"->"}
        </span>
      </Link>
      <Link href="/work" className={styles.all_link}>
        back to all projects
      </Link>
    </nav>
  );
}
