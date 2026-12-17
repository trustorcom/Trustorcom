import Project from "~/components/project";
import Title from "~/components/title";
import { projects } from "~/databases/projects";
import { isLocale, withLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

const copy = {
  en: { title: "Trustor Studio Projects", description: "Insights, updates, and stories from the Trustorcom studio. Explore our journey building meaningful digital experiences.", author: "Admin", locale: "en-US" },
  vi: { title: "Dự án Trustor Studio", description: "Góc nhìn, cập nhật và câu chuyện từ Trustorcom. Khám phá hành trình xây dựng những trải nghiệm số có ý nghĩa.", author: "Quản trị viên", locale: "vi-VN" },
  ja: { title: "Trustor Studio プロジェクト", description: "Trustorcom スタジオからの洞察、更新、ストーリー。意味のあるデジタル体験を作る旅をご覧ください。", author: "管理者", locale: "ja-JP" },
  ko: { title: "Trustor Studio 프로젝트", description: "Trustorcom 스튜디오의 통찰, 소식, 이야기. 의미 있는 디지털 경험을 만드는 여정을 살펴보세요.", author: "관리자", locale: "ko-KR" },
} as const;

export default async function ProjectPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = copy[locale];

  return (
    <main className="relative min-h-screen pt-20">
      <div aria-hidden="true" className="studio-grid pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <Title title={t.title} description={t.description} />
        <section className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <Project
              key={project.id}
              image={project.image}
              action={project.action}
              title={project.title}
              author={project.author || t.author}
              slug={project.slug || String(project.id)}
              locale={locale}
              datetime={new Date(project.date).toLocaleDateString(t.locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            />
          ))}
        </section>
      </div>
    </main>
  );
}
