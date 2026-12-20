"use client";

import { useEffect, useState } from "react";

type Theme = "dark" | "light";

/* Shows the theme you'd switch TO, which is the usual convention:
   a sun while it's dark, a moon while it's light. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const current = (document.documentElement.dataset.theme as Theme) || "dark";
    setTheme(current);
    setReady(true);
  }, []);

  function flip() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode, or storage blocked — the toggle still works for this page */
    }
    setTheme(next);
  }

  const label = theme === "dark" ? "Switch to light" : "Switch to dark";

  return (
    <button
      className="toggle"
      type="button"
      onClick={flip}
      aria-label={label}
      title={label}
      /* hidden until mounted so it can't flash the wrong icon */
      style={{ visibility: ready ? "visible" : "hidden" }}
    >
      {theme === "dark" ? (
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.4" fill="currentColor" />
          <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="12" y1="1.6" x2="12" y2="4.2" />
            <line x1="12" y1="19.8" x2="12" y2="22.4" />
            <line x1="1.6" y1="12" x2="4.2" y2="12" />
            <line x1="19.8" y1="12" x2="22.4" y2="12" />
            <line x1="4.6" y1="4.6" x2="6.4" y2="6.4" />
            <line x1="17.6" y1="17.6" x2="19.4" y2="19.4" />
            <line x1="4.6" y1="19.4" x2="6.4" y2="17.6" />
            <line x1="17.6" y1="6.4" x2="19.4" y2="4.6" />
          </g>
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M20.5 14.6A8.6 8.6 0 1 1 9.4 3.5a7 7 0 0 0 11.1 11.1z"
            fill="currentColor"
          />
        </svg>
      )}
    </button>
  );
}
