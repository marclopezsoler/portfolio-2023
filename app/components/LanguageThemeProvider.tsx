"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";

import {
  Lang,
  langFromPathname,
  localePath,
  stripLocale,
  ui,
  UiStrings,
} from "../_data/i18n";
import { trackEvent } from "./analytics";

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

export default function LanguageThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  /* The route is the source of truth for language: / is English,
     /es Spanish, /ca Catalan. Deriving lang from the pathname makes
     server rendering emit the localized copy directly, with no
     English flash and correct content for crawlers. */
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const lang = langFromPathname(pathname);
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("ml-lang", lang);
      const savedTheme = window.localStorage.getItem("ml-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
      }
    } catch {
      /* storage unavailable, keep defaults */
    }
  }, [lang]);

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      trackEvent("language_switch", { language: next });
      try {
        window.localStorage.setItem("ml-lang", next);
      } catch {
        /* ignore */
      }
      router.push(localePath(next, stripLocale(pathname)));
    },
    [lang, pathname, router]
  );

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
      trackEvent("theme_switch", { theme: next });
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
