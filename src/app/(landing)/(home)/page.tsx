"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gamepad2, Heart, MapPin, Phone, Sparkles, Users } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";
import { images } from "~/public/images";

const services = [
  {
    icon: Gamepad2,
    eyebrow: "Game experiences",
    title: "Built for memorable play",
    description:
      "We shape clear controls, rewarding gameplay loops, meaningful progression, and moments of discovery so every player can begin with confidence and continue with curiosity. Each mechanic is designed to support an experience that feels expressive, memorable, and rewarding over time.",
  },
  {
    icon: Users,
    eyebrow: "Connected communities",
    title: "Designed around people",
    description:
      "Our games are built as shared spaces where players can exchange discoveries, support one another, and find a genuine sense of belonging. We listen closely to community feedback and turn real experiences into thoughtful changes that make every world feel more welcoming.",
  },
  {
    icon: Heart,
    eyebrow: "Responsible design",
    title: "Accessible by default",
    description:
      "Accessibility is part of the creative process from the very beginning, not a final checklist. Welcoming interfaces, flexible systems, clear information, and considerate choices help more people understand the world, express themselves, and enjoy play with comfort and confidence.",
  },
];

const journey = [
  {
    number: "01",
    title: "Listen",
    description:
      "We begin by learning what players are curious about, what inspires them, and what creates unnecessary friction. Conversations, observations, and community insight help us understand the real emotion behind every idea before we begin shaping the experience.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "Artists, storytellers, designers, and engineers work together around one shared vision for the player. We connect mechanics, characters, technology, and atmosphere so every part of the experience reinforces the same purpose and feels coherent from the first moment.",
  },
  {
    number: "03",
    title: "Improve",
    description:
      "We use playtesting, data, and direct community feedback to understand what is working and what can become clearer or more meaningful. Every iteration gives the team a chance to refine the experience, preserve its strongest qualities, and create a better reason to return.",
  },
];

const featuredGames = games.map((game) => ({
  ...game,
  homeDescription:
    game.visual === "nebula"
      ? "Follow a trail through strange and beautiful worlds, where curiosity leads the way and every choice nudges the story forward."
      : "Build a team, experiment with skill combinations, and find your own strategy in a world shaped by tactical role-playing.",
}));

