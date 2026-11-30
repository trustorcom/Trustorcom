import Link from "next/link";
import { ArrowRight, Gamepad2, Heart, Lightbulb, Users } from "lucide-react";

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

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden px-6 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="studio-grid absolute inset-0 opacity-30" />
        <div className="absolute -right-40 top-8 h-[32rem] w-[32rem] rounded-full bg-violet-600/10 blur-[130px]" />
        <div className="absolute -left-40 top-[30rem] h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.08] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-200">The studio</span>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-6xl lg:text-7xl">
            A studio built
            <span className="studio-gradient-text mt-2 block">around play.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Trustorcom is a game company bringing play, technology, storytelling, and community together. We create imaginative, accessible digital
            experiences with players at the heart of every decision.
          </p>
        </header>

        <section aria-labelledby="mission-heading" className="studio-banner relative mt-16 overflow-hidden rounded-[2rem] border border-white/10 p-7 sm:mt-20 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Why we create</span>
              <h2 id="mission-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                Play brings us together.
              </h2>
            </div>
            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              We believe games should be easy to discover, enjoyable to play, rewarding to master, and capable of creating lasting connections.
              That player-first idea is the foundation of Trustorcom.
            </p>
          </div>
        </section>

        <section aria-labelledby="values-heading" className="mt-20 sm:mt-28">
          <div className="mb-9 max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-200">What guides us</span>
            <h2 id="values-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
              The experience comes first.
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article key={title} className="rounded-3xl border border-white/[0.09] bg-slate-900/55 p-6 sm:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                    <Icon aria-hidden="true" className="h-5 w-5 text-cyan-200" />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-slate-600">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20">
          <Link href="/#approach" className="group inline-flex items-center gap-2 font-medium text-slate-300 transition-colors hover:text-white">
            See what we believe
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </main>
  );
}
