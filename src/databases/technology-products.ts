export type TechnologyCategory = "AI" | "Blockchain";

export type TechnologyProduct = {
  category: TechnologyCategory;
  title: string;
  status: string;
  description: string;
  highlights: string[];
  image: "landing02" | "landing03" | "landing04";
};

export const technologyProducts: TechnologyProduct[] = [
  {
    category: "AI",
    title: "Creative Assistant",
    status: "Exploring",
    description: "A concept assistant for turning ideas into clear prompts, plans, and reusable creative content.",
    highlights: ["Creative workflows", "Content assistance", "Human-first design"],
    image: "landing02",
  },
  {
    category: "AI",
    title: "Player Insights",
    status: "Exploring",
    description: "A concept platform for understanding player behavior and improving game experiences responsibly.",
    highlights: ["Behavioral insights", "Player feedback", "Privacy by design"],
    image: "landing04",
  },
  {
    category: "Blockchain",
    title: "Trust Ledger",
    status: "Concept",
    description: "A transparent records and verification concept for collaboration, assets, and digital ownership.",
    highlights: ["Verifiable records", "Digital ownership", "Clear audit trail"],
    image: "landing03",
  },
];
