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
      <div className="mx-auto max-w-7xl rounded-2xl border border-slate-200/90 bg-white/90 px-4 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-colors dark:border-white/[0.09] dark:bg-slate-950/80 dark:shadow-[0_16px_44px_rgba(0,0,0,0.24)] sm:px-5">
        <div className="relative flex h-14 items-center justify-between sm:h-16">
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center"
          >
            <Link href={publicRouters.home} aria-label="Trustorcom home" className="flex items-center gap-2.5">
              <Image className="h-9 w-9" src={images.logo} alt="" />
              <p className="text-lg font-semibold tracking-tight text-slate-950 dark:text-white sm:text-xl">Trustorcom</p>
            </Link>
          </motion.section>

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 md:flex lg:gap-1"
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
                >
                  <Link
                    href={navbar.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block whitespace-nowrap rounded-full px-2.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:focus-visible:ring-cyan-200 lg:px-3 lg:text-sm ${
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

          <div className="hidden items-center md:flex">
            <motion.div whileHover={prefersReducedMotion ? undefined : { y: -2 }} whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100 dark:focus-visible:ring-cyan-200 dark:focus-visible:ring-offset-slate-950"
              >
                <span>Meet the studio</span>
                <motion.span
                  animate={prefersReducedMotion ? undefined : { x: [0, 3, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
                >
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </motion.span>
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
              className="overflow-hidden border-t border-slate-200 transition-colors dark:border-white/10 md:hidden"
            >
              <div className="space-y-3 pb-4 pt-3">
                <nav aria-label="Mobile navigation" className="space-y-1">
                  {navbars.map(function (navbar, index) {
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
                          className="block rounded-xl px-4 py-3 font-medium text-slate-600 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white dark:focus-visible:ring-cyan-200"
                        >
                          {navbar.title}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>

                <div className="border-t border-slate-200 pt-3 dark:border-white/10">
                  <Link
                    href="/about"
                    onClick={closeMenu}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-300 to-amber-200 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-100"
                  >
                    <span>Meet the studio</span>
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