export default function LandingPage() {
  const reveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <MotionConfig reducedMotion="user">
      <main>
      <section
        id="home"
        className="relative isolate overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36 lg:px-12 lg:pb-28"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="studio-grid absolute inset-0 opacity-35" />
          <div className="absolute right-[-12rem] top-[-8rem] h-[34rem] w-[34rem] rounded-full bg-violet-500/10 blur-[110px] dark:bg-violet-600/10" />
          <div className="absolute bottom-[-14rem] left-[-10rem] h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[110px] dark:bg-cyan-500/[0.07]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.p
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12, duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-300/40 bg-white/70 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.19em] text-orange-800 shadow-sm backdrop-blur dark:border-orange-200/15 dark:bg-white/[0.04] dark:text-orange-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.8)]" />
              Trustorcom Game Studio
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-3xl text-[3.25rem] font-semibold leading-[0.94] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]"
            >
              We create play
              <span className="studio-gradient-text mt-2 block">that brings people together.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.65 }}
              className="mt-7 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg sm:leading-8"
            >
              Trustorcom is an independent game studio where technology, visual artistry, imaginative storytelling, and community come together.
              We build welcoming digital worlds that invite people to explore, express themselves, connect with others, and discover something
              memorable every time they play.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.65 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <Link
                href="/about"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-slate-950 px-7 font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100 dark:focus-visible:ring-cyan-200 dark:focus-visible:ring-offset-slate-950"
              >
                Meet the studio
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/games"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-slate-300 bg-white/75 px-7 font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-cyan-200 dark:focus-visible:ring-offset-slate-950"
              >
                Explore our games
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.58, duration: 0.65 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 dark:text-slate-400"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
                Player-first design
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-500" />
                Community-led
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                Accessible play
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto aspect-[1.12/1] w-full max-w-[560px]"
          >
            <div aria-hidden="true" className="absolute inset-[10%] rounded-[42%_58%_52%_48%/48%_42%_58%_52%] border border-violet-400/20 bg-gradient-to-br from-violet-400/10 via-cyan-400/[0.07] to-orange-300/10 blur-[1px]" />
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -12, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-[8%] top-[17%] h-3 w-3 rounded-full bg-orange-300 shadow-[0_0_24px_rgba(253,186,116,0.9)]"
            />
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, 10, 0], x: [0, -4, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[16%] right-[9%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.8)]"
            />
            <motion.div
              aria-hidden="true"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute left-[20%] bottom-[20%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_20px_rgba(196,181,253,0.8)]"
            />

            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-x-[17%] top-1/2 flex aspect-square -translate-y-1/2 flex-col items-center justify-center rounded-full border border-white/70 bg-white/90 shadow-[0_30px_100px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-slate-900/90 dark:shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
            >
              <div className="relative h-24 w-24 sm:h-28 sm:w-28">
                <Image src={images.logo} alt="" fill priority sizes="112px" className="object-contain" />
              </div>
              <span className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
                Trustorcom
              </span>
              <span className="mt-2 text-sm font-medium text-slate-900 dark:text-white">Play. Imagine. Belong.</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.55 }}
              className="absolute left-0 top-[23%] rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950/85 dark:text-slate-200"
            >
              Player-first worlds
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.82, duration: 0.55 }}
              className="absolute bottom-[20%] right-0 rounded-full border border-slate-200 bg-white/90 px-4 py-3 text-xs font-semibold text-slate-700 shadow-lg shadow-slate-900/5 dark:border-white/10 dark:bg-slate-950/85 dark:text-slate-200"
            >
              Shared experiences
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-slate-200/80 bg-white/55 px-6 py-20 dark:border-white/[0.07] dark:bg-slate-950/25 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-violet-400/[0.08] blur-[100px] dark:bg-violet-500/[0.08]" />
        <div className="relative mx-auto max-w-7xl">
          <motion.div {...reveal} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-200">Worlds in progress</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-slate-950 dark:text-white sm:text-5xl">
                A first look at what we&apos;re creating
              </h2>
            </div>
            <div className="max-w-lg md:pb-1">
              <p className="text-base leading-7 text-slate-600 dark:text-slate-400">
                Each project starts with a spark: a new world to explore, a fresh way to play, or a story worth sharing. Here are a couple of
                ideas taking shape at the studio.
              </p>
              <Link
                href="/games"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white dark:hover:text-cyan-200 dark:focus-visible:ring-cyan-200"
              >
                Explore all projects
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredGames.map((game, index) => (
              <motion.article
                key={game.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.62, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[1.75rem] border border-slate-200 bg-white p-3 shadow-[0_12px_42px_rgba(15,23,42,0.045)] transition duration-300 hover:-translate-y-1 hover:border-violet-300/70 hover:shadow-[0_24px_70px_rgba(79,70,229,0.12)] dark:border-white/10 dark:bg-slate-900/70 dark:shadow-none dark:hover:border-violet-300/30 dark:hover:shadow-[0_24px_70px_rgba(79,70,229,0.12)] sm:p-4"
              >
                <div className="relative">
                  <GameArtwork visual={game.visual} number={game.number} />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-slate-950/65 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.8)]" />
                    In development
                  </span>
                  <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-slate-950/55 px-3 py-1.5 text-[0.65rem] font-medium text-white/85 backdrop-blur-md">
                    {game.visual === "nebula" ? "Adventure · Action" : "Strategy · RPG"}
                  </span>
                </div>
                <div className="flex flex-col gap-5 px-3 pb-3 pt-5 sm:flex-row sm:items-end sm:justify-between sm:px-4 sm:pb-4">
                  <div className="max-w-md">
                    <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{game.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{game.homeDescription}</p>
                  </div>
                  <Link
                    href={`/games/${game.slug}`}
                    aria-label={`Discover ${game.title}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center self-start rounded-full border border-slate-200 text-slate-700 transition duration-200 group-hover:border-violet-300 group-hover:bg-violet-50 group-hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-200 dark:group-hover:border-violet-200/30 dark:group-hover:bg-violet-300/10 dark:group-hover:text-violet-100 dark:focus-visible:ring-cyan-200 sm:self-auto"
                  >
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="border-t border-slate-200 px-6 py-20 sm:px-8 sm:py-24 dark:border-white/[0.07] lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-200">What we do</p>
              <h2 className="mt-4 max-w-md text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
                Experiences made with purpose
              </h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-400 lg:justify-self-end">
              We use game design, technology, and community thinking to turn imaginative ideas into experiences that are clear, welcoming, and
              worth sharing.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map(({ icon: Icon, eyebrow, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.62, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-3xl border border-slate-200 bg-white/75 p-7 shadow-sm shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-none dark:hover:border-white/20 sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 dark:text-slate-500">{eyebrow}</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <motion.div {...reveal} className="studio-banner mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200 dark:border-white/10">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[300px] overflow-hidden bg-gradient-to-br from-violet-100/70 to-cyan-100/70 p-8 dark:from-violet-950/35 dark:to-cyan-950/25 sm:min-h-[380px] sm:p-12"
            >
              <div className="studio-grid absolute inset-0 opacity-30" />
              <div className="absolute left-1/2 top-1/2 aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/40" />
              <div className="absolute left-1/2 top-1/2 aspect-square w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/40" />
              <div className="absolute left-1/2 top-1/2 flex aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[42%] border border-white/70 bg-white/80 shadow-xl dark:border-white/10 dark:bg-slate-900/85">
                <Sparkles aria-hidden="true" className="h-8 w-8 text-violet-500 dark:text-violet-200" />
              </div>
            </motion.div>
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 dark:text-cyan-200">Our approach</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                The player experience comes first
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-700 dark:text-slate-300">
                Every decision begins with a simple question: what should a player be able to feel, understand, and do? That keeps technology,
                art, and craft focused on making play more meaningful.
              </p>
              <Link
                href="/about"
                className="group mt-7 inline-flex items-center gap-2 self-start font-semibold text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white dark:focus-visible:ring-cyan-200"
              >
                Learn about the studio
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="border-t border-slate-200 px-6 py-20 sm:px-8 sm:py-24 dark:border-white/[0.07] lg:px-12 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...reveal} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">How we build</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
              A thoughtful path from idea to experience
            </h2>
          </motion.div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {journey.map(({ number, title, description }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.58, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="border-t border-slate-300 pt-6 dark:border-white/15"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                  <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-slate-500">{number}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
        <motion.div
          {...reveal}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] border border-slate-200 bg-slate-950 px-7 py-12 text-white shadow-[0_30px_100px_rgba(15,23,42,0.12)] dark:border-white/10 sm:px-12 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:px-16 lg:py-16"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Get in touch</p>
            <h2 className="mt-5 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
              Build a brighter play experience with us.
            </h2>
          </div>
          <div className="space-y-4 text-sm text-slate-300">
            <p className="flex items-start gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />
              Bãi Cháy, Hạ Long, Việt Nam
            </p>
            <Link href="/careers" className="flex items-center gap-3 text-white transition-colors hover:text-cyan-200">
              <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-orange-300" />
              Join our team
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
    </MotionConfig>
  );
}
