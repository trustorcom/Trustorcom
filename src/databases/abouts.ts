import { Paper, Team, Tech } from "~/components/icons";
import { publicRouters } from "~/constants/routers";

export const abouts = [
  {
    id: 1,
    title: "Whitepaper",
    description: "Learn more about Trustorcom's vision, principles, and approach to building meaningful digital experiences.",
    icon: Paper,
    href: publicRouters.about,
    color: "blue",
    action: "Read more",
  },
  {
    id: 2,
    title: "Our team",
    description: "Meet the people behind Trustorcom and the values that shape how we create together.",
    icon: Team,
    href: publicRouters.careers,
    color: "green",
    action: "Meet the team",
  },
  {
    id: 3,
    title: "Our work",
    description: "Explore the products and worlds we are building across games, AI, and trust-focused experiences.",
    icon: Tech,
    href: publicRouters.products,
    color: "purple",
    action: "Explore work",
  },
];