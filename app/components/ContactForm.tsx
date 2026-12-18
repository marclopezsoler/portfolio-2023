import React, { useState } from "react";
import { useNotifications } from "notiflow";
import styles from "@/public/styles/components/ContactForm.module.scss";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { notify } = useNotifications();

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        const data = await res.json();
        notify({
          message: data.error ?? "Something went wrong. Please try again.",
          type: "error",
          duration: 5000,
          canClose: true,
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      notify({
        message: "Your message has been successfully sent!",
        type: "info",
      });
    } catch {
      notify({
        message: "Network error. Please check your connection and try again.",
        type: "error",
        duration: 5000,
        canClose: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={sendEmail} className={styles.main}>
      <div>
        <label htmlFor="contact-name">name</label>
        <input
          id="contact-name"
          type="text"
          name="user_name"
          value={name}
          className={styles.name}
          required
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-email">email</label>
        <input
          id="contact-email"
          type="email"
          name="user_email"
          value={email}
          className={styles.email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="contact-message">message</label>
        <textarea
          id="contact-message"
          name="message"
          value={message}
          className={styles.message}
          rows={4}
          required
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" className={styles.button} disabled={loading}>
        {loading ? "sending..." : "send ->"}
      </button>
    </form>
  );
}
