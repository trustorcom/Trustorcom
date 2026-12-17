import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { images } from "~/public/images";
import type { Dictionary } from "~/i18n/get-dictionary";
import { withLocale, type Locale } from "~/i18n/config";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export default function Footer({ locale, dict }: FooterProps) {
  const navItems = [
    { href: withLocale(locale, "/"), label: dict.nav.home },
    { href: withLocale(locale, "/games"), label: dict.nav.games },
    { href: withLocale(locale, "/about"), label: dict.nav.about },
    { href: withLocale(locale, "/products"), label: dict.nav.products },
    { href: withLocale(locale, "/careers"), label: dict.nav.careers },
    { href: withLocale(locale, "/life"), label: dict.nav.life },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-violet-200/50 bg-white/60 text-slate-900 backdrop-blur-sm transition-colors dark:border-white/[0.08] dark:bg-[#0f1324]/70 dark:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-400/80 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-violet-400/[0.10] blur-3xl dark:bg-violet-500/[0.10]" />

      <div className="px-6 pt-10 sm:px-8 lg:px-12 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 rounded-[1.75rem] border border-violet-200/60 bg-gradient-to-r from-white/90 via-violet-50/70 to-cyan-50/60 px-6 py-7 shadow-[0_18px_50px_rgba(99,102,241,0.08)] dark:border-white/[0.08] dark:from-white/[0.05] dark:via-violet-500/[0.06] dark:to-cyan-500/[0.04] dark:shadow-none sm:px-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-200">{dict.footer.eyebrow}</p>
              <h2 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{dict.footer.title}</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">{dict.footer.description}</p>
            </div>
            <Link href={withLocale(locale, "/careers")} className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(79,70,229,0.24)] transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(79,70,229,0.30)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:from-violet-300 dark:to-cyan-300 dark:text-slate-950 dark:focus-visible:ring-violet-300">
              {dict.footer.cta}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="px-6 py-12 sm:px-8 lg:px-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-[1.55fr_0.7fr_0.95fr_0.95fr]">
          <div>
            <Link href={withLocale(locale, "/")} aria-label={dict.nav.homeAria} className="inline-flex items-center gap-3">
              <Image className="h-10 w-10" src={images.logo} alt="" />
              <div>
                <span className="block text-lg font-semibold tracking-tight">Trustorcom</span>
                <span className="mt-0.5 block text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">{dict.footer.studio}</span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">{dict.footer.about}</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">{dict.footer.belief}</p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-200">{dict.footer.explore}</h2>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col items-start gap-3.5 text-sm text-slate-600 dark:text-slate-400">
              {navItems.map((item) => (
                <Link key={item.href} className="transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:hover:text-violet-200 dark:focus-visible:ring-violet-300" href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-200">{dict.footer.studioTitle}</h2>
            <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
              <p className="font-medium text-slate-800 dark:text-slate-200">{dict.footer.location}</p>
              <p>{dict.footer.studioNote}</p>
              <Link href={withLocale(locale, "/about")} className="group inline-flex items-center gap-1.5 font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-violet-200 dark:focus-visible:ring-violet-300">
                {dict.footer.learnAbout}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-200">{dict.footer.workWithUs}</h2>
            <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-slate-400">{dict.footer.workWithUsText}</p>
            <div className="mt-4 flex flex-col items-start gap-3.5 text-sm">
              <Link href={withLocale(locale, "/careers")} className="font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-violet-200">{dict.footer.openRoles}</Link>
              <Link href={withLocale(locale, "/howwehire")} className="font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-violet-200">{dict.footer.howWeHire}</Link>
              <Link href={withLocale(locale, "/life")} className="font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-violet-200">{dict.footer.life}</Link>
              <a href="mailto:careers@trustorcom.com" className="font-medium text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-200 dark:hover:text-violet-200">careers@trustorcom.com</a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-white/[0.06]">
        <div className="px-6 py-5 sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-slate-500 dark:text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Trustorcom. {dict.footer.rights}</p>
            <p>{dict.footer.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
