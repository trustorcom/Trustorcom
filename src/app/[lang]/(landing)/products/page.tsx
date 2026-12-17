import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Blocks, BrainCircuit, Gamepad2, Globe2, Sparkles, Users } from "lucide-react";
import { images } from "~/public/images";
import { isLocale, withLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Products | Trustorcom",
  description: "Explore Trustorcom's game, AI, and blockchain product collections.",
};

const products = [
  {
    title: "Trustor Adventures",
    status: "In development",
    category: "Casual adventure",
    platform: "Mobile",
    image: images.controller,
    description:
      "A colorful exploration game about curiosity, small discoveries, and the friendships formed along the way.",
    highlights: ["Easy to learn", "Hand-crafted worlds", "Short, rewarding sessions"],
    accent: "from-orange-300/20 to-violet-400/10",
  },
  {
    title: "Together Worlds",
    status: "Prototype",
    category: "Social experience",
    platform: "PC & Mobile",
    image: images.gaming,
    description:
      "A shared digital playground where players express themselves, complete gentle challenges, and build memorable moments together.",
    highlights: ["Co-op activities", "Creative expression", "Player communities"],
    accent: "from-cyan-300/20 to-violet-400/10",
  },
  {
    title: "Pocket Realm",
    status: "Concept",
    category: "Strategy & collection",
    platform: "Mobile",
    image: images.galaxy,
    description:
      "A compact strategy experience built around collecting companions, thoughtful choices, and discovering new regions.",
    highlights: ["Turn-based strategy", "Collection", "Accessible progression"],
    accent: "from-violet-300/20 to-fuchsia-400/10",
  },
];

const principles = [
  {
    icon: Gamepad2,
    title: "Made to play",
    description: "Clear controls, satisfying feedback, and a core loop that stays understandable.",
  },
  {
    icon: Users,
    title: "Made to share",
    description: "Friendly systems that help players connect, collaborate, and create stories together.",
  },
  {
    icon: Globe2,
    title: "Made for everyone",
    description: "Accessible choices and thoughtful design for players across ages and abilities.",
  },
];

const categories = [
  {
    id: "games",
    title: "Games",
    description: "Playable worlds designed around imagination and connection.",
    icon: Gamepad2,
    image: images.controller,
    label: "Play & imagination",
  },
  {
    id: "ai",
    title: "AI",
    description: "Practical AI experiences that help people create and work smarter.",
    icon: BrainCircuit,
    image: images.aiAbstract,
    label: "Create & assist",
  },
  {
    id: "blockchain",
    title: "Blockchain",
    description: "Trust-focused products for transparent digital experiences.",
    icon: Blocks,
    image: images.blockchain,
    label: "Verify & own",
  },
];

