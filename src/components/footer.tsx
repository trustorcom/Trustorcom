import Image from "next/image";
import Link from "next/link";
import { images } from "~/public/images";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-slate-950/70 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <Link href="/" aria-label="Trustorcom home" className="inline-flex items-center gap-3">
          <Image className="h-9 w-9" src={images.logo} alt="" />
          <span className="font-semibold tracking-tight">Trustorcom</span>
        </Link>

        <p className="max-w-sm text-sm leading-6 text-slate-400 md:text-center">
          Imaginative games. Accessible by design. Better when we play together.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          <Link className="transition-colors hover:text-white" href="/about">The studio</Link>
          <Link className="transition-colors hover:text-white" href="/#approach">Our approach</Link>
        </nav>
      </div>
      <div className="border-t border-white/[0.06] px-6 py-4 text-center text-xs text-slate-600 sm:px-8 lg:px-12">
        © {new Date().getFullYear()} Trustorcom. Made for players.
      </div>
    </footer>
  );
}
