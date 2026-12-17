import type { Metadata } from "next";
import CareersContent from "./careers-content";
import { isLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Careers | Trustorcom",
  description: "Explore open roles and build thoughtful game experiences with Trustorcom.",
};

export default async function CareersPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <CareersContent locale={lang as Locale} />;
}
