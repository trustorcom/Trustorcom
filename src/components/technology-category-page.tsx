import Link from "next/link";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TechnologyCategory } from "~/databases/technology-products";
import { technologyProducts } from "~/databases/technology-products";
import { withLocale, type Locale } from "~/i18n/config";

type TechnologyCategoryPageProps = {
  category: TechnologyCategory;
  description: string;
  icon: LucideIcon;
  title: string;
  sectionTitle: string;
  locale?: Locale;
};

const categoryStyles = {
  AI: {
    icon: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-300/15 dark:bg-violet-300/10 dark:text-violet-200",
    status: "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-300/15 dark:bg-violet-300/10 dark:text-violet-200",
    marker: "bg-violet-500",
    eyebrow: "text-violet-800 dark:text-violet-200",
  },
  Blockchain: {
    icon: "border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-300/15 dark:bg-cyan-300/10 dark:text-violet-200",
    status: "border-cyan-200 bg-cyan-50 text-cyan-800 dark:border-cyan-300/15 dark:bg-cyan-300/10 dark:text-violet-200",
    marker: "bg-cyan-500",
    eyebrow: "text-violet-700 dark:text-violet-200",
  },
} satisfies Record<TechnologyCategory, Record<string, string>>;

export default function TechnologyCategoryPage({
  category,
  description,
  icon: Icon,
  title,
  sectionTitle,
  locale = "en",
}: TechnologyCategoryPageProps) {
  const styles = categoryStyles[category];
  const products = technologyProducts.filter((product) => product.category === category);
  const labels =
    locale === "vi"
      ? { all: "Tất cả sản phẩm", portfolio: "danh mục", project: "dự án", projects: "dự án", note: "Các dự án trình bày là ý tưởng hoặc khám phá; chi tiết có thể thay đổi trong quá trình phát triển.", explore: "Khám phá tất cả sản phẩm" }
      : locale === "ja"
        ? { all: "すべての製品", portfolio: "ポートフォリオ", project: "プロジェクト", projects: "プロジェクト", note: "掲載されているプロジェクトはコンセプトまたは探求であり、詳細は開発中に変更される可能性があります。", explore: "すべての製品を見る" }
        : locale === "ko"
          ? { all: "모든 제품", portfolio: "포트폴리오", project: "프로젝트", projects: "프로젝트", note: "표시된 프로젝트는 콘셉트 또는 탐구이며 개발 과정에서 세부 사항이 변경될 수 있습니다.", explore: "모든 제품 보기" }
          : { all: "All products", portfolio: "portfolio", project: "project", projects: "projects", note: "Projects shown are concepts or explorations; details may change as they develop.", explore: "Explore all products" };

  return (
    <main className="relative min-h-screen overflow-hidden px-6 pb-24 pt-32 sm:px-8 sm:pt-40 lg:px-12">
      <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_at_top,rgba(34,211,238,0.12),transparent_65%),radial-gradient(ellipse_at_70%_20%,rgba(139,92,246,0.12),transparent_45%)]" />

      <div className="mx-auto max-w-7xl">
        <Link
          href={withLocale(locale, "/products")}
          className="mb-9 inline-flex items-center gap-2 rounded-full px-1 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-slate-300 dark:hover:text-white dark:focus-visible:ring-violet-300"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {labels.all}
        </Link>

        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300">
            <Icon aria-hidden="true" className={`h-4 w-4 ${styles.eyebrow}`} />
            {category}
          </span>
          <h1 className="mt-7 text-4xl font-semibold leading-tight tracking-[-0.05em] text-slate-950 dark:text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">{description}</p>
        </header>

        <section aria-labelledby="category-products-heading" className="mt-16 border-t border-slate-200 pt-10 dark:border-white/[0.08] sm:mt-20 sm:pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className={`text-xs font-semibold uppercase tracking-[0.24em] ${styles.eyebrow}`}>{category} {labels.portfolio}</span>
              <h2 id="category-products-heading" className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-slate-950 dark:text-white sm:text-4xl">
                {sectionTitle}
              </h2>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{products.length} {labels[products.length === 1 ? "project" : "projects"]}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {products.map((product) => (
              <article
                key={product.title}
                className="group overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/78 backdrop-blur-sm shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/[0.09] dark:bg-slate-900/55 dark:hover:shadow-black/20"
              >
                <div className="relative aspect-[16/7] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={`${product.title} concept visual`}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
                  <span className={`absolute left-5 top-5 inline-flex rounded-full border px-3 py-1.5 text-xs font-semibold backdrop-blur ${styles.status}`}>{product.status}</span>
                </div>
                <div className="p-7 sm:p-8">
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">{product.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-400">{product.description}</p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {product.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                        <span aria-hidden="true" className={`h-1.5 w-1.5 shrink-0 rounded-full ${styles.marker}`} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-sm leading-6 text-slate-500 dark:text-slate-400">
            {labels.note}
          </p>
        </section>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href={withLocale(locale, "/products")}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:from-violet-300 dark:to-cyan-300 dark:text-slate-950 dark:focus-visible:ring-violet-300 dark:focus-visible:ring-offset-slate-950"
          >
            {labels.explore}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
