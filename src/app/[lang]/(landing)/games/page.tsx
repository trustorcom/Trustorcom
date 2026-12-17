import Link from "next/link";
import { ArrowRight, Gamepad2 } from "lucide-react";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";
import { isLocale, withLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

const copy = {
  en: { badge: "Trustor Games", titleA: "Game worlds", titleB: "coming to life.", lead: "Explore our game projects — from early ideas to development journeys and experiences built for players.", note: "Note: Game names and content below are currently sample concepts.", section: "Game list", sample: "Sample concept", cta: "Discover game" },
  vi: { badge: "Trustor Games", titleA: "Thế giới game", titleB: "đang được mở ra.", lead: "Khám phá những dự án game của chúng tôi — từ ý tưởng ban đầu đến hành trình phát triển và trải nghiệm dành cho người chơi.", note: "Lưu ý: Tên và nội dung các game bên dưới hiện là mẫu minh họa.", section: "Danh sách game", sample: "Nội dung mẫu", cta: "Khám phá game" },
  ja: { badge: "Trustor Games", titleA: "ゲームの世界が", titleB: "動き出します。", lead: "初期アイデアから開発の旅、そしてプレイヤーのための体験まで。私たちのゲームプロジェクトをご覧ください。", note: "注: 以下のゲーム名と内容は現在サンプルコンセプトです。", section: "ゲーム一覧", sample: "サンプル", cta: "ゲームを見る" },
  ko: { badge: "Trustor Games", titleA: "게임 세계가", titleB: "펼쳐지고 있습니다.", lead: "초기 아이디어부터 개발 여정, 플레이어를 위한 경험까지 — 우리의 게임 프로젝트를 살펴보세요.", note: "참고: 아래 게임 이름과 내용은 현재 샘플 콘셉트입니다.", section: "게임 목록", sample: "샘플 콘셉트", cta: "게임 보기" },
} as const;

export default async function GamesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = copy[locale];

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-8rem] top-24 -z-10 h-72 w-72 rounded-full bg-violet-400/15 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <header className="mb-14 max-w-3xl sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/80 px-3.5 py-1.5 text-sm font-medium text-violet-900 shadow-sm backdrop-blur dark:border-violet-200/15 dark:bg-violet-200/10 dark:text-violet-100">
            <Gamepad2 aria-hidden="true" className="h-4 w-4" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">
            {t.titleA}
            <span className="studio-gradient-text block">{t.titleB}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{t.lead}</p>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t.note}</p>
        </header>

        <section aria-label={t.section} className="grid gap-6 lg:grid-cols-2">
          {games.map((game) => (
            <article key={game.slug} className="group rounded-3xl border border-slate-200/80 bg-white/80 p-3 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-violet-300/60 hover:shadow-[0_24px_60px_rgba(79,70,229,0.12)] dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-violet-300/20">
              <GameArtwork visual={game.visual} number={game.number} />
              <div className="px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium">
                  <span className="rounded-full border border-slate-200 px-2.5 py-1 text-slate-600 dark:border-white/10 dark:text-slate-300">{game.genre}</span>
                  <span className="rounded-full border border-violet-300/40 bg-violet-50 px-2.5 py-1 text-violet-800 dark:border-violet-200/15 dark:bg-violet-200/10 dark:text-violet-100">{t.sample}</span>
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{game.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{game.description}</p>
                <Link href={withLocale(locale, `/games/${game.slug}`)} className="mt-5 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-semibold text-violet-700 transition-colors hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-violet-200 dark:hover:text-white dark:focus-visible:ring-violet-300">
                  {t.cta}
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
