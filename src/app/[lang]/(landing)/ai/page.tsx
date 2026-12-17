import type { Metadata } from "next";
import { BrainCircuit } from "lucide-react";
import TechnologyCategoryPage from "~/components/technology-category-page";
import { isLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "AI Products | Trustorcom",
  description: "Explore Trustorcom's AI concepts and products for creative work and player experiences.",
};

const copy = {
  en: { description: "Explore thoughtful AI concepts that support creativity, useful workflows, and better game experiences.", title: "AI that helps ideas take shape.", sectionTitle: "AI products and explorations" },
  vi: { description: "Khám phá các ý tưởng AI thiết thực hỗ trợ sáng tạo, quy trình làm việc và trải nghiệm chơi tốt hơn.", title: "AI giúp ý tưởng thành hình.", sectionTitle: "Sản phẩm và khám phá AI" },
  ja: { description: "創造性、役立つワークフロー、より良いゲーム体験を支えるAIのアイデアを探ります。", title: "アイデアを形にするAI。", sectionTitle: "AI製品と探求" },
  ko: { description: "창의성, 유용한 작업 흐름, 더 나은 게임 경험을 돕는 AI 아이디어를 살펴보세요.", title: "아이디어를 구체화하는 AI.", sectionTitle: "AI 제품과 탐구" },
} as const;

export default async function AIPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = copy[locale];

  return (
    <TechnologyCategoryPage
      category="AI"
      description={t.description}
      icon={BrainCircuit}
      title={t.title}
      sectionTitle={t.sectionTitle}
      locale={locale}
    />
  );
}
