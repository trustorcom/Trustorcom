"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Clock3,
  MapPin,
  Search,
  Sparkles,
  Target,
  Users,
} from "lucide-react";

const jobs = [
  {
    id: "unity-game-programmer",
    title: "Unity Game Programmer",
    department: "Engineering",
    type: "Full-time",
    location: "Ho Chi Minh City",
    level: "Mid - Senior",
    summary:
      "Build polished gameplay systems, responsive controls, and reusable Unity features for original online and casual games.",
    responsibilities: [
      "Develop gameplay features in C# using Unity 2022 LTS or newer.",
      "Implement reusable systems for character control, UI, audio, VFX, and progression.",
      "Profile and optimize CPU, GPU, memory, and scene-loading performance.",
      "Work closely with artists and designers to iterate on fun, readable experiences.",
    ],
    requirements: [
      "2+ years of professional experience with Unity and C#.",
      "Strong understanding of OOP, Unity lifecycle, and data structures.",
      "Experience with Addressables, ScriptableObjects, animation or mobile optimization.",
      "Comfortable debugging and collaborating in a multidisciplinary team.",
    ],
  },
  {
    id: "senior-unity-engineer",
    title: "Senior Unity Engineer",
    department: "Engineering",
    type: "Full-time",
    location: "Ho Chi Minh City",
    level: "Senior",
    summary:
      "Own core architecture and lead Unity engineering across gameplay, networking, tooling, and release quality.",
    responsibilities: [
      "Design architecture for scalable gameplay and long-lived Unity projects.",
      "Create technical plans and mentor engineers through code review.",
      "Integrate SDKs, analytics, authentication, and platform services.",
      "Improve build pipelines, automated tests, profiling, and release workflows.",
    ],
    requirements: [
      "4+ years of Unity and C# experience.",
      "Strong grasp of software architecture, async work, memory and rendering.",
      "Experience shipping games on mobile, PC, or console.",
      "Ability to communicate technical trade-offs clearly.",
    ],
  },
  {
    id: "unity-technical-artist",
    title: "Unity Technical Artist",
    department: "Art",
    type: "Full-time",
    location: "Ho Chi Minh City",
    level: "Mid - Senior",
    summary:
      "Bridge art and engineering to create efficient visual pipelines, shaders, and expressive in-game effects.",
    responsibilities: [
      "Build and maintain shaders, materials, VFX, animation and lighting setups.",
      "Create tools that help artists and designers implement content faster.",
      "Audit assets for performance, memory usage, and visual consistency.",
      "Document best practices and review art imports in Unity.",
    ],
    requirements: [
      "2+ years of Unity experience in real-time interactive projects.",
      "Knowledge of C#, Shader Graph/HLSL, URP, lighting, and animation.",
      "Experience with Blender or Maya and source control.",
      "Good eye for composition, materials, motion, and visual quality.",
    ],
  },
  {
    id: "unity-qa-engineer",
    title: "Unity QA Engineer",
    department: "Quality",
    type: "Full-time",
    location: "Ho Chi Minh City",
    level: "Junior - Mid",
    summary:
      "Protect player experience through thoughtful testing, reliable regression coverage, and close collaboration.",
    responsibilities: [
      "Create test plans and execute functional and compatibility tests.",
      "Report reproducible bugs with clear steps, evidence, and priority.",
      "Test builds across Android, iOS, PC, and supported devices.",
      "Automate repeated checks with Unity Test Framework or suitable tooling.",
    ],
    requirements: [
      "Experience testing games or mobile applications.",
      "Understanding of Unity editor workflows and common game defects.",
      "Strong attention to detail and communication skills.",
      "Familiarity with Jira, Git, or test automation is an advantage.",
    ],
  },
];

const journey = [
  {
    number: "01",
    title: "Competency assessment",
    description:
      "Candidates are evaluated on professional skills and relevant experience through practical tasks and technical conversations.",
  },
  {
    number: "02",
    title: "Culture and teamwork",
    description:
      "We discuss career goals, communication, ownership, and how you can contribute to a supportive engineering culture.",
  },
  {
    number: "03",
    title: "Move forward",
    description:
      "Every teammate gets clear goals and a career roadmap with feedback, learning opportunities, and room to grow.",
  },
];

