"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { Lang, ui, UiStrings } from "../_data/i18n";

export type Theme = "dark" | "light";

interface Preferences {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: UiStrings;
}

const PreferencesContext = createContext<Preferences>({
  lang: "en",
  setLang: () => {},
  theme: "dark",
  toggleTheme: () => {},
  t: ui.en,
});

export function usePreferences() {
  return useContext(PreferencesContext);
}

function isLang(value: string | null): value is Lang {
  return value === "en" || value === "es" || value === "ca";
}

export default function LanguageThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  /* Server render and first client render are English + dark, which is
     what crawlers index. Saved preferences apply right after mount; the
     inline script in layout sets data-theme before paint to avoid a
     flash of the wrong theme. */
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("ml-lang");
      if (isLang(savedLang)) {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
      const savedTheme = window.localStorage.getItem("ml-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
      }
    } catch {
      /* storage unavailable, keep defaults */
    }
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("ml-lang", next);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => {
      const next: Theme = current === "dark" ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", next === "light" ? "#fff" : "#000");
      try {
        window.localStorage.setItem("ml-theme", next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo<Preferences>(
    () => ({ lang, setLang, theme, toggleTheme, t: ui[lang] }),
    [lang, setLang, theme, toggleTheme]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}
