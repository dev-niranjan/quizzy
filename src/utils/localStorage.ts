import type { Highscore, Theme } from "../types";

const HIGHSCORE_KEY = "quizzy-highscore";
const THEME_KEY = "quizzy-theme";

export function getHighscore(): Highscore | null {
  try {
    const raw = localStorage.getItem(HIGHSCORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Highscore;
    if (typeof parsed.score !== "number" || typeof parsed.date !== "string") {
      return null;
    }
    if (parsed.score < 0 || parsed.score > 10) return null;
    return parsed;
  } catch (_e) {
    return null;
  }
}

export function setHighscore(highscore: Highscore): void {
  try {
    localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(highscore));
  } catch (_e) {
    // fail silently
  }
}

export function clearHighscore(): void {
  try {
    localStorage.removeItem(HIGHSCORE_KEY);
  } catch (_e) {
    // fail silently
  }
}

export function getTheme(): Theme | null {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    if (!raw) return null;
    return raw === "dark" ? "dark" : raw === "light" ? "light" : null;
  } catch (_e) {
    return null;
  }
}

export function setTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (_e) {
    // fail silently
  }
}
