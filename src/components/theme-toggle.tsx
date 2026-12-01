"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "./icons";

/**
 * Runs in <head> before first paint so the page never flashes the wrong theme.
 * Uses the saved choice, falling back to the operating system preference.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

function preferredTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {}
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  // React's dev-mode remount resets <html> attributes; re-apply before paint.
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = preferredTheme();
  }, []);

  function toggle() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-paper-raised hover:text-ink"
    >
      <Moon className="size-[1.1rem] dark:hidden" />
      <Sun className="hidden size-[1.15rem] dark:block" />
    </button>
  );
}
