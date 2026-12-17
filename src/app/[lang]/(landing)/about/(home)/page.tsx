"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gamepad2, Heart, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { images } from "~/public/images";

const principles = [
  {
    icon: Gamepad2,
    number: "01",
    title: "Play with purpose",
    description:
      "Every detail should serve the player experience. We refine controls, challenges, progression, and rewards until each action feels clear, intentional, and satisfying. A mechanic is successful not because it is complex, but because it creates a meaningful reason to explore, learn, improve, and return.",
  },
  {
    icon: Heart,
    number: "02",
    title: "Open the door wider",
    description:
      "We build with a broad audience in mind from the beginning. Thoughtful interfaces, flexible settings, readable information, and considerate pacing help players with different abilities and backgrounds understand a world and participate in it with confidence.",
  },
  {
    icon: Users,
    number: "03",
    title: "Grow with community",
    description:
      "Players do more than complete our experiences—they interpret them, share discoveries, support one another, and create their own stories around them. We listen carefully, communicate openly, and treat community insight as an essential part of making better games.",
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Earn trust by design",
    description:
      "Trust grows through consistent decisions: honest communication, understandable rules, respectful systems, and dependable support. We consider privacy and fairness throughout development, and we avoid choices that create unnecessary confusion or pressure for players.",
  },
];

const disciplines = [
  {
    icon: Gamepad2,
    title: "Game experiences",
    description:
      "We shape intuitive controls, clear goals, responsive feedback, and rewarding gameplay loops around real player needs. Our aim is to turn each interaction into an understandable, expressive, and memorable moment.",
  },
  {
    icon: Sparkles,
    title: "Creative worlds",
    description:
      "Characters, environments, sound, narrative, and technology are developed as parts of one connected experience. We use each discipline to establish atmosphere, communicate purpose, and make imaginative worlds feel cohesive.",
  },
  {
    icon: Lightbulb,
    title: "Player insight",
    description:
      "We observe how people play, ask open questions, and test ideas at every useful stage. Direct feedback helps us identify friction, discover unmet needs, and distinguish a clever feature from a change that genuinely improves the experience.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We begin with player needs, conversations, research, and focused questions. The goal is to understand not only what people want to do, but also what they hope to feel and where the experience may become confusing.",
  },
  {
    number: "02",
    title: "Create",
    description:
      "Across design, engineering, and art, we build a clear core that expresses the central idea. We introduce new systems only when they strengthen purpose, create an interesting choice, or deepen the experience without losing clarity.",
  },
  {
    number: "03",
    title: "Listen",
    description:
      "We invite players to try the experience at the right moments, observe their behavior, and discuss what worked or fell short. Listening helps us identify real problems and understand how different people approach the same world.",
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Development continues after release. We improve stability, communicate changes honestly, refine priorities, and listen as player expectations evolve. Long-term care helps a game become a dependable and lasting space.",
  },
];

