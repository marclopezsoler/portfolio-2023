/* Theme configuration.
 *
 * METAL_THEME_ENABLED is the single switch for the experimental
 * real-metal (WebGL shader) theme. To turn it off while keeping all
 * the code, set it to false and redeploy: the toggle then cycles
 * dark/light only, a stored ml-theme=metal falls back to dark, and
 * the shader component is never mounted. Preview without enabling:
 * add ?theme=metal to any URL (session only, never persisted). */
export const METAL_THEME_ENABLED = false;

export type Theme = "dark" | "light" | "metal";

export function isTheme(value: string | null): value is Theme {
  return value === "dark" || value === "light" || value === "metal";
}

/* Stored/pre-paint value -> theme actually applied. Metal stored
   while the flag is off falls back to dark. */
export function normalizeTheme(value: string | null): Theme {
  if (value === "light") return "light";
  if (value === "metal" && METAL_THEME_ENABLED) return "metal";
  return "dark";
}

export function nextTheme(current: Theme): Theme {
  if (current === "dark") return "light";
  if (current === "light") return METAL_THEME_ENABLED ? "metal" : "dark";
  return "dark";
}

export function themeColor(theme: Theme): string {
  if (theme === "light") return "#fff";
  if (theme === "metal") return "#14171a";
  return "#000";
}
