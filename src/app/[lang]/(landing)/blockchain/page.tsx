import type { Metadata } from "next";
import { Blocks } from "lucide-react";
import TechnologyCategoryPage from "~/components/technology-category-page";
import { isLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Blockchain Products | Trustorcom",
  description: "Explore Trustorcom's blockchain concepts for transparent and verifiable digital experiences.",
};

const copy = {
  en: { description: "Explore concepts using transparent records and verification to support more trustworthy digital experiences.", title: "Building trust into digital experiences.", sectionTitle: "Blockchain products and explorations" },
  vi: { description: "Khám phá các ý tưởng dùng hồ sơ minh bạch và xác thực để tạo trải nghiệm số đáng tin hơn.", title: "Xây dựng niềm tin vào trải nghiệm số.", sectionTitle: "Sản phẩm và khám phá blockchain" },
  ja: { description: "透明な記録と検証を活用し、より信頼できるデジタル体験を支えるアイデアを探ります。", title: "デジタル体験に信頼を組み込む。", sectionTitle: "ブロックチェーン製品と探求" },
  ko: { description: "투명한 기록과 검증을 활용해 더 신뢰할 수 있는 디지털 경험을 지원하는 아이디어를 살펴보세요.", title: "디지털 경험에 신뢰를 담다.", sectionTitle: "블록체인 제품과 탐구" },
} as const;

export default async function BlockchainPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const t = copy[locale];

  return (
    <TechnologyCategoryPage
      category="Blockchain"
      description={t.description}
      icon={Blocks}
      title={t.title}
      sectionTitle={t.sectionTitle}
      locale={locale}
    />
  );
}
