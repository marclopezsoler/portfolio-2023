"use client";

import Link from "next/link";

import { localePath } from "../_data/i18n";
import { trackEvent } from "./analytics";
import { usePreferences } from "./LanguageThemeProvider";

import styles from "@/public/styles/components/Footer.module.scss";

export default function Footer() {
  const { lang, t } = usePreferences();
  const outbound = (destination: string) => () =>
    trackEvent("outbound_click", { destination });
  return (
    <footer className={styles.footer}>
      <nav className={styles.footer_row} aria-label={t.footerNav}>
        <Link href={localePath(lang, "/")} className={styles.footer_link}>{t.nav.home}</Link>
        <Link href={localePath(lang, "/work")} className={styles.footer_link}>{t.nav.work}</Link>
        <Link href={localePath(lang, "/about")} className={styles.footer_link}>{t.nav.about}</Link>
        <Link href={localePath(lang, "/contact")} className={styles.footer_link}>{t.nav.contact}</Link>
        <a href="https://www.linkedin.com/in/marclopezsoler/" target="_blank" rel="noreferrer" className={styles.footer_link} onClick={outbound("linkedin")}>linkedin</a>
        <a href="https://github.com/marclopezsoler" target="_blank" rel="noreferrer" className={styles.footer_link} onClick={outbound("github")}>github</a>
        <a href="https://www.instagram.com/lopezsmarc/" target="_blank" rel="noreferrer" className={styles.footer_link} onClick={outbound("instagram")}>instagram</a>
        <a href="https://twitter.com/marclopezsoler" target="_blank" rel="noreferrer" className={styles.footer_link} onClick={outbound("twitter")}>twitter</a>
        <a href="/assets/CV_MarcLopez.pdf" target="_blank" className={styles.footer_link} onClick={() => trackEvent("cv_download")}>cv</a>
      </nav>
      <div className={styles.footer_row}>
        <span className={styles.footer_copy}>
          © {new Date().getFullYear()} marc lópez · 41.3874, 2.1686
        </span>
      </div>
    </footer>
  );
}
