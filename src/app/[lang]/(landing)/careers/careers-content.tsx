"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CodeXml,
  Heart,
  MapPin,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { images } from "~/public/images";
import { withLocale, type Locale } from "~/i18n/config";

const jobs = [
  {
    id: "unity-game-programmer",
    title: "Unity Game Programmer",
    category: "Engineering",
    type: "Full-time",
    location: "Ho Chi Minh",
    level: "Mid - Senior",
    summary: "Build polished gameplay systems, responsive controls, and reusable Unity features for original games.",
  },
  {
    id: "senior-unity-engineer",
    title: "Senior Unity Engineer",
    category: "Engineering",
    type: "Full-time",
    location: "Ha Noi",
    level: "Senior",
    summary: "Own core architecture and lead Unity engineering across gameplay, networking, tooling, and release quality.",
  },
  {
    id: "unity-technical-artist",
    title: "Unity Technical Artist",
    category: "Art",
    type: "Full-time",
    location: "Da Nang",
    level: "Mid - Senior",
    summary: "Bridge art and engineering to create efficient visual pipelines, shaders, and expressive in-game effects.",
  },
  {
    id: "unity-qa-engineer",
    title: "Unity QA Engineer",
    category: "Quality",
    type: "Full-time",
    location: "Ho Chi Minh",
    level: "Junior - Mid",
    summary: "Protect player experience through thoughtful testing, reliable regression coverage, and close collaboration.",
  },
];

const teamStats = [
  { value: "4", label: "Open roles" },
  { value: "3", label: "Cities" },
  { value: "4.0", label: "Learning first" },
];

const benefits = [
  { icon: Heart, title: "Well-being", text: "Leave, flexible schedules, and a culture that respects your life outside work." },
  { icon: Sparkles, title: "Growth", text: "Learning budgets, mentorship, and room to take meaningful ownership." },
  { icon: UsersRound, title: "Belonging", text: "A collaborative studio where thoughtful ideas can come from anyone." },
];

