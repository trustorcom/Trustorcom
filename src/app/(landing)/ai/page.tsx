import type { Metadata } from "next";
import { BrainCircuit } from "lucide-react";
import TechnologyCategoryPage from "~/components/technology-category-page";

export const metadata: Metadata = {
  title: "AI Products | Trustorcom",
  description: "Explore Trustorcom's AI concepts and products for creative work and player experiences.",
};

export default function AIPage() {
  return (
    <TechnologyCategoryPage
      category="AI"
      description="Explore thoughtful AI concepts that support creativity, useful workflows, and better game experiences."
      icon={BrainCircuit}
      title="AI that helps ideas take shape."
      sectionTitle="AI products and explorations"
    />
  );
}
