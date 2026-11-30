import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Blocks, BrainCircuit, Gamepad2, Globe2, Sparkles, Users } from "lucide-react";
import { images } from "~/public/images";

export const metadata: Metadata = {
  title: "Products | Trustorcom",
  description: "Explore the games and interactive experiences created by Trustorcom.",
};

const products = [
  {
    title: "Trustor Adventures",
    status: "In development",
    category: "Casual adventure",
    platform: "Mobile",
    image: images.landing01,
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
    image: images.landing02,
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
    image: images.landing03,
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
  },
  {
    id: "ai",
    title: "AI",
    description: "Practical AI experiences that help people create and work smarter.",
    icon: BrainCircuit,
  },
  {
    id: "blockchain",
    title: "Blockchain",
    description: "Trust-focused products for transparent digital experiences.",
    icon: Blocks,
  },
];

const technologyProducts = [
  {
    category: "AI",
    title: "Creative Assistant",
    status: "Exploring",
    description: "A concept assistant for turning ideas into clear prompts, plans, and reusable creative content.",
    highlights: ["Creative workflows", "Content assistance", "Human-first design"],
  },
  {
    category: "AI",
    title: "Player Insights",
    status: "Exploring",
    description: "A concept platform for understanding player behavior and improving game experiences responsibly.",
    highlights: ["Behavioral insights", "Player feedback", "Privacy by design"],
  },
  {
    category: "Blockchain",
    title: "Trust Ledger",
    status: "Concept",
    description: "A transparent records and verification concept for collaboration, assets, and digital ownership.",
    highlights: ["Verifiable records", "Digital ownership", "Clear audit trail"],
  },
];

export default function ProductsPage() {
  return (
    <main className="relative overflow-hidden pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.13),transparent_65%),radial-gradient(ellipse_at_70%_20%,rgba(139,92,246,0.13),transparent_45%)]" />

      <section className="px-6 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-violet-500" />
              Our products
            </span>
            <h1 className="mt-7 text-[clamp(3.2rem,7vw,6.2rem)] font-semibold leading-[0.94] tracking-[-0.065em] text-slate-950 dark:text-white">
              Experiences built
              <span className="studio-gradient-text mt-2 block">for memorable play.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
              Discover games and technology products across AI, blockchain, and interactive experiences.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Product categories" className="px-6 pb-12 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {categories.map(({ id, title, description, icon: Icon }) => (
            <Link
              key={id}
              href={id === "games" ? "/games" : `#${id}`}
              className="group rounded-3xl border border-slate-200 bg-white/75 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl dark:border-white/[0.09] dark:bg-slate-900/55 dark:hover:border-white/20"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.05]">
                <Icon aria-hidden="true" className="h-5 w-5 text-violet-700 dark:text-violet-200" />
              </span>
              <h2 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="games" aria-labelledby="product-list-heading" className="scroll-mt-28 border-t border-slate-200 px-6 py-16 dark:border-white/[0.08] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 dark:text-cyan-200">The collection</span>
              <h2 id="product-list-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                Games in the making
              </h2>
            </div>
            <p className="hidden text-sm text-slate-500 dark:text-slate-400 sm:block">{products.length} projects</p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {products.map((product, index) => (
              <article
                key={product.title}
                className={`group overflow-hidden rounded-[2rem] border border-slate-200 bg-white/75 shadow-xl shadow-slate-900/5 transition duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-2xl dark:border-white/[0.09] dark:bg-slate-900/55 dark:shadow-black/10 dark:hover:border-white/20 ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div className={`grid ${index === 0 ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
                  <div className="relative min-h-64 overflow-hidden sm:min-h-80">
                    <Image
                      src={product.image}
                      alt={`${product.title} visual concept`}
                      fill
                      sizes={index === 0 ? "(max-width: 1024px) 100vw, 58vw" : "(max-width: 1024px) 100vw, 50vw"}
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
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
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-700 dark:text-orange-200">{product.category}</p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-3xl">{product.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">{product.description}</p>
                    <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                      {product.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                      <Link
                        href="/careers"
                        className="group/link inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:border-white/30 dark:hover:bg-white/[0.08] dark:focus-visible:ring-cyan-200"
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

      <section id="ai" aria-labelledby="ai-products-heading" className="scroll-mt-28 border-t border-slate-200 px-6 py-16 dark:border-white/[0.08] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-800 dark:text-violet-200">AI</span>
            <h2 id="ai-products-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              Intelligent experiences
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {technologyProducts.filter((product) => product.category === "AI").map((product) => (
              <article key={product.title} className="rounded-[2rem] border border-slate-200 bg-white/75 p-7 dark:border-white/[0.09] dark:bg-slate-900/55 sm:p-8">
                <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-800 dark:border-violet-300/15 dark:bg-violet-300/10 dark:text-violet-200">
                  {product.status}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950 dark:text-white">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{product.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blockchain" aria-labelledby="blockchain-products-heading" className="scroll-mt-28 border-t border-slate-200 px-6 py-16 dark:border-white/[0.08] sm:px-8 sm:py-20 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-800 dark:text-cyan-200">Blockchain</span>
            <h2 id="blockchain-products-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
              Transparent digital products
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {technologyProducts.filter((product) => product.category === "Blockchain").map((product) => (
              <article key={product.title} className="rounded-[2rem] border border-slate-200 bg-white/75 p-7 dark:border-white/[0.09] dark:bg-slate-900/55 sm:p-8">
                <span className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-800 dark:border-cyan-300/15 dark:bg-cyan-300/10 dark:text-cyan-200">
                  {product.status}
                </span>
                <h3 className="mt-5 text-2xl font-semibold text-slate-950 dark:text-white">{product.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{product.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {product.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="product-principles-heading" className="px-6 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="studio-banner rounded-[2rem] border border-slate-200 px-7 py-10 sm:px-10 sm:py-12 dark:border-white/10">
            <div className="mb-9 max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-800 dark:text-violet-200">Our product promise</span>
              <h2 id="product-principles-heading" className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                A shared standard behind every experience.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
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
