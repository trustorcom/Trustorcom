"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Globe, Menu, X } from "lucide-react";
import { images } from "~/public/images";
import ThemeToggle, { initializeTheme } from "~/components/theme-toggle";
import type { Dictionary } from "~/i18n/get-dictionary";
import { localeNames, localeShortLabels, locales, withLocale, type Locale } from "~/i18n/config";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

const navItems = (locale: Locale, dict: Dictionary) => [
  { href: withLocale(locale, "/"), label: dict.nav.home },
  { href: withLocale(locale, "/games"), label: dict.nav.games },
  { href: withLocale(locale, "/about"), label: dict.nav.about },
  { href: withLocale(locale, "/products"), label: dict.nav.products },
  { href: withLocale(locale, "/careers"), label: dict.nav.careers },
  { href: withLocale(locale, "/life"), label: dict.nav.life },
];

function swapLocale(pathname: string, nextLocale: Locale) {
  const segments = pathname.split("/");
  if (segments.length > 1 && locales.includes(segments[1] as Locale)) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }
  return withLocale(nextLocale, pathname || "/");
}

export default function Header({ locale, dict }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const items = navItems(locale, dict);
  const enterTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => { initializeTheme(); }, []);

  useEffect(() => {
    if (!isMenuOpen && !langOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsMenuOpen(false); setLangOpen(false); }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen, langOpen]);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 16);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => { setIsMenuOpen(false); setLangOpen(false); }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (media.matches) setIsMenuOpen(false); };
    closeOnDesktop();
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [isMenuOpen]);

  const isActiveHref = (href: string) => {
    const normalized = href.split("#")[0];
    if (normalized === withLocale(locale, "/")) return pathname === normalized;
    return pathname === normalized || pathname.startsWith(`${normalized}/`);
  };

  const onSelectLocale = (l: Locale) => {
    document.cookie = `NEXT_LOCALE=${l};path=/;max-age=31536000;samesite=lax`;
    setLangOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={enterTransition} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div className={`mx-auto max-w-7xl rounded-[1.5rem] border px-3 transition-all duration-300 sm:px-4 ${isScrolled ? "border-violet-200/70 bg-white/90 shadow-[0_16px_50px_rgba(76,29,149,0.10)] backdrop-blur-xl dark:border-white/10 dark:bg-[#12162b]/90 dark:shadow-[0_18px_55px_rgba(0,0,0,0.38)]" : "border-white/70 bg-white/72 shadow-[0_10px_35px_rgba(79,70,229,0.08)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-[#12162b]/68 dark:shadow-[0_12px_38px_rgba(0,0,0,0.22)]"}`}>
        <div className={`relative flex items-center justify-between transition-[height] duration-300 ${isScrolled ? "h-14" : "h-[3.95rem] sm:h-[4.35rem]"}`}>
          <motion.section initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }} className="flex items-center">
            <Link href={withLocale(locale, "/")} aria-label={dict.nav.homeAria} className="flex items-center gap-2.5">
              <motion.span whileHover={prefersReducedMotion ? undefined : { rotate: -5, scale: 1.04 }} className="grid h-10 w-10 place-items-center rounded-2xl border border-violet-200/70 bg-gradient-to-br from-white via-violet-50 to-cyan-50 shadow-sm dark:border-white/10 dark:from-white/10 dark:via-violet-300/10 dark:to-cyan-300/10">
                <Image className="h-7 w-7" src={images.logo} alt="" />
              </motion.span>
              <span className="text-[1.05rem] font-bold tracking-[-0.03em] text-slate-900 dark:text-white sm:text-lg">Trustorcom</span>
            </Link>
          </motion.section>

          <nav aria-label={dict.nav.primaryNav} className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-violet-200/60 bg-white/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur md:flex dark:border-white/[0.08] dark:bg-white/[0.04]">
            {items.map((item, index) => {
              const isActive = isActiveHref(item.href);
              return (
                <motion.div key={item.href} initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...enterTransition, delay: prefersReducedMotion ? 0 : 0.2 + index * 0.05 }} className="relative">
                  <Link href={item.href} aria-current={isActive ? "page" : undefined} className={`relative z-10 block whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-cyan-200 lg:px-3 lg:text-sm ${isActive ? "text-slate-950 dark:text-white" : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"}`}>
                    {isActive && <motion.span layoutId="header-active-nav" className="absolute inset-0 -z-10 rounded-full border border-violet-200/80 bg-gradient-to-r from-white to-violet-50 shadow-[0_4px_14px_rgba(99,102,241,0.12)] dark:border-white/10 dark:bg-white/10 dark:bg-none" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    {item.label}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <div className="relative">
              <button type="button" onClick={() => setLangOpen((v) => !v)} aria-haspopup="listbox" aria-expanded={langOpen} aria-label="Select language" className="inline-flex h-10 items-center gap-2 rounded-full border border-violet-200/70 bg-white/80 px-3 text-xs font-semibold text-slate-700 transition-all hover:border-violet-300 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-violet-300">
                <Globe aria-hidden="true" className="h-4 w-4" />
                <span>{localeShortLabels[locale]}</span>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.ul initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute right-0 top-[calc(100%+0.5rem)] z-20 min-w-40 rounded-2xl border border-violet-200/70 bg-white/95 p-1.5 shadow-xl shadow-violet-900/5 backdrop-blur dark:border-white/10 dark:bg-[#14182d]" role="listbox">
                    {locales.map((l) => (
                      <li key={l}>
                        <Link href={swapLocale(pathname, l)} onClick={() => onSelectLocale(l)} className={`flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors ${l === locale ? "bg-violet-50 font-semibold text-violet-900 dark:bg-white/10 dark:text-white" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/[0.06]"}`}>
                          <span>{localeNames[l]}</span>
                          <span className="text-xs text-slate-400">{localeShortLabels[l]}</span>
                        </Link>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
            <ThemeToggle className="h-10 w-10" />
            <motion.div whileHover={prefersReducedMotion ? undefined : { y: -2 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>
              <Link href={withLocale(locale, "/games")} className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(79,70,229,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(79,70,229,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:from-violet-300 dark:to-cyan-300 dark:text-slate-950 dark:shadow-[0_10px_28px_rgba(34,211,238,0.16)] dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950">
                <span>{dict.nav.exploreGames}</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5"><ArrowRight aria-hidden="true" className="h-4 w-4" /></span>
              </Link>
            </motion.div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle className="h-10 w-10" />
            <button onClick={() => setIsMenuOpen((open) => !open)} type="button" aria-label={isMenuOpen ? dict.nav.menuClose : dict.nav.menuOpen} aria-expanded={isMenuOpen} aria-controls="primary-navigation" className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-200/70 bg-white/80 text-slate-700 transition-colors hover:bg-violet-50 hover:border-violet-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-violet-300">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div initial={prefersReducedMotion ? false : { opacity: 0, height: 0, y: -8 }} animate={{ opacity: 1, height: "auto", y: 0 }} exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0, y: -8 }} transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }} id="primary-navigation" className="overflow-hidden border-t border-violet-200/60 bg-white/95 transition-colors dark:border-white/[0.08] dark:bg-[#12162b]/96 md:hidden">
              <div className="space-y-2.5 pb-3 pt-2">
                <nav aria-label={dict.nav.mobileNav} className="grid grid-cols-2 gap-1">
                  {items.map((item, index) => {
                    const isActive = isActiveHref(item.href);
                    return (
                      <motion.div key={item.href} initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: prefersReducedMotion ? 0 : index * 0.035 }}>
                        <Link href={item.href} onClick={() => setIsMenuOpen(false)} className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-violet-300 ${isActive ? "bg-violet-50 text-violet-950 dark:bg-white/10 dark:text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"}`}>
                          {item.label}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
                <div className="flex flex-wrap gap-2 px-1">
                  {locales.map((l) => (
                    <Link key={l} href={swapLocale(pathname, l)} onClick={() => onSelectLocale(l)} className={`rounded-full px-3 py-2 text-xs font-semibold ${l === locale ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "border border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300"}`}>
                      {localeShortLabels[l]}
                    </Link>
                  ))}
                </div>
                <div className="border-t border-slate-200/70 pt-2.5 dark:border-white/[0.08]">
                  <Link href={withLocale(locale, "/games")} onClick={() => setIsMenuOpen(false)} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:from-violet-300 dark:to-cyan-300 dark:text-slate-950">
                    <span>{dict.nav.exploreGames}</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}