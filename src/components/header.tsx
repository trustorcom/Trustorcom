"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { navbars } from "~/constants/navbars";
import { images } from "~/public/images";
import { publicRouters } from "~/constants/routers";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4"
    >
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/[0.09] bg-slate-950/75 px-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6">
        <div className="flex h-14 items-center justify-between sm:h-16">
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center"
          >
            <Link href={publicRouters.home} aria-label="Trustorcom home" className="flex items-center gap-2.5">
              <Image className="h-9 w-9" src={images.logo} alt="" />
              <p className="text-lg font-semibold tracking-tight text-white sm:text-xl">Trustorcom</p>
            </Link>
          </motion.section>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
            {navbars.map((navbar) => (
              <Link
                href={navbar.href}
                key={navbar.id}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
              >
                {navbar.title}
              </Link>
            ))}
            <Link
              href="/about"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-300 to-amber-200 px-4 py-2 text-sm font-semibold text-slate-950 transition-all hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-100 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <span>Meet the studio</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </nav>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            id="primary-navigation"
            className="border-t border-white/10 pb-4 md:hidden"
          >
            <div className="space-y-3 pt-3">
              <nav aria-label="Mobile navigation" className="space-y-1">
                {navbars.map(function (navbar) {
                  return (
                    <Link
                      href={navbar.href}
                      key={navbar.id}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3 font-medium text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200"
                    >
                      {navbar.title}
                    </Link>
                  );
                })}
              </nav>

              <div className="border-t border-white/10 pt-3">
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
      </div>
    </motion.div>
  );
}
