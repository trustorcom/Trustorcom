import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gamepad2, Heart, Lightbulb, ShieldCheck, Sparkles, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Trustorcom",
  description: "Meet Trustorcom: a game company bringing play, technology, storytelling, and community together.",
};

const values = [
  {
    icon: Gamepad2,
    title: "Play with purpose",
    description: "We care about the little details that make a game intuitive, satisfying, and worth coming back to.",
  },
  {
    icon: Heart,
    title: "Open the door wider",
    description: "Accessibility and inclusion belong at the start of the creative process, not at the end.",
  },
  {
    icon: Users,
    title: "Make room for community",
    description: "Players bring their own stories to every game. We want our work to give those stories space to grow.",
  },
  {
    icon: Lightbulb,
    title: "Let ideas lead",
    description: "We bring technology, craft, and imagination together in service of a memorable player experience.",
  },
];

const capabilities = [
  {
    icon: Gamepad2,
    title: "Game experiences",
    description: "We design around clear controls, rewarding gameplay loops, and moments players remember.",
  },
  {
    icon: Sparkles,
    title: "Creative worlds",
    description: "Technology, art, and storytelling come together to make imaginative worlds feel open and approachable.",
  },
  {
    icon: ShieldCheck,
    title: "Trust by design",
    description: "Clear information, fair systems, accessibility, and responsible data practices shape how we build.",
  },
];

const audiences = [
  {
    title: "Players",
    description: "People looking for imaginative, understandable experiences with a rewarding and respectful core loop.",
  },
  {
    title: "Players and communities",
    description: "Groups who enjoy sharing discoveries, helping others, and giving feedback that shapes the next version.",
  },
  {
    title: "Creators and partners",
    description: "Designers, developers, artists, publishers, and collaborators who believe good ideas are stronger together.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand the player",
    description: "We begin with real needs: what players want to do, what is confusing, and what would make the experience enjoyable.",
  },
  {
    number: "02",
    title: "Build a clear core",
    description: "We focus on a small, understandable activity first, then add progression and complexity only where they add value.",
  },
  {
    number: "03",
    title: "Test and listen",
    description: "We learn from playtests and community feedback, improve the experience, and communicate what is changing.",
  },
  {
    number: "04",
    title: "Support over time",
    description: "Launch is the beginning. Updates, clear communication, community care, and dependable support help trust grow.",
  },
];

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden px-6 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="studio-grid absolute inset-0 opacity-30" />
        <div className="absolute -right-40 top-8 h-[32rem] w-[32rem] rounded-full bg-violet-400/15 blur-[130px] dark:bg-violet-600/10" />
        <div className="absolute -left-40 top-[30rem] h-[28rem] w-[28rem] rounded-full bg-cyan-400/15 blur-[120px] dark:bg-cyan-500/[0.08]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-200">About</span>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            A studio built
            <span className="studio-gradient-text mt-2 block">around play.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300 sm:text-xl">
            Trustorcom is a game company bringing play, technology, storytelling, and community together. We create imaginative, accessible digital
            experiences with players at the heart of every decision.
          </p>
        </header>

        <section aria-labelledby="mission-heading" className="studio-banner relative mt-16 overflow-hidden rounded-[2rem] border border-slate-200 p-7 sm:mt-20 sm:p-10 lg:p-14 dark:border-white/10">
          <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-800 dark:text-cyan-200">Why we create</span>
              <h2 id="mission-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                Play brings us together.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
              <p>
                Trustorcom creates digital games and interactive experiences that are easy to understand, enjoyable to return to, and designed for people of different backgrounds and skill levels.
              </p>
              <p>
                We use technology as a tool for creativity, not as the goal. A useful feature only stays if it makes the player experience clearer, fairer, or more memorable.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="story-heading" className="mt-20 grid gap-10 sm:mt-28 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-200">Our story</span>
            <h2 id="story-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              A company made for new ways to play.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-700 dark:text-slate-300 sm:text-lg">
            <p>
              Trustorcom is a game company built around one belief: players deserve experiences that are welcoming, understandable, and worth sharing.
            </p>
            <p>
              Our team combines game design, art, storytelling, engineering, and community thinking. Instead of asking “What technology can we add?”, we ask “What should a player be able to feel, do, and understand?”
            </p>
          </div>
        </section>

        <section aria-labelledby="capabilities-heading" className="mt-20 sm:mt-28">
          <div className="mb-9 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 dark:text-cyan-200">What we bring together</span>
            <h2 id="capabilities-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              One team. Many disciplines. A player-first result.
            </h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {capabilities.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white/75 p-7 shadow-sm shadow-slate-900/5 dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-none">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.05]">
                  <Icon aria-hidden="true" className="h-5 w-5 text-violet-700 dark:text-violet-200" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="audience-heading" className="mt-20 sm:mt-28">
          <div className="mb-9 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-700 dark:text-orange-200">Who we create for</span>
            <h2 id="audience-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              A place for players and the people who make play possible.
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {audiences.map(({ title, description }, index) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white/75 p-7 shadow-sm shadow-slate-900/5 dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-none">
                <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-slate-600">0{index + 1}</span>
                <h3 className="mt-5 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="process-heading" className="mt-20 sm:mt-28">
          <div className="mb-9 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 dark:text-cyan-200">How we work</span>
            <h2 id="process-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              From a promising idea to a dependable experience.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {process.map(({ number, title, description }) => (
              <article key={number} className="rounded-3xl border border-slate-200 p-7 dark:border-white/[0.09]">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                  <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-slate-600">{number}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="values-heading" className="mt-20 sm:mt-28">
          <div className="mb-9 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-800 dark:text-violet-200">What guides us</span>
            <h2 id="values-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              The experience comes first.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-3xl border border-slate-200 bg-white/75 p-6 shadow-sm shadow-slate-900/5 sm:p-8 dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-none">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.05]">
                    <Icon aria-hidden="true" className="h-5 w-5 text-cyan-700 dark:text-cyan-200" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-slate-500 dark:text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="studio-banner mt-16 overflow-hidden rounded-[2rem] border border-slate-200 px-7 py-9 sm:mt-20 sm:px-10 sm:py-11 dark:border-white/10">
          <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-800 dark:text-violet-200">Build with us</span>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-slate-950 dark:text-white sm:text-3xl">
                Help shape the next great way to play.
              </h2>
            </div>
            <Link
              href="/#approach"
              className="group inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-300 to-amber-200 px-5 font-semibold text-slate-950 transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
            >
              Explore our approach
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
