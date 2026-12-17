import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HomePage from "./home-page";
import { getDictionary } from "~/i18n/get-dictionary";
import { isLocale, type Locale } from "~/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang as Locale);
  return { title: dict.meta.title, description: dict.meta.description };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  return <HomePage locale={locale} dict={dict} />;
}