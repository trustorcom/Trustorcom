import Link from "next/link";
import { ArrowRight, Gamepad2 } from "lucide-react";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";

export default function GamesPage() {
  return (
    <main className="relative min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 max-w-3xl sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-200/70 bg-orange-100/70 px-3 py-1.5 text-sm font-medium text-orange-900 dark:border-orange-200/15 dark:bg-orange-200/10 dark:text-orange-100">
            <Gamepad2 aria-hidden="true" className="h-4 w-4" />
            <span>Trustor Games</span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            Thế giới game
            <span className="studio-gradient-text block">đang được mở ra.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Khám phá những dự án game của chúng tôi — từ ý tưởng ban đầu đến hành trình phát triển và trải nghiệm dành cho người chơi.
          </p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Lưu ý: Tên và nội dung các game bên dưới hiện là mẫu minh họa.
          </p>
        </header>

        <section aria-label="Danh sách game" className="grid gap-6 lg:grid-cols-2">
          {games.map((game) => (
            <article
              key={game.slug}
              className="group rounded-3xl border border-slate-200 bg-white/80 p-3 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 dark:border-white/10 dark:bg-white/[0.04] dark:hover:shadow-black/30"
            >
              <GameArtwork visual={game.visual} number={game.number} />
              <div className="px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600 dark:border-white/10 dark:text-slate-300">
                    {game.genre}
                  </span>
                  <span className="rounded-full border border-orange-300/50 bg-orange-100/70 px-2.5 py-1 text-orange-900 dark:border-orange-200/15 dark:bg-orange-200/10 dark:text-orange-100">
                    Nội dung mẫu
                  </span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{game.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{game.description}</p>
                <Link
                  href={`/games/${game.slug}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-semibold text-slate-900 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-white dark:hover:text-cyan-200 dark:focus-visible:ring-cyan-200"
                >
                  Khám phá game
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