export default function CareersPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [location, setLocation] = useState("All");

  const departments = ["All", ...Array.from(new Set(jobs.map((job) => job.department)))];
  const locations = ["All", ...Array.from(new Set(jobs.map((job) => job.location)))];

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
        (department === "All" || job.department === department) &&
        (location === "All" || job.location === location)
      );
    });
  }, [search, department, location]);

  return (
    <main className="overflow-hidden pt-20">
      <section className="relative px-6 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:px-12">
        <div aria-hidden="true" className="absolute left-[8%] top-14 h-2 w-2 rounded-full bg-[#d94f45] sm:h-3 sm:w-3" />
        <div aria-hidden="true" className="absolute right-[12%] top-24 h-20 w-20 rounded-full border-[10px] border-amber-200/80 sm:h-28 sm:w-28" />
        <div aria-hidden="true" className="absolute right-[4%] bottom-8 h-52 w-52 rounded-full bg-gradient-to-br from-[#d94f45]/10 via-orange-200/10 to-transparent blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#b83d35]">Careers at Trustorcom</p>
            <h1 className="mt-5 text-5xl font-black leading-[0.98] tracking-[-0.055em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
              Build technology
              <span className="mt-2 block text-[#b83d35]">that improves play.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl dark:text-slate-300">
              Join a team of thoughtful engineers, artists, and creators building memorable games with Unity.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50/80 px-6 py-14 dark:border-white/[0.08] dark:bg-white/[0.02] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-start gap-8 lg:grid-cols-[0.35fr_0.65fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#b83d35]">Your journey</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl dark:text-white">
                A clear path from curiosity to contribution.
              </h2>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3 dark:border-white/10 dark:bg-white/10">
              {journey.map(({ number, title, description }) => (
                <article key={number} className="relative bg-white p-6 sm:min-h-72 dark:bg-slate-950">
                  <span className="text-5xl font-black text-amber-300">{number}</span>
                  <h3 className="mt-8 text-lg font-bold text-slate-950 dark:text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="open-positions" className="px-6 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.65fr_1.35fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#b83d35]">Find your role</p>
              <h2 id="open-positions" className="mt-4 text-4xl font-black tracking-[-0.045em] text-slate-950 sm:text-5xl dark:text-white">
                Open positions
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                {filteredJobs.length} of {jobs.length} positions
              </p>

              <div className="mt-8 space-y-4">
                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Search</span>
                  <span className="relative block">
                    <Search aria-hidden="true" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={search}
                      onChange={(event) => setSearch(event.target.value)}
                      placeholder="Role or keyword"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-950 outline-none transition focus:border-[#d94f45] focus:ring-2 focus:ring-[#d94f45]/15 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
                    />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Department</span>
                  <span className="relative block">
                    <select
                      value={department}
                      onChange={(event) => setDepartment(event.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-950 outline-none transition focus:border-[#d94f45] focus:ring-2 focus:ring-[#d94f45]/15 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                    >
                      {departments.map((item) => <option key={item}>{item}</option>)}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </span>
                </label>

                <label className="block">
                  <span className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">Location</span>
                  <span className="relative block">
                    <select
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      className="h-12 w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 pr-10 text-sm text-slate-950 outline-none transition focus:border-[#d94f45] focus:ring-2 focus:ring-[#d94f45]/15 dark:border-white/10 dark:bg-slate-950 dark:text-white"
                    >
                      {locations.map((item) => <option key={item}>{item}</option>)}
                    </select>
                    <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  </span>
                </label>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-white/10">
              {filteredJobs.map((job) => (
                <article key={job.id} id={job.id} className="border-b border-slate-200 py-7 dark:border-white/10">
                  <details className="group">
                    <summary className="cursor-pointer list-none rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f45]">
                      <div className="flex items-start justify-between gap-5">
                        <div>
                          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1.5"><BriefcaseBusiness aria-hidden="true" className="h-3.5 w-3.5" />{job.department}</span>
                            <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-3.5 w-3.5" />{job.location}</span>
                            <span className="inline-flex items-center gap-1.5"><Clock3 aria-hidden="true" className="h-3.5 w-3.5" />{job.type}</span>
                          </div>
                          <h3 className="text-xl font-black text-slate-950 sm:text-2xl dark:text-white">{job.title}</h3>
                          <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400">{job.summary}</p>
                        </div>
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c9473f] text-white shadow-[0_8px_24px_rgba(185,61,53,0.16)] transition-transform group-open:rotate-90">
                          <ArrowRight aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </div>
                    </summary>

                    <div className="pt-7">
                      <div className="grid gap-7 rounded-2xl bg-slate-50 p-6 sm:p-7 lg:grid-cols-2 dark:bg-white/[0.035]">
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
                            <Sparkles aria-hidden="true" className="h-4 w-4 text-[#c9473f]" />
                            What you will do
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {job.responsibilities.map((item) => (
                              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-950 dark:text-white">
                            <Target aria-hidden="true" className="h-4 w-4 text-[#c9473f]" />
                            What you bring
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {job.requirements.map((item) => (
                              <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#c9473f]" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <a
                        href={`mailto:careers@trustorcom.com?subject=${encodeURIComponent(`Application: ${job.title}`)}&body=${encodeURIComponent("Hello Trustorcom team,\n\nI would like to apply for this position.\n\nPortfolio / CV:\n")}`}
                        className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#c9473f] px-6 font-bold text-white shadow-[0_10px_30px_rgba(185,61,53,0.16)] transition hover:-translate-y-0.5 hover:bg-[#a93630] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d94f45] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
                      >
                        Apply now
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </details>
                </article>
              ))}

              {filteredJobs.length === 0 && (
                <div className="py-12 text-center">
                  <Users aria-hidden="true" className="mx-auto h-8 w-8 text-slate-300" />
                  <h3 className="mt-4 font-bold text-slate-950 dark:text-white">No matching positions</h3>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Try another keyword or department.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 px-6 py-16 dark:border-white/[0.08] sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-3xl bg-gradient-to-r from-amber-200 via-orange-200 to-amber-100 px-7 py-9 text-slate-950 shadow-[0_18px_50px_rgba(180,83,9,0.08)] sm:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em]">Did not find your role?</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Send us an open application.</h2>
          </div>
          <Link
            href="mailto:careers@trustorcom.com?subject=General%20application"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-slate-950 px-6 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#b83d35] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-200"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
