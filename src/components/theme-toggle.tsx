"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const themeChangeEvent = "trustor-theme-change";
const themeStorageKey = "trustor-theme";

function subscribeTheme(callback: () => void) {
  document.addEventListener(themeChangeEvent, callback);
  return () => document.removeEventListener(themeChangeEvent, callback);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

export function initializeTheme() {
  const savedTheme = window.localStorage.getItem(themeStorageKey);
  document.documentElement.classList.toggle("dark", savedTheme !== "light");
  document.dispatchEvent(new Event(themeChangeEvent));
}

type ThemeToggleProps = {
  className?: string;
};

export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const isDarkTheme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  const toggleTheme = () => {
    const nextIsDarkTheme = !isDarkTheme;
    document.documentElement.classList.toggle("dark", nextIsDarkTheme);
    window.localStorage.setItem(themeStorageKey, nextIsDarkTheme ? "dark" : "light");
    document.dispatchEvent(new Event(themeChangeEvent));
  };

  const ThemeIcon = isDarkTheme ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDarkTheme ? "light" : "dark"} mode`}
      aria-pressed={isDarkTheme}
      title={`Switch to ${isDarkTheme ? "light" : "dark"} mode`}
      className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-cyan-200 ${className}`}
    >
      <ThemeIcon aria-hidden="true" className="h-4 w-4" />
    </button>
  );
}
