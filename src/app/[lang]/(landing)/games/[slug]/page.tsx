import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Gamepad2 } from "lucide-react";
import GameArtwork from "~/components/game-artwork";
import { games } from "~/databases/games";
import { isLocale, withLocale, type Locale } from "~/i18n/config";

type GameDetailsPageProps = {
  params: Promise<{ lang: string; slug: string }>;
};

const copy = {
  en: { notFound: "Game not found | Trustor Games", back: "All games", sample: "Sample concept", intro: "Overview", highlights: "Highlights", info: "Game info", genre: "Genre", platform: "Planned platform", status: "Status", note: "This information is a sample concept, not an official announcement.", more: "See more games" },
  vi: { notFound: "Game không tồn tại | Trustor Games", back: "Tất cả game", sample: "Nội dung mẫu", intro: "Giới thiệu", highlights: "Điểm nổi bật", info: "Thông tin game", genre: "Thể loại", platform: "Nền tảng dự kiến", status: "Trạng thái", note: "Thông tin trên là nội dung mẫu, chưa phải công bố chính thức.", more: "Xem thêm game" },
  ja: { notFound: "ゲームが見つかりません | Trustor Games", back: "すべてのゲーム", sample: "サンプル", intro: "概要", highlights: "ハイライト", info: "ゲーム情報", genre: "ジャンル", platform: "予定プラットフォーム", status: "ステータス", note: "この情報はサンプルコンセプトであり、正式発表ではありません。", more: "他のゲームを見る" },
  ko: { notFound: "게임을 찾을 수 없음 | Trustor Games", back: "모든 게임", sample: "샘플 콘셉트", intro: "소개", highlights: "주요 특징", info: "게임 정보", genre: "장르", platform: "예정 플랫폼", status: "상태", note: "이 정보는 샘플 콘셉트이며 공식 발표가 아닙니다.", more: "더 많은 게임 보기" },
} as const;

export function generateStaticParams() {
  return (["en", "vi", "ja", "ko"] as const).flatMap((lang) => games.map((game) => ({ lang, slug: game.slug })));
}

export async function generateMetadata({ params }: GameDetailsPageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isLocale(lang) ? lang : "en";
  const t = copy[locale];
  const game = games.find((item) => item.slug === slug);
  return {
    title: game ? `${game.title} | Trustor Games` : t.notFound,
    description: game?.description,
  };
}

export default async function GameDetailsPage({ params }: GameDetailsPageProps) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = copy[locale];
  const game = games.find((item) => item.slug === slug);
  if (!game) notFound();

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-32 sm:px-6 sm:pt-40">
      <div className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute left-[-6rem] top-24 -z-10 h-72 w-72 rounded-full bg-violet-400/15 blur-3xl" />
      <div className="mx-auto max-w-6xl">
        <Link
          href={withLocale(locale, "/games")}
          className="mb-8 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:text-violet-200 dark:focus-visible:ring-violet-300"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {t.back}
        </Link>

        <GameArtwork visual={game.visual} number={game.number} ratio="hero" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <article>
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs font-medium">
              <span className="rounded-full border border-slate-200 bg-white/70 px-2.5 py-1 text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300">{game.genre}</span>
              <span className="rounded-full border border-violet-300/40 bg-violet-50 px-2.5 py-1 text-violet-800 dark:border-violet-200/15 dark:bg-violet-200/10 dark:text-violet-100">{t.sample}</span>
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-6xl">{game.title}</h1>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-300">{game.tagline}</p>

            <section className="mt-10 border-t border-violet-200/40 pt-8 dark:border-white/10">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{t.intro}</h2>
              <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">{game.overview}</p>
            </section>

            <section className="mt-10">
              <h2 className="text-xl font-semibold text-slate-950 dark:text-white">{t.highlights}</h2>
              <ul className="mt-5 space-y-3">
                {game.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-100 text-violet-700 dark:bg-violet-300/10 dark:text-violet-200">
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          <aside className="h-fit rounded-3xl border border-slate-200/80 bg-white/80 p-6 shadow-[0_10px_35px_rgba(15,23,42,0.05)] backdrop-blur-sm dark:border-white/10 dark:bg-white/[0.04]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-300/10 dark:text-violet-200">
                <Gamepad2 aria-hidden="true" className="h-5 w-5" />
              </span>
              <h2 className="font-semibold text-slate-950 dark:text-white">{t.info}</h2>
            </div>
            <dl className="mt-6 space-y-5">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.genre}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.genre}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.platform}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.platform}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.status}</dt>
                <dd className="mt-1 text-sm font-medium text-slate-900 dark:text-slate-100">{game.status}</dd>
              </div>
            </dl>
            <p className="mt-6 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-500 dark:border-white/10 dark:text-slate-400">{t.note}</p>
            <Link
              href={withLocale(locale, "/games")}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:text-violet-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-violet-200 dark:hover:text-white dark:focus-visible:ring-violet-300"
            >
              {t.more}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}
