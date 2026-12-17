export type NavbarItem = {
  id: number | string;
  title: string;
  href: string;
};

export const navbars: NavbarItem[] = [
  {
    id: 1,
    title: "Home",
    href: "/",
  },
  {
    id: 2,
    title: "Games",
    href: "/games",
  },
  {
    id: 3,
    title: "About",
    href: "/about",
  },
  {
    id: 4,
    title: "Products",
    href: "/products",
  },
  {
    id: 5,
    title: "Careers",
    href: "/careers",
  },
  {
    id: 6,
    title: "Life",
    href: "/life",
  },
];
