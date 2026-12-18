import styles from "@/public/styles/components/Footer.module.scss";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <nav className={styles.footer_row} aria-label="Footer">
        <Link href="/" className={styles.footer_link}>home</Link>
        <Link href="/work" className={styles.footer_link}>work</Link>
        <Link href="/about" className={styles.footer_link}>about</Link>
        <Link href="/contact" className={styles.footer_link}>contact</Link>
        <a href="https://www.linkedin.com/in/marclopezsoler/" target="_blank" rel="noreferrer" className={styles.footer_link}>linkedin</a>
        <a href="https://github.com/marclopezsoler" target="_blank" rel="noreferrer" className={styles.footer_link}>github</a>
        <a href="https://www.instagram.com/lopezsmarc/" target="_blank" rel="noreferrer" className={styles.footer_link}>instagram</a>
        <a href="https://twitter.com/marclopezsoler" target="_blank" rel="noreferrer" className={styles.footer_link}>twitter</a>
        <a href="/assets/CV_MarcLopez.pdf" target="_blank" className={styles.footer_link}>cv</a>
      </nav>
      <div className={styles.footer_row}>
        <span className={styles.footer_copy}>
          © {new Date().getFullYear()} marc lópez · 41.3874, 2.1686
        </span>
      </div>
    </footer>
  );
}
