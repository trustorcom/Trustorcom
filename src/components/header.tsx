"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { navbars } from "~/constants/navbars";
import { images } from "~/public/images";
import { publicRouters } from "~/constants/routers";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const enterTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 16);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <motion.div
        layout
        className={`mx-auto max-w-7xl overflow-hidden rounded-[1.35rem] border px-3 transition-all duration-300 sm:px-4 ${
          isScrolled
            ? "border-slate-200/80 bg-white/95 shadow-[0_14px_45px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-slate-950/90 dark:shadow-[0_16px_50px_rgba(0,0,0,0.38)]"
            : "border-slate-200/70 bg-white/75 shadow-[0_10px_35px_rgba(15,23,42,0.06)] backdrop-blur-2xl dark:border-white/[0.08] dark:bg-slate-950/70 dark:shadow-[0_12px_38px_rgba(0,0,0,0.22)]"
        }`}
      >
        <div className={`relative flex items-center justify-between transition-[height] duration-300 ${isScrolled ? "h-14" : "h-[3.85rem] sm:h-[4.25rem]"}`}>
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center"
          >
            <Link href={publicRouters.home} aria-label="Trustorcom home" className="flex items-center gap-2.5">
              <motion.span
                whileHover={prefersReducedMotion ? undefined : { rotate: -5, scale: 1.04 }}
                className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200/80 bg-gradient-to-br from-white to-slate-100 shadow-sm dark:border-white/10 dark:from-white/10 dark:to-white/[0.04]"
              >
                <Image className="h-7 w-7" src={images.logo} alt="" />
              </motion.span>
              <span className="text-[1.05rem] font-bold tracking-[-0.025em] text-slate-950 dark:text-white sm:text-lg">
                Trustorcom
              </span>
            </Link>
          </motion.section>

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-slate-200/70 bg-slate-100/70 p-1 md:flex dark:border-white/[0.08] dark:bg-white/[0.04]"
          >
            {navbars.map((navbar, index) => {
              const route = navbar.href.split("#")[0];
              const isActive =
                navbar.href === "/#approach"
                  ? pathname === "/"
                  : route === "/"
                    ? pathname === "/"
                    : pathname.startsWith(route);

              return (
                <motion.div
                  key={navbar.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...enterTransition, delay: prefersReducedMotion ? 0 : 0.2 + index * 0.05 }}
                  className="relative"
                >
                  <Link
                    href={navbar.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative z-10 block whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-cyan-200 lg:px-3 lg:text-sm ${
                    isActive
                      ? "text-slate-950 dark:text-white"
                      : "text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-nav"
                        className="absolute inset-0 -z-10 rounded-full border border-slate-200/80 bg-white shadow-[0_3px_12px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {navbar.title}
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          <div className="hidden items-center md:flex">
            <motion.div whileHover={prefersReducedMotion ? undefined : { y: -2 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(15,23,42,0.16)] transition-all hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100 dark:focus-visible:ring-cyan-200 dark:focus-visible:ring-offset-slate-950"
              >
                <span>Meet the studio</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            </motion.div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="primary-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-cyan-200"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isMenuOpen && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }}
              id="primary-navigation"
              className="overflow-hidden border-t border-slate-200/70 bg-white/90 transition-colors dark:border-white/[0.08] dark:bg-slate-950/90 md:hidden"
            >
              <div className="space-y-2.5 pb-3 pt-2">
                <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1">
                  {navbars.map(function (navbar, index) {
                    const isActive =
                      navbar.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(navbar.href);
                    return (
                      <motion.div
                        key={navbar.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: prefersReducedMotion ? 0 : index * 0.035 }}
                      >
                        <Link
                          href={navbar.href}
                          onClick={closeMenu}
                          className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-cyan-200 ${
                            isActive
                              ? "bg-slate-100 text-slate-950 dark:bg-white/10 dark:text-white"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                          }`}
                        >
                          {navbar.title}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="border-t border-slate-200/70 pt-2.5 dark:border-white/[0.08]">
                  <Link
                    href="/about"
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
                  >
                    <span>Meet the studio</span>
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