export default function CareersContent({ locale = "en" }: { locale?: Locale }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  const categories = useMemo(
    () =>
      ["All", ...Array.from(new Set(jobs.map((job) => job.category)))].map((name) => ({
        name,
        count: name === "All" ? jobs.length : jobs.filter((job) => job.category === name).length,
      })),
    [],
  );

  const locations = useMemo(
    () =>
      ["All", ...Array.from(new Set(jobs.map((job) => job.location)))].map((name) => ({
        name,
        count: name === "All" ? jobs.length : jobs.filter((job) => job.location === name).length,
      })),
    [],
  );

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query) ||
        job.category.toLowerCase().includes(query);
      return matchesSearch && (category === "All" || job.category === category) && (location === "All" || job.location === location);
    });
  }, [search, category, location]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setLocation("All");
  };

  return (
    <main className="relative overflow-hidden pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[46rem] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.14),transparent_58%),radial-gradient(ellipse_at_82%_18%,rgba(139,92,246,0.16),transparent_42%)]" />

      <section className="relative px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <header>
            <p className="inline-flex items-center gap-2 rounded-full border border-violet-300/40 bg-white/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-violet-700 shadow-sm dark:border-violet-300/15 dark:bg-white/[0.04] dark:text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Careers at Trustorcom
            </p>
            <h1 className="mt-6 max-w-3xl text-[3.25rem] font-semibold leading-[0.96] tracking-[-0.065em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.75rem]">
              Make worlds people
              <span className="studio-gradient-text block">love to come back to.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Join a multidisciplinary studio building thoughtful games with craft, curiosity, and care.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => document.getElementById("open-roles")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-slate-950 px-7 font-semibold text-white shadow-[0_16px_40px_rgba(15,23,42,0.16)] transition hover:-translate-y-0.5 hover:bg-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-200 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
              >
                Explore open roles
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <Link
                href={withLocale(locale, "/life")}
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-slate-300 bg-white/75 px-7 font-semibold text-slate-800 backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
              >
                Life at Trustorcom
              </Link>
            </div>
          </header>

          <div className="relative min-h-[390px] sm:min-h-[460px]">
            <div className="studio-grid absolute inset-0 opacity-20" />
            <figure className="absolute inset-x-0 bottom-0 top-8 overflow-hidden rounded-[2rem] border border-white/70 bg-slate-100 shadow-[0_30px_90px_rgba(15,23,42,0.15)] dark:border-white/10">
              <Image
                src={images.team}
                alt="Trustorcom team in a creative studio setting"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
              <figcaption className="absolute bottom-7 left-7 right-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">Small team, shared ownership</p>
                <p className="mt-2 max-w-sm text-2xl font-semibold leading-tight sm:text-3xl">Your craft can shape the whole player experience.</p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200/80 bg-white/60 px-5 py-8 dark:border-white/[0.07] dark:bg-slate-950/25 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-slate-200 dark:divide-white/10">
          {teamStats.map((stat) => (
            <div key={stat.label} className="px-3 text-center sm:px-8">
              <p className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <header className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Why Trustorcom</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">Good work needs room to grow.</h2>
          </header>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm shadow-slate-900/[0.03] transition duration-300 hover:-translate-y-1 hover:border-violet-200 dark:border-white/[0.08] dark:bg-slate-900/55">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-300/10 dark:bg-violet-400/[0.07] dark:text-violet-200">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="open-roles" className="scroll-mt-28 border-t border-slate-200/80 px-5 py-16 dark:border-white/[0.07] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Open roles</p>
              <h2 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl">
                Find your next role
              </h2>
            </div>
            {(search || category !== "All" || location !== "All") && (
              <button type="button" onClick={clearFilters} className="self-start rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-300">
                Clear filters
              </button>
            )}
          </header>

          <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-white p-3 shadow-[0_18px_55px_rgba(15,23,42,0.06)] dark:border-white/[0.08] dark:bg-slate-900/55 sm:p-4">
            <div className="grid gap-3 md:grid-cols-[1fr_220px_220px]">
              <label className="relative">
                <span className="sr-only">Search open roles</span>
                <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by title or skill"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-4 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300/50 dark:focus:ring-cyan-300/10"
                />
              </label>

              <label>
                <span className="sr-only">Filter by team</span>
                <span className="relative block">
                  <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 pr-10 text-sm font-semibold text-slate-700 outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:focus:border-cyan-300/50 dark:focus:ring-cyan-300/10">
                    {categories.map((item) => <option key={item.name} value={item.name}>{item.name === "All" ? "All teams" : `${item.name} (${item.count})`}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </span>
              </label>

              <label>
                <span className="sr-only">Filter by location</span>
                <span className="relative block">
                  <select value={location} onChange={(event) => setLocation(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 pr-10 text-sm font-semibold text-slate-700 outline-none focus:border-violet-400 focus:ring-4 focus:ring-violet-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:focus:border-cyan-300/50 dark:focus:ring-cyan-300/10">
                    {locations.map((item) => <option key={item.name} value={item.name}>{item.name === "All" ? "All locations" : `${item.name} (${item.count})`}</option>)}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </span>
              </label>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{filteredJobs.length} role{filteredJobs.length === 1 ? "" : "s"}</p>
          </div>

          <div className="mt-4 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white dark:border-white/[0.08] dark:bg-slate-950">
            {filteredJobs.map((job) => (
              <article key={job.id} className="grid gap-5 border-b border-slate-200 p-5 last:border-b-0 sm:p-7 lg:grid-cols-[1fr_auto] lg:items-center dark:border-white/[0.08]">
                <div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1.5 text-xs font-bold text-violet-700 dark:bg-violet-400/[0.08] dark:text-violet-200">
                      {job.category === "Engineering" ? <CodeXml aria-hidden="true" className="h-3.5 w-3.5" /> : job.category === "Art" ? <Palette aria-hidden="true" className="h-3.5 w-3.5" /> : <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />}
                      {job.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                      {job.location}
                    </span>
                    <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600 dark:bg-white/[0.07] dark:text-slate-300">{job.level}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-950 sm:text-2xl dark:text-white">{job.title}</h3>
                  <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400">{job.summary}</p>
                </div>
                <a
                  href={`mailto:careers@trustorcom.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-violet-200"
                >
                  Apply now
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            ))}

            {filteredJobs.length === 0 && (
              <div className="px-6 py-14 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-white/[0.07] dark:text-slate-300">
                  <BriefcaseBusiness aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-4 font-semibold text-slate-900 dark:text-white">No matching roles</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Try a different team, location, or search.</p>
                <button type="button" onClick={clearFilters} className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-300">
                  <Check aria-hidden="true" className="h-4 w-4" />
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
