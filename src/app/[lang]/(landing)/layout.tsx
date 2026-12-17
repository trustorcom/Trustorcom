import Footer from "~/components/footer";
import Header from "~/components/header";
import { getDictionary } from "~/i18n/get-dictionary";
import { isLocale, type Locale } from "~/i18n/config";
import { notFound } from "next/navigation";

export default async function LandingLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="relative min-h-screen overflow-x-clip bg-[radial-gradient(1200px_700px_at_10%_-10%,rgba(196,181,253,0.28),transparent_55%),radial-gradient(900px_500px_at_90%_0%,rgba(165,243,252,0.22),transparent_55%),linear-gradient(180deg,#f8faff_0%,#f5f7ff_45%,#f8fafc_100%)] text-slate-900 transition-colors duration-300 dark:bg-[radial-gradient(900px_500px_at_15%_-5%,rgba(124,58,237,0.22),transparent_55%),radial-gradient(800px_500px_at_85%_5%,rgba(34,211,238,0.12),transparent_55%),linear-gradient(180deg,#0f1224_0%,#12162b_45%,#0f1324_100%)] dark:text-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 studio-grid opacity-40 dark:opacity-30" />
        <Header locale={locale} dict={dict} />
        <div className="relative">{children}</div>
        <Footer locale={locale} dict={dict} />
      </div>
    </div>
  );
}