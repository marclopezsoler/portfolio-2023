"use client";

import React, { useCallback, useState } from "react";

import { trackEvent } from "./analytics";
import { usePreferences } from "./LanguageThemeProvider";
import Toast, { ToastState } from "./Toast";

import styles from "@/public/styles/components/ContactForm.module.scss";

export default function ContactForm() {
  const { t } = usePreferences();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  const closeToast = useCallback(() => setToast(null), []);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setToast(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });

      if (!res.ok) {
        await res.json().catch(() => null);
        setToast({ kind: "error", message: t.contact.error });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      trackEvent("contact_submit");
      setToast({ kind: "ok", message: t.contact.sent });
    } catch {
      setToast({ kind: "error", message: t.contact.networkError });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={sendEmail} className={styles.main}>
        <div>
          <label htmlFor="contact-name">{t.contact.name}</label>
          <input
            id="contact-name"
            type="text"
            name="user_name"
            value={name}
            className={styles.name}
            required
            maxLength={200}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-email">{t.contact.email}</label>
          <input
            id="contact-email"
            type="email"
            name="user_email"
            value={email}
            className={styles.email}
            required
            maxLength={320}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="contact-message">{t.contact.message}</label>
          <textarea
            id="contact-message"
            name="message"
            value={message}
            className={styles.message}
            rows={4}
            required
            maxLength={5000}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor="contact-company">{t.contact.company}</label>
          <input
            id="contact-company"
            type="text"
            name="company"
            value={company}
            autoComplete="off"
            tabIndex={-1}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>
        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? t.contact.sending : t.contact.send}
        </button>
      </form>
      <Toast toast={toast} onClose={closeToast} />
    </>
  );
}
