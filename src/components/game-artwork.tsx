import Image, { type StaticImageData } from "next/image";
import { Gamepad2, Sparkles } from "lucide-react";
import type { GameVisual } from "~/databases/games";
import { images } from "~/public/images";

const visuals: Record<GameVisual, { image: StaticImageData; background: string; glow: string; icon: string; mark: string }> = {
  nebula: {
    image: images.galaxy,
    background: "from-indigo-950 via-slate-900 to-cyan-950",
    glow: "bg-violet-500/30",
    icon: "text-cyan-200",
    mark: "border-cyan-100/20 bg-cyan-100/10",
  },
  ember: {
    image: images.embers,
    background: "from-orange-950 via-slate-900 to-rose-950",
    glow: "bg-orange-500/30",
    icon: "text-orange-200",
    mark: "border-orange-100/20 bg-orange-100/10",
  },
};

export default function GameArtwork({
  visual,
  number,
  ratio = "card",
}: {
  visual: GameVisual;
  number: string;
  ratio?: "card" | "hero";
}) {
  const style = visuals[visual];
  const Icon = visual === "nebula" ? Sparkles : Gamepad2;

  return (
    <div
      aria-hidden="true"
      className={`studio-art relative isolate overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${style.background} ${
        ratio === "hero" ? "aspect-[16/7]" : "aspect-[16/10]"
      }`}
    >
      <Image
        src={style.image}
        alt=""
        fill
        sizes={ratio === "hero" ? "(max-width: 1024px) 100vw, 70vw" : "(max-width: 1024px) 100vw, 50vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <div className={`absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent`} />
      <div className={`absolute -left-10 top-1/4 h-48 w-48 rounded-full blur-3xl ${style.glow}`} />
      <div className="studio-art__orbit studio-art__orbit--outer" />
      <div className="studio-art__orbit studio-art__orbit--inner" />
      <div className={`studio-art__core ${style.mark}`}>
        <Icon className={`h-10 w-10 sm:h-14 sm:w-14 ${style.icon}`} strokeWidth={1.2} />
        <span className="font-mono text-xs tracking-[0.3em] text-white/60">GAME {number}</span>
      </div>
      <span className="absolute bottom-4 right-5 font-mono text-xs tracking-[0.25em] text-white/60">CONCEPT ART</span>
    </div>
  );
}
