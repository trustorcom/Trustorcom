import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Gamepad2, HeartHandshake, Users } from "lucide-react";
import { images } from "~/public/images";

export const metadata: Metadata = {
  title: "Life at Trustorcom",
  description: "Meet the people, events, shared rituals, and community at Trustorcom.",
};

const moments = [
  {
    category: "Team event",
    title: "Studio day",
    image: images.landing01,
  },
  {
    category: "Clubs",
    title: "Player community",
    image: images.landing02,
  },
  {
    category: "Bonding",
    title: "Game night",
    image: images.landing03,
  },
  {
    category: "Outdoors",
    title: "Team adventure",
    image: images.landing04,
  },
];

const sharingCards = [
  {
    icon: HeartHandshake,
    label: "Community",
    title: "Play for a purpose",
    description:
      "We make space for volunteering, creative projects, and activities that connect our studio with the wider community.",
  },
  {
    icon: Users,
    label: "Learning",
    title: "People teaching people",
    description:
      "Talks, workshops, peer reviews, and small study groups help every team share what they know.",
  },
  {
    icon: Gamepad2,
    label: "Play",
    title: "Curiosity stays with us",
    description:
      "Game jams and playtesting sessions turn a normal workweek into a chance to try, make, and learn together.",
  },
];

export default function LifePage() {
  return (
    <main className="overflow-hidden pt-20">
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="studio-grid absolute inset-0 opacity-30" />
          <div className="absolute -right-32 top-[-8rem] h-[30rem] w-[30rem] rounded-full bg-violet-400/10 blur-[110px] dark:bg-violet-600/10" />
          <div className="absolute -bottom-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-cyan-300/10 blur-[100px] dark:bg-cyan-500/[0.07]" />
        </div>

        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
            <header className="max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-orange-300/40 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-orange-800 dark:border-orange-200/15 dark:bg-white/[0.04] dark:text-orange-200">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                Life at Trustorcom
              </p>
              <h1 className="mt-6 text-5xl font-semibold leading-[0.98] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
                People make
                <span className="studio-gradient-text block">the studio.</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
                A welcoming place to create, play, learn, and build friendships that last beyond the work.
              </p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {["Create together", "Learn openly", "Play often"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </header>

            <div className="grid h-[430px] grid-cols-[1.25fr_0.75fr] grid-rows-[1fr_0.72fr] gap-3 sm:h-[520px] sm:gap-4">
              <figure className="group relative col-span-1 row-span-2 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 shadow-xl shadow-slate-900/5 dark:border-white/10">
                <Image
                  src={images.landing01}
                  alt="Illustrated creator working at a laptop in a colorful studio"
                  fill
                  priority
                  sizes="(max-width: 1024px) 70vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-transparent" />
                <figcaption className="absolute bottom-5 left-5 right-5 text-left text-white sm:bottom-7 sm:left-7">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">Together</span>
                  <p className="mt-2 max-w-sm text-xl font-semibold leading-tight sm:text-2xl">We celebrate the people behind the play</p>
                </figcaption>
              </figure>
              <figure className="group relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 dark:border-white/10">
                <Image
                  src={images.landing02}
                  alt="A colorful Trustorcom studio activity"
                  fill
                  sizes="(max-width: 1024px) 30vw, 20vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 to-transparent" />
              </figure>
              <div className="flex flex-col justify-between rounded-[1.75rem] border border-violet-200/70 bg-violet-50 p-5 dark:border-violet-300/10 dark:bg-violet-400/[0.07] sm:p-7">
                <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-200">Studio rhythm</span>
                <p className="mt-auto text-lg font-semibold leading-snug text-slate-950 dark:text-white sm:text-2xl">
                  Curiosity, kindness, and a little play.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="outings-heading" className="border-t border-slate-200 px-5 py-16 dark:border-white/[0.07] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <header className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Outings &amp; events</p>
            <h2 id="outings-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
              Time to step outside the usual
            </h2>
          </header>

          <div className="mt-8 grid gap-5 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
            <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200 bg-white/75 p-7 shadow-sm shadow-slate-900/5 dark:border-white/[0.09] dark:bg-slate-900/55 sm:p-9">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200">
                  <CalendarDays aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-8 text-lg leading-8 text-slate-700 dark:text-slate-300">
                  Regular gatherings help us switch off, share ideas without a meeting agenda, and get to know teammates beyond our day-to-day roles.
                </p>
              </div>
              <p className="mt-8 text-sm font-semibold text-slate-900 dark:text-white">New places. Good company. Plenty to remember.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {moments.map((moment) => (
                <figure
                  key={moment.title}
                  className="group relative min-h-56 overflow-hidden rounded-[1.5rem] border border-slate-200 bg-slate-100 dark:border-white/10 sm:min-h-72"
                >
                  <Image
                    src={moment.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, 32vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/5 to-transparent" />
                  <figcaption className="absolute bottom-4 left-4 right-4 text-white sm:bottom-6 sm:left-6">
                    <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-orange-200">{moment.category}</span>
                    <p className="mt-1 text-lg font-semibold sm:text-xl">{moment.title}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sharing-heading" className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <header className="grid gap-6 md:grid-cols-[0.7fr_1.3fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Sharing for good</p>
              <h2 id="sharing-heading" className="mt-3 text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Our interests go beyond the work
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-8 text-slate-300 md:justify-self-end">
              We connect our skills and curiosity with meaningful experiences for colleagues, players, and the communities around us.
            </p>
          </header>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {sharingCards.map(({ icon: Icon, label, title, description }) => (
              <article
                key={title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-200/20 hover:bg-white/[0.075]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] text-cyan-200">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-violet-200">{label}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {[
            { label: "Summit", title: "Studio Townhall", image: images.landing04 },
            { label: "Community", title: "Player & Creator Meetups", image: images.landing02 },
            { label: "Learning", title: "Creative Workshops", image: images.landing03 },
          ].map((item) => (
            <article
              key={item.title}
              className="group relative min-h-80 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-100 dark:border-white/10"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">{item.label}</p>
                <h2 className="mt-2 text-2xl font-semibold">{item.title}</h2>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-7xl text-center">
          <Link
            href="/careers"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-slate-950 px-7 font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100 dark:focus-visible:ring-cyan-200 dark:focus-visible:ring-offset-slate-950"
          >
            Meet the team through a career
            <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
