type NavbarItem = {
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
    title: "About",
    href: "/about",
  },
  {
    id: 3,
    title: "Products",
    href: "/products",
  },
  {
    id: 4,
    title: "Careers",
    href: "/careers",
  },
];
