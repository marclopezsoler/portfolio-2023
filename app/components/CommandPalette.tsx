"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import works from "../_data/data";
import { languages, localePath, projectText } from "../_data/i18n";
import { trackEvent } from "./analytics";
import { usePreferences } from "./LanguageThemeProvider";

import styles from "@/public/styles/components/CommandPalette.module.scss";

export const OPEN_PALETTE_EVENT = "ml-open-palette";

interface Command {
  id: string;
  label: string;
  hint: string;
  group: string;
  run: () => void;
}

/* Subsequence fuzzy match, case and accent insensitive. */
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

function fuzzy(query: string, text: string) {
  const q = normalize(query.trim());
  if (!q) return true;
  const t = normalize(text);
  let i = 0;
  for (const char of t) {
    if (char === q[i]) i += 1;
    if (i === q.length) return true;
  }
  return false;
}

function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  return (
    el.tagName === "INPUT" ||
    el.tagName === "TEXTAREA" ||
    el.tagName === "SELECT" ||
    el.isContentEditable
  );
}

export default function CommandPalette() {
  const router = useRouter();
  const { lang, setLang, toggleTheme, t } = usePreferences();
  const [open, setOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [pendingG, setPendingG] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const pendingTimer = useRef<number | undefined>(undefined);

  const go = useCallback(
    (path: string) => router.push(localePath(lang, path)),
    [lang, router]
  );

  const cycleLanguage = useCallback(() => {
    const index = languages.findIndex((item) => item.code === lang);
    setLang(languages[(index + 1) % languages.length].code);
  }, [lang, setLang]);

  const commands = useMemo<Command[]>(() => {
    const pages: Command[] = [
      { id: "home", label: t.nav.home, hint: "g h", group: t.palette.pages, run: () => go("/") },
      { id: "work", label: t.nav.work, hint: "g w", group: t.palette.pages, run: () => go("/work") },
      { id: "about", label: t.nav.about, hint: "g a", group: t.palette.pages, run: () => go("/about") },
      { id: "contact", label: t.nav.contact, hint: "g c", group: t.palette.pages, run: () => go("/contact") },
    ];
    const projects: Command[] = works.map((work, index) => ({
      id: `project-${work.id}`,
      label: projectText[work.id]?.[lang]?.title ?? work.title,
      hint: String(index + 1),
      group: t.palette.projects,
      run: () => {
        trackEvent("project_click", { project_slug: work.id });
        go(`/work/${work.id}`);
      },
    }));
    const actions: Command[] = [
      { id: "theme", label: t.palette.toggleTheme, hint: "t", group: t.palette.actions, run: toggleTheme },
      { id: "language", label: t.palette.cycleLanguage, hint: "l", group: t.palette.actions, run: cycleLanguage },
      {
        id: "cv",
        label: t.palette.downloadCv,
        hint: "cv",
        group: t.palette.actions,
        run: () => {
          trackEvent("cv_download");
          window.open("/assets/CV_MarcLopez.pdf", "_blank", "noreferrer");
        },
      },
      {
        id: "copy-email",
        label: copied ? t.palette.copied : t.palette.copyEmail,
        hint: "@",
        group: t.palette.actions,
        run: () => {
          navigator.clipboard?.writeText("marcls.arbucies@gmail.com").catch(() => {});
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        },
      },
      {
        id: "linkedin",
        label: t.palette.openLinkedin,
        hint: "in",
        group: t.palette.actions,
        run: () => {
          trackEvent("outbound_click", { destination: "linkedin" });
          window.open("https://www.linkedin.com/in/marclopezsoler/", "_blank", "noreferrer");
        },
      },
      {
        id: "github",
        label: t.palette.openGithub,
        hint: "gh",
        group: t.palette.actions,
        run: () => {
          trackEvent("outbound_click", { destination: "github" });
          window.open("https://github.com/marclopezsoler", "_blank", "noreferrer");
        },
      },
      {
        id: "shortcuts",
        label: t.palette.shortcuts,
        hint: "?",
        group: t.palette.actions,
        run: () => setHelpOpen(true),
      },
    ];
    return [...pages, ...projects, ...actions];
  }, [copied, cycleLanguage, go, lang, t, toggleTheme]);

  const filtered = useMemo(
    () => commands.filter((cmd) => fuzzy(query, `${cmd.label} ${cmd.group} ${cmd.id}`)),
    [commands, query]
  );

  const openPalette = useCallback(() => {
    setHelpOpen(false);
    setOpen(true);
    setQuery("");
    setActive(0);
    trackEvent("command_palette_open");
  }, []);

  const select = useCallback(
    (cmd: Command) => {
      trackEvent("command_select", { destination: cmd.id });
      if (cmd.id !== "copy-email" && cmd.id !== "shortcuts") setOpen(false);
      if (cmd.id === "shortcuts") setOpen(false);
      cmd.run();
    },
    []
  );

  /* Header [cmd+k] button opens the palette via a window event. */
  useEffect(() => {
    const onOpen = () => openPalette();
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
  }, [openPalette]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  useEffect(() => {
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active]);

  /* Global keyboard shortcuts. */
  useEffect(() => {
    const clearPending = () => {
      setPendingG(false);
      window.clearTimeout(pendingTimer.current);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      /* Cmd/Ctrl+K toggles the palette from anywhere. */
      if ((event.metaKey || event.ctrlKey) && key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) setOpen(false);
        else openPalette();
        return;
      }

      if (key === "Escape") {
        if (open) setOpen(false);
        if (helpOpen) setHelpOpen(false);
        clearPending();
        return;
      }

      if (open || helpOpen) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isTyping(event.target)) return;

      if (key === "/") {
        event.preventDefault();
        openPalette();
        return;
      }
      if (key === "?") {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }

      if (pendingG) {
        clearPending();
        const targets: Record<string, string> = {
          h: "/",
          w: "/work",
          a: "/about",
          c: "/contact",
        };
        if (key === "g") {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        const target = targets[key.toLowerCase()];
        if (target) {
          event.preventDefault();
          go(target);
        }
        return;
      }

      if (key === "g") {
        setPendingG(true);
        pendingTimer.current = window.setTimeout(clearPending, 900);
        return;
      }
      if (key === "G") {
        event.preventDefault();
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
        return;
      }
      if (key === "t") {
        toggleTheme();
        return;
      }
      if (key === "l") {
        cycleLanguage();
        return;
      }
      if (key === "j" || key === "k") {
        event.preventDefault();
        window.scrollBy({
          top: (key === "j" ? 1 : -1) * window.innerHeight * 0.55,
          behavior: "smooth",
        });
        return;
      }
      if (/^[1-8]$/.test(key)) {
        const work = works[Number(key) - 1];
        if (work) {
          trackEvent("project_click", { project_slug: work.id });
          go(`/work/${work.id}`);
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [cycleLanguage, go, helpOpen, open, openPalette, pendingG, toggleTheme]);

  const onInputKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((current) => Math.min(current + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((current) => Math.max(current - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const cmd = filtered[active];
      if (cmd) select(cmd);
    } else if (event.key === "Tab") {
      /* Keep focus inside the palette. */
      event.preventDefault();
      inputRef.current?.focus();
    }
  };

  let lastGroup = "";

  return (
    <>
      {pendingG ? (
        <div className={styles.pending} aria-hidden="true">
          g<span className={styles.block_cursor} />
        </div>
      ) : null}

      {open ? (
        <div
          className={styles.overlay}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div
            className={styles.palette}
            role="dialog"
            aria-modal="true"
            aria-label={t.palette.label}
          >
            <div className={styles.input_row}>
              <span className={styles.prompt} aria-hidden="true">
                &gt;
              </span>
              <input
                ref={inputRef}
                className={styles.input}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder={t.palette.placeholder}
                aria-label={t.palette.label}
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={
                  filtered[active] ? `command-${filtered[active].id}` : undefined
                }
                autoComplete="off"
                spellCheck={false}
              />
              <span className={styles.block_cursor} aria-hidden="true" />
            </div>
            <div
              ref={listRef}
              id="command-list"
              className={styles.list}
              role="listbox"
              aria-label={t.palette.label}
            >
              {filtered.length === 0 ? (
                <div className={styles.empty}>{t.palette.noResults}</div>
              ) : (
                filtered.map((cmd, index) => {
                  const showGroup = cmd.group !== lastGroup;
                  lastGroup = cmd.group;
                  return (
                    <div key={cmd.id}>
                      {showGroup ? (
                        <div className={styles.group}>{`// ${cmd.group}`}</div>
                      ) : null}
                      <button
                        type="button"
                        id={`command-${cmd.id}`}
                        data-index={index}
                        role="option"
                        aria-selected={index === active}
                        className={`${styles.item} ${
                          index === active ? styles.item_active : ""
                        }`}
                        onPointerMove={() => setActive(index)}
                        onClick={() => select(cmd)}
                      >
                        <span>{cmd.label}</span>
                        <span className={styles.hint}>{cmd.hint}</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            <div className={styles.footer}>
              <span>↑↓ · enter · esc</span>
              <span>{t.palette.hint}</span>
            </div>
          </div>
        </div>
      ) : null}

      {helpOpen ? (
        <div
          className={styles.overlay}
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) setHelpOpen(false);
          }}
        >
          <div
            className={styles.palette}
            role="dialog"
            aria-modal="true"
            aria-label={t.palette.shortcuts}
          >
            <div className={styles.help_title}>{t.keys.title}</div>
            <div className={styles.help_rows}>
              {t.keys.rows.map(([keys, label]) => (
                <div key={keys} className={styles.help_row}>
                  <span className={styles.help_keys}>{keys}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className={styles.footer}>
              <span>{t.keys.close}</span>
              <button
                type="button"
                className={styles.close_button}
                onClick={() => setHelpOpen(false)}
                autoFocus
              >
                x
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
