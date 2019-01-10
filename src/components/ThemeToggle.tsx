"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("theme") as Theme | null;
    if (stored) {
      setTheme(stored);
      applyTheme(stored);
    } else {
      applyTheme("system");
    }
  }, []);

  function applyTheme(t: Theme) {
    const root = document.documentElement;
    const isDark =
      t === "dark" ||
      (t === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

    root.classList.toggle("dark", isDark);
  }

  function cycleTheme() {
    const order: Theme[] = ["light", "dark", "system"];
    const nextIndex = (order.indexOf(theme) + 1) % order.length;
    const next = order[nextIndex];

    setTheme(next);
    localStorage.setItem("theme", next);
    applyTheme(next);
  }

  // Avoid hydration mismatch by not rendering icon until mounted
  if (!mounted) {
    return (
      <button
        className="w-9 h-9 rounded-lg border flex items-center justify-center text-sm"
        aria-label="Toggle theme"
      >
        <span className="w-4 h-4" />
      </button>
    );
  }

  const icon = theme === "light" ? "sun" : theme === "dark" ? "moon" : "auto";
  const symbols: Record<string, string> = {
    sun: "\u2600",   // sun symbol
    moon: "\u263E",  // moon symbol
    auto: "\u25D0",  // circle with left half black
  };

  return (
    <button
      onClick={cycleTheme}
      className="w-9 h-9 rounded-lg border flex items-center justify-center text-sm hover:bg-[var(--muted)] transition-colors"
      aria-label={`Current theme: ${theme}. Click to cycle.`}
      title={`Theme: ${theme}`}
    >
      {symbols[icon]}
    </button>
  );
}