export default function AboutPage() {
  const reveal = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <MotionConfig reducedMotion="user">
    <main className="relative overflow-hidden pt-24 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="studio-grid absolute inset-0 opacity-25" />
        <div className="absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-violet-400/10 blur-[120px] dark:bg-violet-600/10" />
        <div className="absolute -left-40 top-[42rem] h-[26rem] w-[26rem] rounded-full bg-cyan-300/10 blur-[110px] dark:bg-cyan-500/[0.07]" />
      </div>

      <section className="relative px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.03fr_0.97fr] lg:gap-16">
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-300/40 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-orange-800 shadow-sm dark:border-orange-200/15 dark:bg-white/[0.04] dark:text-orange-200">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              About Trustorcom
            </p>
            <h1 className="mt-6 max-w-3xl text-[3.25rem] font-semibold leading-[0.96] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.75rem]">
              We make play
              <span className="studio-gradient-text block">feel meaningful.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Trustorcom is an independent game company where technology, visual art, storytelling, and community come together. We create imaginative digital experiences that invite curiosity and make room for different ways of playing.
            </p>
            <p className="mt-4 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Our process begins with the player, not with a feature list or a trend. We want every world to be easy to understand, enjoyable to explore, and meaningful enough to share with others.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/games"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-slate-950 px-7 font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-200 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
              >
                Explore our games
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-slate-300 bg-white/75 px-7 font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
              >
                Join the studio
              </Link>
            </div>
          </motion.header>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 24 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.16, duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-100 shadow-[0_30px_100px_rgba(15,23,42,0.12)] dark:border-white/10 dark:shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
              <Image
                src={images.workspace}
                alt="A collaborative workspace where ideas are created and learned"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 max-w-xs text-lg font-semibold leading-snug text-white sm:bottom-7 sm:left-7 sm:text-xl">
                Curiosity first. Craft always.
              </p>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden w-44 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-slate-950/85 sm:block">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-200">Our belief</span>
              <p className="mt-2 text-sm font-semibold leading-6 text-slate-900 dark:text-white">Good play should make people feel welcome.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="mission-heading" className="relative border-y border-slate-200 bg-white/70 px-5 py-16 dark:border-white/[0.07] dark:bg-slate-950/30 sm:px-8 sm:py-20 lg:px-12">
        <motion.div {...reveal} className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-end">
            <header>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Our purpose</p>
              <h2 id="mission-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
                Play brings us together.
              </h2>
            </header>
            <p className="max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 lg:justify-self-end">
              Technology is a tool for creativity, not the goal. Every feature must have a clear purpose: to make an experience easier to understand, fairer to play, more accessible to explore, or more memorable to return to.
            </p>
            <p className="max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 lg:col-start-2 lg:justify-self-end">
              We measure our work by the quality of the player&apos;s moment-by-moment experience. That means giving people useful feedback, respecting their time, reducing unnecessary barriers, and creating opportunities for discovery rather than distraction.
            </p>
          </div>
        </motion.div>
      </section>

      <section aria-labelledby="principles-heading" className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.header {...reveal} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">What guides us</p>
            <h2 id="principles-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
              The principles behind the play
            </h2>
          </motion.header>

          <div className="mt-9 grid gap-px overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-200 dark:border-white/[0.09] dark:bg-white/[0.09] sm:grid-cols-2">
            {principles.map(({ icon: Icon, number, title, description }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className="bg-white/90 p-7 transition-shadow duration-300 hover:shadow-xl dark:bg-slate-950/90 sm:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-slate-400 dark:text-slate-600">{number}</span>
                </div>
                <h3 className="mt-7 text-xl font-semibold text-slate-950 dark:text-white sm:text-2xl">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="story-heading" className="border-y border-slate-200 px-5 py-16 dark:border-white/[0.07] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
          <motion.div {...reveal} className="relative grid grid-cols-2 gap-4">
            <figure className="relative mt-10 min-h-72 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 dark:border-white/10">
              <Image src={images.globalNetwork} alt="Global connections and shared learning" fill sizes="(max-width: 1024px) 50vw, 23vw" className="object-cover" />
            </figure>
            <figure className="relative min-h-72 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 dark:border-white/10">
              <Image src={images.team} alt="A welcoming creative studio team" fill sizes="(max-width: 1024px) 50vw, 23vw" className="object-cover" />
            </figure>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Our story</p>
            <h2 id="story-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
              Many disciplines. One player-first team.
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Our team brings game design, art, storytelling, engineering, research, and community thinking into one shared process. These disciplines do not work in separate stages; they inform one another from the earliest idea through launch and continued support.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              We replace the question “what technology can we add?” with “what should a player be able to feel, do, and understand?” This keeps the experience connected to a purpose and helps us make confident decisions when an idea becomes complicated.
            </p>
            <div className="mt-8 grid gap-3">
              {disciplines.map(({ icon: Icon, title, description }) => (
                <article key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/[0.09] dark:bg-slate-900/40">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-white/[0.06] dark:text-violet-200">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-950 dark:text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <motion.header {...reveal} className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">How we work</p>
            <h2 id="process-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
              From a promising idea to a dependable experience
            </h2>
          </motion.header>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(({ number, title, description }, index) => (
              <motion.article
                key={number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className="relative rounded-[1.75rem] border border-slate-200/80 bg-white/78 backdrop-blur-sm p-6 dark:border-white/[0.09] dark:bg-slate-900/45"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Step</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-xs font-semibold text-white dark:bg-white dark:text-slate-950">
                    {number}
                  </span>
                </div>
                <h3 className="mt-12 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
                {index < process.length - 1 && (
                  <span aria-hidden="true" className="absolute -right-3 top-1/2 hidden h-px w-6 bg-slate-300 dark:bg-white/20 lg:block" />
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12">
        <motion.div
          {...reveal}
          className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 px-7 py-9 text-white shadow-[0_30px_100px_rgba(15,23,42,0.12)] sm:px-10 sm:py-11 dark:border-white/10"
        >
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Build with us</p>
              <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Help shape the next great way to play.
              </h2>
            </div>
            <Link
              href="/careers"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-300 to-amber-200 px-6 font-semibold text-slate-950 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Meet our careers
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
    </MotionConfig>
  );
}
