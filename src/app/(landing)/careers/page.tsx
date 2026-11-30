"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChevronRight,
  CodeXml,
  Headphones,
  Landmark,
  MapPin,
  Megaphone,
  Search,
  ServerCog,
  UsersRound,
} from "lucide-react";

const jobs = [
  {
    id: "unity-game-programmer",
    title: "Unity Game Programmer",
    category: "Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Ho Chi Minh",
    level: "Mid - Senior",
    featured: true,
    summary: "Build polished gameplay systems, responsive controls, and reusable Unity features for original games.",
  },
  {
    id: "senior-unity-engineer",
    title: "Senior Unity Engineer",
    category: "Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Ha Noi",
    level: "Senior",
    featured: false,
    summary: "Own core architecture and lead Unity engineering across gameplay, networking, tooling, and release quality.",
  },
  {
    id: "unity-technical-artist",
    title: "Unity Technical Artist",
    category: "Art",
    department: "Art",
    type: "Full-time",
    location: "Da Nang",
    level: "Mid - Senior",
    featured: false,
    summary: "Bridge art and engineering to create efficient visual pipelines, shaders, and expressive in-game effects.",
  },
  {
    id: "unity-qa-engineer",
    title: "Unity QA Engineer",
    category: "Quality",
    department: "Quality",
    type: "Full-time",
    location: "Ho Chi Minh",
    level: "Junior - Mid",
    featured: false,
    summary: "Protect player experience through thoughtful testing, reliable regression coverage, and close collaboration.",
  },
];

const categories = [
  { name: "Engineer", icon: CodeXml, count: 3 },
  { name: "Product", icon: SmartphoneIcon, count: 1 },
  { name: "Quality", icon: ChartNoAxesCombined, count: 1 },
  { name: "Art", icon: ServerCog, count: 1 },
  { name: "Design", icon: Landmark, count: 0 },
  { name: "People", icon: UsersRound, count: 0 },
  { name: "Marketing", icon: Megaphone, count: 0 },
  { name: "Operations", icon: Headphones, count: 0 },
];

const locations = [
  { name: "Ha Noi", count: 1 },
  { name: "Da Nang", count: 1 },
  { name: "Ho Chi Minh", count: 2 },
];

function SmartphoneIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <rect x="6.5" y="2" width="11" height="20" rx="2" />
      <path d="M9.5 5h5M10.5 19h3M5 18H3.5a1.5 1.5 0 0 1-1.5-1.5v-4A1.5 1.5 0 0 1 3.5 11H5" />
      <path d="m15.5 16 1.5 1.5 3.5-4" />
    </svg>
  );
}

