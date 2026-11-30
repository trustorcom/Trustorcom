"use client";
import Footer from "~/components/footer";
import Header from "~/components/header";

export default function LandingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="min-h-screen bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-gradient-to-br dark:from-gray-950 dark:via-gray-950 dark:to-gray-900 dark:text-white">
        <Header />
        <div>{children}</div>
        <Footer />
      </div>
    </div>
  );
}
