"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { images } from "~/public/images";
import { navbars } from "~/constants/navbars";

const themeChangeEvent = "trustor-theme-change";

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

export default function Footer() {
  const isDarkTheme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
      };

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("trustor-theme");
    const shouldUseDarkTheme = savedTheme !== "light";
    document.documentElement.classList.toggle("dark", shouldUseDarkTheme);
    document.dispatchEvent(new Event(themeChangeEvent));
  }, []);

  const toggleTheme = () => {
    const nextIsDarkTheme = !isDarkTheme;
    document.documentElement.classList.toggle("dark", nextIsDarkTheme);
    window.localStorage.setItem("trustor-theme", nextIsDarkTheme ? "dark" : "light");
    document.dispatchEvent(new Event(themeChangeEvent));
  };

  const ThemeIcon = isDarkTheme ? Sun : Moon;

  return (
    <motion.footer
      {...reveal}
      className="border-t border-slate-200 bg-white/75 text-slate-900 transition-colors dark:border-white/[0.08] dark:bg-slate-950/75 dark:text-white"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:px-8 md:grid-cols-[1.7fr_0.8fr_1fr] lg:px-12 lg:py-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <Link href="/" aria-label="Trustorcom home" className="inline-flex items-center gap-3">
            <Image className="h-10 w-10" src={images.logo} alt="" />
            <div>
              <span className="block text-lg font-semibold tracking-tight">Trustorcom</span>
              <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
                Game studio
              </span>
            </div>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
            Imaginative, accessible games made for curiosity, connection, and lasting moments of play.
          </p>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.12 }}
        >
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-200">Explore</h2>
          <nav aria-label="Footer navigation" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-600 dark:text-slate-400">
            {navbars.map((item) => (
              <Link
                key={item.id}
                className="transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:text-white dark:focus-visible:ring-cyan-200"
                href={item.href}
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.19 }}
        >
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-200">Studio</h2>
          <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
            <p>Bãi Cháy, Hạ Long, Việt Nam</p>
            <Link
              href="/careers"
              className="group inline-flex items-center gap-1.5 font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-cyan-200 dark:focus-visible:ring-cyan-200"
            >
              Join our team
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      </div>
      <div className="border-t border-slate-200 dark:border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-5 text-xs text-slate-500 dark:text-slate-500 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <p>© {new Date().getFullYear()} Trustorcom. All rights reserved.</p>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex items-center justify-between gap-4 md:justify-end"
          >
            <p>Play. Imagine. Belong.</p>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDarkTheme ? "light" : "dark"} mode`}
              aria-pressed={isDarkTheme}
              title={`Switch to ${isDarkTheme ? "light" : "dark"} mode`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-cyan-200"
            >
              <ThemeIcon aria-hidden="true" className="h-4 w-4" />
            </button>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
