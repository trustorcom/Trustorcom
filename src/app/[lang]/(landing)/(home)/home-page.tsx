"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gamepad2, Heart, MapPin, Phone, Sparkles, Users } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";
import { images } from "~/public/images";
import type { Dictionary } from "~/i18n/get-dictionary";
import { withLocale, type Locale } from "~/i18n/config";

const icons = [Gamepad2, Users, Heart];

export default function HomePage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] as const },
  };

  const featuredGames = games.map((game) => ({
    ...game,
    homeDescription:
      game.visual === "nebula"
        ? locale === "vi"
          ? "Đi theo dấu vết qua những thế giới kỳ lạ và đẹp đẽ, nơi sự tò mò dẫn lối và mỗi lựa chọn đẩy câu chuyện tiến lên."
          : locale === "ja"
            ? "不思議で美しい世界を巡る旅。好奇心が道を導き、選択のたびに物語が進みます。"
            : locale === "ko"
              ? "기묘하고 아름다운 세계를 따라가는 여정. 호기심이 길을 이끌고 모든 선택이 이야기를 앞으로 밀어줍니다."
              : "Follow a trail through strange and beautiful worlds, where curiosity leads the way and every choice nudges the story forward."
        : locale === "vi"
          ? "Xây dựng đội hình, thử nghiệm kết hợp kỹ năng và tìm chiến thuật của riêng bạn trong thế giới RPG chiến thuật."
          : locale === "ja"
            ? "チームを編成し、スキルの組み合わせを試しながら、戦術RPGの世界で自分だけの戦略を見つけましょう。"
            : locale === "ko"
              ? "팀을 구성하고 스킬 조합을 실험하며 전술 RPG 세계에서 나만의 전략을 찾아보세요."
              : "Build a team, experiment with skill combinations, and find your own strategy in a world shaped by tactical role-playing.",
  }));

  return (
    <MotionConfig reducedMotion="user">
      <main>
        <section id="home" className="relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:px-12 lg:pb-28">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <div className="studio-grid absolute inset-0 opacity-35" />
            <div className="absolute right-[-12rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-violet-500/10 blur-[110px] dark:bg-violet-600/10" />
            <div className="absolute bottom-[-14rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[110px] dark:bg-cyan-500/[0.07]" />
          </div>

          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
              <motion.p initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12, duration: 0.55 }} className="inline-flex items-center gap-2 rounded-full border border-orange-300/40 bg-white/70 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.19em] text-orange-800 shadow-sm backdrop-blur dark:border-orange-200/15 dark:bg-white/[0.04] dark:text-orange-200">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />
                {dict.home.badge}
              </motion.p>
              <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18, duration: 0.72, ease: [0.22, 1, 0.36, 1] }} className="mt-6 max-w-3xl text-[3.25rem] font-semibold leading-[0.94] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]">
                {dict.home.titleA}
                <span className="studio-gradient-text mt-2 block">{dict.home.titleB}</span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.65 }} className="mt-7 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8">
                {dict.home.lead}
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.44, duration: 0.65 }} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href={withLocale(locale, "/about")} className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-7 font-semibold text-white shadow-[0_16px_40px_rgba(79,70,229,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_rgba(79,70,229,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-200 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950">
                  {dict.home.ctaPrimary}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href={withLocale(locale, "/games")} className="inline-flex min-h-14 items-center justify-center rounded-full border border-violet-200/80 bg-white/70 px-7 font-semibold text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950">
                  {dict.home.ctaSecondary}
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.58, duration: 0.65 }} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                {dict.home.values.map((value, i) => (
                  <span key={value} className="flex items-center gap-2">
                    <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-violet-500" : i === 1 ? "bg-cyan-500" : "bg-orange-400"}`} />
                    {value}
                  </span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto aspect-[1.12/1] w-full max-w-[560px]">
              <div aria-hidden="true" className="absolute inset-[10%] rounded-[42%_58%_52%_48%/48%_42%_58%_52%] border border-violet-400/20 bg-gradient-to-br from-violet-400/10 via-cyan-400/[0.07] to-orange-300/10 blur-[1px]" />
              <motion.div aria-hidden="true" animate={{ y: [0, -12, 0], scale: [1, 1.08, 1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute left-[8%] top-[17%] h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_24px_rgba(253,186,116,0.9)]" />
              <motion.div aria-hidden="true" animate={{ y: [0, 10, 0], x: [0, -4, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[16%] right-[9%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.8)]" />
              <motion.div aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }} className="absolute left-[20%] bottom-[20%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(196,181,253,0.8)]" />
              <motion.div animate={{ y: [0, -7, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-x-[17%] top-1/2 flex aspect-square -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/70 bg-white/90 shadow-[0_30px_100px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-slate-900/90 dark:shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
                <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                  <Image src={images.logo} alt="" fill priority sizes="112px" className="object-contain" />
                </div>
                <span className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">Trustorcom</span>
                <span className="mt-2 text-sm font-medium text-slate-900 dark:text-white">{dict.home.heroCore}</span>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7, duration: 0.55 }} className="absolute left-0 top-[23%] rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950/85 dark:text-slate-200">{dict.home.heroCardTop}</motion.div>
              <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.82, duration: 0.55 }} className="absolute bottom-[20%] right-0 rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950/85 dark:text-slate-200">{dict.home.heroCardBottom}</motion.div>
            </motion.div>
          </div>
        </section>

        <section className="relative overflow-hidden border-y border-violet-200/50 bg-white/45 backdrop-blur-sm px-6 py-20 dark:border-white/[0.07] dark:bg-slate-950/25 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-violet-400/[0.08] blur-[100px] dark:bg-violet-500/[0.08]" />
          <div className="relative mx-auto max-w-7xl">
            <motion.div {...reveal} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">{dict.home.worldsEyebrow}</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950 dark:text-white sm:text-5xl">{dict.home.worldsTitle}</h2>
              </div>
              <div className="max-w-lg md:pb-1">
                <p className="text-base leading-7 text-slate-600 dark:text-slate-400">{dict.home.worldsLead}</p>
                <Link href={withLocale(locale, "/games")} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-violet-200 dark:hover:text-white dark:focus-visible:ring-violet-300">
                  {dict.home.worldsCta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>

            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {featuredGames.map((game, index) => (
                <motion.article key={game.slug} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.62, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }} className="group rounded-[1.75rem] border border-slate-200/80 bg-white/85 p-3 shadow-[0_12px_42px_rgba(15,23,42,0.05)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300/70 hover:shadow-[0_24px_70px_rgba(79,70,229,0.12)] dark:border-white/10 dark:bg-[#171b31]/80 dark:shadow-none dark:hover:border-violet-300/30 sm:p-4">
                  <div className="relative">
                    <GameArtwork visual={game.visual} number={game.number} />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/65 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />
                      {dict.home.inDevelopment}
                    </span>
                  </div>
                  <div className="flex flex-col gap-5 px-3 pb-3 pt-5 sm:flex-row sm:items-end sm:justify-between sm:px-4 sm:pb-4">
                    <div className="max-w-md">
                      <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{game.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{game.homeDescription}</p>
                    </div>
                    <Link href={withLocale(locale, `/games/${game.slug}`)} aria-label={`${dict.home.discover} ${game.title}`} className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full border border-slate-200 text-slate-700 transition duration-200 group-hover:border-violet-300 group-hover:bg-violet-50 group-hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-200 dark:group-hover:border-violet-200/30 dark:group-hover:bg-violet-300/10 dark:group-hover:text-violet-100 dark:focus-visible:ring-violet-300 sm:self-auto">
                      <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="border-t border-violet-200/40 px-6 py-20 sm:px-8 sm:py-24 dark:border-white/[0.07] lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal} className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">{dict.home.approachEyebrow}</p>
                <h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">{dict.home.approachTitle}</h2>
              </div>
              <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400 lg:justify-self-end">{dict.home.approachLead}</p>
            </motion.div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {dict.home.services.map((service, index) => {
                const Icon = icons[index] ?? Gamepad2;
                return (
                  <motion.article key={service.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.62, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} className="group rounded-3xl border border-slate-200/80 bg-white/75 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.04)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-none dark:hover:border-white/20 sm:p-8">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">{service.eyebrow}</p>
                    <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{service.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
          <motion.div {...reveal} className="studio-banner mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-violet-200/60 shadow-[0_20px_70px_rgba(99,102,241,0.10)] dark:border-white/10">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="relative min-h-[300px] overflow-hidden bg-gradient-to-br from-violet-100/70 to-cyan-100/70 p-8 dark:from-violet-950/35 dark:to-cyan-950/25 sm:min-h-[380px] sm:p-12">
                <Image
                  src={images.gaming}
                  alt="Players enjoying a shared game experience"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-violet-500/10" />
                <div className="studio-grid absolute inset-0 opacity-20" />
                <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl border border-white/20 bg-slate-950/55 px-4 py-3 text-white backdrop-blur-md">
                  <Sparkles aria-hidden="true" className="h-5 w-5 shrink-0 text-violet-200" />
                  <span className="text-sm font-semibold">{dict.home.playerEyebrow}</span>
                </div>
              </motion.div>
              <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">{dict.home.playerEyebrow}</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">{dict.home.playerTitle}</h2>
                <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-300">{dict.home.playerLead}</p>
                <Link href={withLocale(locale, "/about")} className="group mt-7 inline-flex items-center gap-2 self-start font-semibold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white dark:focus-visible:ring-violet-300">
                  {dict.home.playerCta}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="border-t border-violet-200/40 px-6 py-20 sm:px-8 sm:py-24 dark:border-white/[0.07] lg:px-12 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <motion.div {...reveal} className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">{dict.home.buildEyebrow}</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">{dict.home.buildTitle}</h2>
            </motion.div>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {dict.home.steps.map((step, index) => (
                <motion.article key={step.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.58, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }} className="border-t border-slate-300 pt-6 dark:border-white/15">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{step.title}</h3>
                    <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-slate-500">{step.number}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{step.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
          <motion.div {...reveal} whileHover={{ y: -4 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-slate-950 via-[#1a1640] to-slate-900 px-7 py-12 text-white shadow-[0_30px_100px_rgba(30,27,75,0.28)] dark:border-white/10 sm:px-12 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:px-16 lg:py-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200">{dict.home.contactEyebrow}</p>
              <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">{dict.home.contactTitle}</h2>
            </div>
            <div className="space-y-4 text-sm text-slate-300">
              <p className="flex items-start gap-3"><MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />{dict.home.contactLocation}</p>
              <Link href={withLocale(locale, "/careers")} className="flex items-center gap-3 text-white transition-colors hover:text-violet-200">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-orange-300" />
                {dict.home.contactCta}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
    </MotionConfig>
  );
}