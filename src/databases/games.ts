export type GameVisual = "nebula" | "ember";

export type Game = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  genre: string;
  platform: string;
  status: string;
  description: string;
  overview: string;
  features: string[];
  visual: GameVisual;
};

export const games: Game[] = [
  {
    slug: "starfall",
    number: "01",
    title: "Starfall",
    tagline: "Explore worlds that haven't been told yet.",
    genre: "Adventure · Action",
    platform: "PC · Console",
    status: "In development",
    description:
      "A journey across fantastical lands where every choice opens a new direction.",
    overview:
      "Starfall is an adventure-action concept focused on exploration, storytelling, and player choice. Details may change as the project develops.",
    features: [
      "Explore richly crafted worlds",
      "Follow a story shaped by player choices",
      "A single-player adventure built for discovery",
    ],
    visual: "nebula",
  },
  {
    slug: "emberbound",
    number: "02",
    title: "Emberbound",
    tagline: "Gather your team. Shape your own strategy.",
    genre: "Tactics · RPG",
    platform: "PC",
    status: "In development",
    description:
      "A tactical RPG concept where team composition and skill combinations shape every battle.",
    overview:
      "Emberbound is a tactical RPG concept centered on building a team and experimenting with different skill combinations. Gameplay and release details will be shared later.",
    features: [
      "Build a team around your own play style",
      "Combine skills to create tactical advantages",
      "Expand the world and content through future updates",
    ],
    visual: "ember",
  },
];
