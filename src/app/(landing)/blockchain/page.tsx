import type { Metadata } from "next";
import { Blocks } from "lucide-react";
import TechnologyCategoryPage from "~/components/technology-category-page";

export const metadata: Metadata = {
  title: "Blockchain Products | Trustorcom",
  description: "Explore Trustorcom's blockchain concepts for transparent and verifiable digital experiences.",
};

export default function BlockchainPage() {
  return (
    <TechnologyCategoryPage
      category="Blockchain"
      description="Explore concepts using transparent records and verification to support more trustworthy digital experiences."
      icon={Blocks}
      title="Building trust into digital experiences."
      sectionTitle="Blockchain products and explorations"
    />
  );
}
