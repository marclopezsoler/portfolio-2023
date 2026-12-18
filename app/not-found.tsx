import type { Metadata } from "next";
import Link from "next/link";

import styles from "@/public/styles/Minimal.module.scss";

export const metadata: Metadata = {
  title: "404 | marc lópez",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>{"// 404"}</p>
        <h1 className={styles.title}>
          not found
          <span className={styles.block_cursor} aria-hidden="true" />
        </h1>
        <p className={styles.lede}>This page does not exist.</p>
        <nav className={styles.links_row} aria-label="Back to site">
          <Link href="/">{"home ->"}</Link>
          <Link href="/work">{"work ->"}</Link>
        </nav>
      </section>
      <span className={styles.edge_left} aria-hidden="true">
        41.3874, 2.1686
      </span>
      <span className={styles.edge_right} aria-hidden="true">
        ts / react / node
      </span>
    </main>
  );
}
