import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Gamepad2, Heart, Sparkles, Users } from "lucide-react";
import { images } from "~/public/images";

const principles = [
  {
    number: "01",
    icon: Gamepad2,
    title: "Play comes first",
    description: "We start with what makes a game feel good to play: clear choices, rewarding moments, and room to explore.",
    color: "text-orange-300",
    glow: "from-orange-400/20",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Everyone belongs",
    description: "We believe great experiences should be welcoming, accessible, and made for more kinds of players.",
    color: "text-violet-300",
    glow: "from-violet-400/20",
  },
  {
    number: "03",
    icon: Users,
    title: "Better together",
    description: "Games are at their best when they give people a reason to connect, share, and build community.",
    color: "text-cyan-300",
    glow: "from-cyan-400/20",
  },
];

export default function LandingPage() {
  return (
    <main>
      <section id="home" className="studio-hero relative isolate flex min-h-[min(900px,100svh)] items-center overflow-hidden px-6 pb-24 pt-32 sm:px-8 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="studio-grid absolute inset-0 opacity-40" />
          <div className="absolute -left-48 top-20 h-[34rem] w-[34rem] rounded-full bg-violet-600/15 blur-[130px]" />
          <div className="absolute -right-36 top-1/4 h-[36rem] w-[36rem] rounded-full bg-cyan-500/10 blur-[140px]" />
          <div className="absolute bottom-[-18rem] left-1/3 h-[30rem] w-[45rem] rounded-full bg-orange-500/[0.08] blur-[120px]" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-8">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300 shadow-lg shadow-black/10 backdrop-blur">
              <span className="motion-safe:animate-pulse h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_14px_rgba(253,186,116,0.8)]" />
              A game studio for curious minds
            </div>

            <h1 className="max-w-3xl text-[clamp(3.2rem,8vw,6.6rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-white">
              We make games
              <span className="studio-gradient-text mt-2 block">that bring us together.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300 sm:text-xl">
              Trustorcom creates imaginative, accessible, community-focused digital experiences. We make room for more people to play, explore, and
              connect.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/about"
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-orange-300 to-amber-200 px-7 font-semibold text-slate-950 shadow-[0_10px_40px_rgba(251,146,60,0.18)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_48px_rgba(251,146,60,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Meet the studio
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="#approach"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.035] px-7 font-medium text-white transition-colors hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                What we believe
                <ArrowDown aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><Gamepad2 aria-hidden="true" className="h-4 w-4 text-orange-300" />Made for play</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
              <span className="inline-flex items-center gap-2"><Heart aria-hidden="true" className="h-4 w-4 text-violet-300" />Designed with care</span>
              <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />
              <span className="inline-flex items-center gap-2"><Users aria-hidden="true" className="h-4 w-4 text-cyan-300" />Built around community</span>
            </div>
          </div>

          <div aria-hidden="true" className="studio-art relative mx-auto aspect-square w-full max-w-[530px]">
            <div aria-hidden="true" className="studio-art__orbit studio-art__orbit--outer" />
            <div aria-hidden="true" className="studio-art__orbit studio-art__orbit--inner" />
            <div aria-hidden="true" className="studio-art__planet studio-art__planet--one" />
            <div aria-hidden="true" className="studio-art__planet studio-art__planet--two" />
            <div aria-hidden="true" className="studio-art__planet studio-art__planet--three" />
            <div className="studio-art__core">
              <div className="studio-art__logo">
                <Image src={images.logo} alt="" fill priority sizes="150px" className="object-contain p-2" />
              </div>
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-slate-400">Trustorcom</span>
              <span className="text-sm font-medium text-white">Play. Imagine. Belong.</span>
            </div>
            <div className="studio-art__label studio-art__label--top">
              <span className="h-2 w-2 rounded-full bg-orange-300 shadow-[0_0_12px_rgba(253,186,116,0.8)]" />
              Player-first worlds
            </div>
            <div className="studio-art__label studio-art__label--bottom">
              <span className="text-xs font-bold tracking-widest text-cyan-200">PLAY</span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span className="text-xs font-bold tracking-widest text-violet-200">CONNECT</span>
            </div>
          </div>
        </div>

        <a
          href="#approach"
          aria-label="Scroll to our approach"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-slate-500 transition-colors hover:text-white lg:flex"
        >
          Explore
          <ArrowDown aria-hidden="true" className="h-4 w-4" />
        </a>
      </section>

      <section id="approach" className="relative border-t border-white/[0.07] px-6 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,92,246,0.08),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-200">Our approach</span>
              <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">Play is the point.</h2>
            </div>
            <p className="max-w-2xl text-lg leading-8 text-slate-400 lg:justify-self-end">
              Thoughtful games can spark curiosity, make space for everyone, and turn a good moment into a shared one. That belief shapes everything
              we set out to create.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {principles.map(({ number, icon: Icon, title, description, color, glow }) => (
              <article
                key={number}
                className="group relative isolate overflow-hidden rounded-3xl border border-white/[0.09] bg-slate-900/55 p-7 shadow-xl shadow-black/10 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-900/80 sm:p-8"
              >
                <div aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full bg-gradient-to-br ${glow} to-transparent opacity-60 blur-3xl transition-opacity group-hover:opacity-100`} />
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045]">
                    <Icon aria-hidden="true" className={`h-5 w-5 ${color}`} />
                  </span>
                  <span className="font-mono text-xs tracking-widest text-slate-600">{number}</span>
                </div>
                <h3 className="mt-10 text-xl font-semibold tracking-tight text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="studio" className="px-6 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        <div className="studio-banner relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_15%,rgba(34,211,238,0.14),transparent_38%),radial-gradient(ellipse_at_10%_100%,rgba(249,115,22,0.12),transparent_40%)]" />
          <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">A little about us</span>
              <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                We believe the best games make the world feel a little bigger.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
                Trustorcom is a game company bringing play, storytelling, technology, and community together to create experiences people want to
                return to.
              </p>
            </div>
            <Link
              href="/about"
              className="group inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-white/20 bg-white/[0.06] px-5 font-medium text-white transition-colors hover:border-white/40 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 lg:self-end"
            >
              Get to know us
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
