import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Gamepad2 } from "lucide-react";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";

type GameDetailsPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({ params }: GameDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug);

  return {
    title: game ? `${game.title} | Trustor Games` : "Game không tồn tại | Trustor Games",
    description: game?.description,
  };
}

export default async function GameDetailsPage({ params }: GameDetailsPageProps) {
  const { slug } = await params;
  const game = games.find((item) => item.slug === slug);

  if (!game) {
    notFound();
  }

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-6xl">
        <Link
          href="/games"
          className="mb-8 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:text-white dark:focus-visible:ring-cyan-200"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Tất cả game
        </Link>

        <GameArtwork visual={game.visual} number={game.number} ratio="hero" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600 dark:border-white/10 dark:text-slate-300">
                {game.genre}
              </span>
              <span className="rounded-full border border-orange-300/50 bg-orange-100/70 px-2.5 py-1 text-orange-900 dark:border-orange-200/15 dark:bg-orange-200/10 dark:text-orange-100">
                Nội dung mẫu
              </span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">{game.title}</h1>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-300">{game.tagline}</p>

            <section className="mt-10 border-t border-slate-200 pt-8 dark:border-white/10">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Giới thiệu</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{game.overview}</p>
            </section>

            <section className="mt-10">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">Điểm nổi bật</h2>
              <ul className="mt-5 space-y-3">
                {game.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-cyan-200/10 dark:text-cyan-200">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="h-fit rounded-3xl border border-slate-200 bg-white/80 p-6 dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-cyan-200/10 dark:text-cyan-200">
                <Gamepad2 aria-hidden="true" className="h-5 w-5" />
              </span>
              <h2 className="font-semibold text-slate-950 dark:text-white">Thông tin game</h2>
            </div>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Thể loại</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.genre}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Nền tảng dự kiến</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.platform}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">Trạng thái</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.status}</dd>
              </div>
            </dl>
            <p className="mt-6 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-500 dark:border-white/10 dark:text-slate-400">
              Thông tin trên là nội dung mẫu, chưa phải công bố chính thức.
            </p>
            <Link
              href="/games"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-cyan-200 dark:hover:text-white dark:focus-visible:ring-cyan-200"
            >
              Xem thêm game
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