export default function CareersPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");

  const filteredJobs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.summary.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query);
      return (
        matchesSearch &&
        (category === "All" || job.category === category) &&
        (location === "All" || job.location === location)
      );
    });
  }, [search, category, location]);

  const selectCategory = (name: string) => {
    setCategory((current) => (current === name ? "All" : name));
  };

  const selectLocation = (name: string) => {
    setLocation((current) => (current === name ? "All" : name));
  };

  return (
    <main className="overflow-hidden pt-20">
      <section className="relative isolate min-h-[310px] overflow-hidden bg-[#111a38] sm:min-h-[350px]">
        <div aria-hidden="true" className="studio-grid absolute inset-0 -z-10 opacity-50" />
        <div aria-hidden="true" className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-violet-500/20 blur-[100px]" />
        <div aria-hidden="true" className="absolute bottom-[-180px] left-[-100px] h-96 w-96 rounded-full bg-cyan-400/15 blur-[110px]" />
        <div aria-hidden="true" className="absolute left-[8%] top-20 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_4px_rgba(103,232,249,.45)]" />
        <div aria-hidden="true" className="absolute right-[14%] top-16 h-3 w-3 rounded-full bg-violet-300" />

        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-16 text-center sm:px-8 sm:pb-28 sm:pt-20 lg:px-12">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">Build what players remember</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
            Your next chapter starts here.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Join the people shaping thoughtful, imaginative games at Trustorcom.
          </p>
        </div>

        <div className="absolute inset-x-5 bottom-[-32px] mx-auto max-w-4xl sm:inset-x-8 lg:inset-x-12">
          <label className="block">
            <span className="sr-only">Search jobs</span>
            <span className="relative block">
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search jobs..."
                className="h-16 w-full rounded-2xl border border-white/60 bg-white px-6 pr-16 text-base text-slate-900 shadow-[0_24px_70px_rgba(15,23,42,.22)] outline-none placeholder:text-slate-400 focus-visible:border-cyan-300 focus-visible:ring-4 focus-visible:ring-cyan-300/20 sm:h-18 sm:px-7"
              />
              <span className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 text-white shadow-[0_10px_25px_rgba(91,78,203,.25)]">
                <Search aria-hidden="true" className="h-5 w-5" />
              </span>
            </span>
          </label>
        </div>
      </section>

      <section aria-labelledby="passion-heading" className="bg-white px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl">
          <header className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-700 dark:text-cyan-200">Explore opportunities</p>
            <h2 id="passion-heading" className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              What&apos;s your passion?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
              Find the team where your craft can make the greatest impact.
            </p>
          </header>

          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
            {categories.map((item) => {
              const Icon = item.icon;
              const isActive = category === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => selectCategory(item.name)}
                  aria-pressed={isActive}
                  className={`group min-h-36 rounded-2xl border p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    isActive
                      ? "border-violet-300 bg-gradient-to-br from-violet-50 to-cyan-50 shadow-[0_16px_40px_rgba(91,78,203,.10)] dark:border-cyan-300/30 dark:from-violet-500/10 dark:to-cyan-500/10"
                      : "border-slate-200/80 bg-white hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_16px_40px_rgba(15,23,42,.08)] dark:border-white/[0.08] dark:bg-white/[0.025] dark:hover:border-cyan-300/30"
                  }`}
                >
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${isActive ? "bg-violet-600 text-white" : "bg-slate-100 text-violet-600 group-hover:bg-violet-100 dark:bg-white/[0.07] dark:text-cyan-200"}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-5 block text-base font-bold text-slate-900 sm:text-lg dark:text-white">{item.name}</span>
                  <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">{item.count} jobs</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-heading" className="relative border-t border-slate-100 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 dark:border-white/[0.06] dark:bg-slate-900/40">
        <div aria-hidden="true" className="studio-grid absolute inset-0 opacity-20" />
        <div className="mx-auto max-w-6xl">
          <header className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-700 dark:text-cyan-200">Curated for you</p>
            <h2 id="featured-heading" className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Feature jobs
            </h2>
          </header>

          <div className="relative mt-10 grid gap-5 md:grid-cols-[1fr_280px]">
            {jobs.filter((job) => job.featured).map((job) => (
              <Link
                key={job.id}
                href={`mailto:careers@trustorcom.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_16px_50px_rgba(15,23,42,.06)] transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_24px_60px_rgba(91,78,203,.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 sm:p-8 dark:border-white/[0.08] dark:bg-slate-950"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-slate-950 sm:text-3xl dark:text-white">
                    {job.title}
                  </h3>
                  <span className="rounded-full bg-gradient-to-r from-orange-300 to-rose-300 px-3 py-1 text-xs font-bold text-slate-950">Hot</span>
                </div>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">{job.summary}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"><UsersRound className="h-4 w-4 text-violet-600 dark:text-cyan-200" />{job.department}</span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-white/[0.07] dark:text-slate-300"><MapPin className="h-4 w-4 text-violet-600 dark:text-cyan-200" />{job.location}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-bold text-slate-700 dark:bg-white/[0.07] dark:text-slate-300">{job.level}</span>
                </div>
              </Link>
            ))}

            <button
              type="button"
              onClick={() => {
                setCategory("All");
                setLocation("All");
                document.getElementById("open-positions")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex min-h-44 flex-col items-center justify-center rounded-3xl border border-violet-200/70 bg-gradient-to-br from-violet-50 to-cyan-50 p-7 text-slate-600 shadow-[0_16px_50px_rgba(91,78,203,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(91,78,203,.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-cyan-300/20 dark:from-violet-500/10 dark:to-cyan-500/10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-950 text-white transition duration-300 group-hover:rotate-45 group-hover:bg-violet-600 dark:bg-cyan-200 dark:text-slate-950">
                <ChevronRight className="h-6 w-6" />
              </span>
              <span className="mt-4 text-lg font-bold text-slate-900 dark:text-white">View all positions</span>
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="location-heading" className="bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-12 dark:bg-slate-950">
        <div className="mx-auto max-w-6xl">
          <header className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-700 dark:text-cyan-200">Choose your base</p>
            <h2 id="location-heading" className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-5xl dark:text-white">
              Location
            </h2>
          </header>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {locations.map((item) => {
              const isActive = location === item.name;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => selectLocation(item.name)}
                  aria-pressed={isActive}
                  className={`relative overflow-hidden rounded-2xl border p-7 text-left transition duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                    isActive
                      ? "border-violet-300 bg-gradient-to-br from-violet-50 to-cyan-50 shadow-[0_16px_40px_rgba(91,78,203,.10)] dark:border-cyan-300/30 dark:from-violet-500/10 dark:to-cyan-500/10"
                      : "border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(15,23,42,.05)] hover:border-violet-200 dark:border-white/[0.08] dark:bg-slate-950"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-violet-600 dark:bg-white/[0.07] dark:text-cyan-200">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <ArrowRight className={`h-5 w-5 transition-transform ${isActive ? "rotate-45 text-violet-600" : "text-slate-300 group-hover:translate-x-1"}`} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-slate-900 dark:text-white">{item.name}</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.count} position{item.count === 1 ? "" : "s"}</p>
                </button>
              );
            })}
          </div>

          <div id="open-positions" className="mt-14 border-t border-slate-200 pt-10 dark:border-white/[0.08]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-cyan-200">Open positions</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{filteredJobs.length} position{filteredJobs.length === 1 ? "" : "s"}</h2>
              </div>
              {(category !== "All" || location !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setLocation("All");
                  }}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 hover:border-violet-300 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/10 dark:text-slate-300"
                >
                  Clear filters
                </button>
              )}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_rgba(15,23,42,.05)] dark:border-white/[0.08] dark:bg-slate-950">
              {filteredJobs.map((job) => (
                <article key={job.id} className="grid gap-5 border-b border-slate-200 p-5 last:border-b-0 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7 dark:border-white/[0.08]">
                  <div>
                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness className="h-4 w-4" />{job.department}</span>
                      <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{job.location}</span>
                      <span>{job.type}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">{job.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">{job.summary}</p>
                  </div>
                  <a
                    href={`mailto:careers@trustorcom.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-slate-950 px-5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-950 dark:hover:bg-cyan-100"
                  >
                    Apply now
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
              {filteredJobs.length === 0 && (
                <div className="py-12 text-center text-sm text-slate-500">No matching positions. Try another search or filter.</div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
