"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div className="mx-auto max-w-7xl rounded-2xl border border-white/10 bg-slate-950/75 px-4 shadow-2xl shadow-black/20 backdrop-blur-xl sm:px-6">
        <div className="flex h-16 items-center justify-between">
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="flex items-center"
          >
            <Link href={publicRouters.home} className="flex items-center gap-3">
              <Image className="h-10 w-auto" src={images.logo} alt="Cardano2vn" />
              <p className="text-lg font-semibold tracking-tight text-white sm:text-xl">Trustor Studio</p>
            </Link>
          </motion.section>

          <section className="hidden items-center gap-1 md:flex">
            {navbars.map((navbar) => (
              <Link
                href={navbar.href}
                key={navbar.id}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white"
              >
                {navbar.title}
              </Link>
            ))}
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href="https://lms.cardano2vn.io"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-100"
            >
              <span>LMS App</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </section>

          <section className="md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </section>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 pb-4 md:hidden"
          >
            <div className="space-y-3 pt-3">
              <div className="space-y-1">
                {navbars.map(function (navbar) {
                  return (
                    <Link
                      href={navbar.href}
                      key={navbar.id}
                      onClick={closeMenu}
                      className="block rounded-xl px-4 py-3 font-medium text-slate-300 transition-colors duration-200 hover:bg-white/10 hover:text-white"
                    >
                      {navbar.title}
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-white/10 pt-3">
                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://lms.cardano2vn.io"
                  onClick={closeMenu}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-100"
                >
                  <span>LMS App</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
