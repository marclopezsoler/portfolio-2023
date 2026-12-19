"use client";


import { useEffect } from "react";


import { usePreferences } from "./LanguageThemeProvider";


import styles from "@/public/styles/components/Toast.module.scss";


export type ToastState = {

  kind: "ok" | "error" | "info";

  message: string;

} | null;


interface ToastProps {

  toast: ToastState;

  onClose: () => void;

}


export default function Toast({ toast, onClose }: ToastProps) {

  const { t } = usePreferences();

  useEffect(() => {

    if (!toast) return;

    const timer = setTimeout(onClose, 5000);

    return () => clearTimeout(timer);

  }, [toast, onClose]);

  if (!toast) return null;

  const prefix = toast.kind === "error" ? "[x]" : toast.kind === "info" ? "[i]" : "[ok]";

  return (

    <div

      className={`${styles.toast} ${toast.kind === "error" ? styles.error : styles.ok}`}

      role="status"

      aria-live="polite"

    >

      <span className={styles.prefix}>{prefix}</span>

      <span className={styles.message}>{toast.message}</span>

      <span className={styles.cursor} aria-hidden="true" />

      <button type="button" className={styles.close} onClick={onClose} aria-label={t.contact.dismiss}>

        x

      </button>

    </div>

  );

}
