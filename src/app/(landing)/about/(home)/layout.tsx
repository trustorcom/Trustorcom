import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "About | Trustorcom",
  description: "Meet Trustorcom: a game company bringing play, technology, storytelling, and community together.",
};

export default function AboutLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