export default async function ProductsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[44rem] bg-[radial-gradient(ellipse_at_75%_10%,rgba(139,92,246,0.16),transparent_42%),radial-gradient(ellipse_at_20%_25%,rgba(34,211,238,0.12),transparent_38%)]" />
      <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[48rem] opacity-50" />

      <section className="px-6 pb-14 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.82fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/78 backdrop-blur-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-violet-500" />
              The product studio
            </span>
            <h1 className="mt-7 max-w-3xl text-[clamp(3.5rem,8vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-slate-950 dark:text-white">
              Ideas become
              <span className="studio-gradient-text mt-3 block pb-2">worlds.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
              Discover playful experiences, practical AI concepts, and trust-focused blockchain explorations made at Trustorcom.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="#games"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 hover:shadow-violet-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:from-violet-300 dark:to-cyan-300 dark:text-slate-950 dark:shadow-black/20 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
              >
                Explore our work
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href={withLocale(locale, "/careers")}
                className="inline-flex min-h-12 items-center rounded-full border border-slate-300 bg-white/70 px-6 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-violet-300"
              >
                Join the journey
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="relative ml-auto aspect-[5/4] max-w-[34rem] overflow-hidden rounded-[2.25rem] border border-slate-200/80 bg-slate-100 shadow-[0_35px_100px_rgba(15,23,42,0.16)] dark:border-white/10 dark:bg-slate-900 dark:shadow-[0_35px_100px_rgba(0,0,0,0.38)]">
              <Image
                src={images.gaming}
                alt="A colorful concept artwork representing Trustorcom products"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-white/5" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div className="rounded-2xl border border-white/20 bg-slate-950/55 px-4 py-3 text-white backdrop-blur-md">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65">Building</p>
                  <p className="mt-1 text-sm font-semibold">Playful digital futures</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md">
                  <Sparkles aria-hidden="true" className="h-5 w-5" />
                </span>
              </div>
            </div>
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 h-28 w-28 rounded-full bg-cyan-300/25 blur-3xl dark:bg-cyan-400/10" />
          </div>
        </div>
      </section>

      <section aria-label="Product categories" className="px-6 pb-16 sm:px-8 sm:pb-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/78 backdrop-blur-sm shadow-sm md:grid-cols-3 dark:border-white/[0.09] dark:bg-slate-900/55">
            {categories.map(({ id, title, description, icon: Icon, label }, index) => (
              <Link
                key={id}
                href={withLocale(locale, `/${id}`)}
                className={`group relative p-6 transition-colors hover:bg-slate-50 focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-500 sm:p-8 dark:hover:bg-white/[0.04] dark:focus-visible:ring-violet-300 ${
                  index < 2 ? "border-b border-slate-200 md:border-b-0 md:border-r dark:border-white/[0.09]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-violet-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-violet-200">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <ArrowRight aria-hidden="true" className="h-5 w-5 text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-violet-600 dark:text-slate-600 dark:group-hover:text-cyan-200" />
                </div>
                <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500">{label}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{title}</h2>
                <p className="mt-3 max-w-xs text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="games" aria-labelledby="product-list-heading" className="scroll-mt-28 border-t border-slate-200 px-6 py-16 dark:border-white/[0.08] sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-700 dark:text-violet-200">Featured concepts</span>
              <h2 id="product-list-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
                Games in the making
              </h2>
            </div>
            <p className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 sm:block dark:border-white/10 dark:text-slate-400">
              {products.length} concepts
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {products.map((product, index) => (
              <article
                key={product.title}
                className={`group overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 backdrop-blur-sm shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)] dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-black/10 dark:hover:border-white/20 ${
                  index === 0 ? "lg:col-span-7" : index === 1 ? "lg:col-span-5" : "lg:col-span-12"
                }`}
              >
                <div className={`grid ${
                  index === 0
                    ? "xl:grid-cols-[1.08fr_0.92fr]"
                    : index === 2
                      ? "lg:grid-cols-[0.72fr_1.28fr]"
                      : ""
                }`}>
                  <div className={`relative overflow-hidden ${
                    index === 0
                      ? "min-h-72 sm:min-h-80"
                      : index === 2
                        ? "min-h-72 sm:min-h-80"
                        : "aspect-[16/10]"
                  }`}>
                    <Image
                      src={product.image}
                      alt={`${product.title} visual concept`}
                      fill
                      sizes={index === 0 ? "(max-width: 1280px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 42vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <div aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br ${product.accent} mix-blend-multiply dark:opacity-60`} />
                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      <span className="rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
                        {product.status}
                      </span>
                      <span className="rounded-full border border-white/20 bg-slate-950/70 px-3 py-1.5 text-xs text-white backdrop-blur">
                        {product.platform}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col p-7 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-200">{product.category}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{product.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">{product.description}</p>
                    <ul className="mt-6 grid gap-2">
                      {product.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Link
                        href={withLocale(locale, "/careers")}
                        className="group/link inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-violet-300"
                      >
                        Help build this
                        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="product-principles-heading" className="px-6 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="studio-banner relative overflow-hidden rounded-[2.25rem] border border-slate-200 px-7 py-10 sm:px-10 sm:py-12 dark:border-white/10">
            <div aria-hidden="true" className="absolute right-0 top-0 h-64 w-64 rounded-full bg-violet-300/15 blur-3xl dark:bg-violet-400/10" />
            <div className="relative mb-9 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-800 dark:text-violet-200">Our product promise</span>
              <h2 id="product-principles-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-5xl">
                Every experience starts with people.
              </h2>
            </div>
            <div className="relative grid gap-4 md:grid-cols-3">
              {principles.map(({ icon: Icon, title, description }) => (
                <article key={title} className="rounded-3xl border border-slate-200/80 bg-white/60 p-6 dark:border-white/[0.08] dark:bg-white/[0.035]">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.05]">
                    <Icon aria-hidden="true" className="h-5 w-5 text-violet-700 dark:text-violet-200" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-950 dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
