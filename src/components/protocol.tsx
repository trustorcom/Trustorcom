import Image, { StaticImageData } from "next/image";

export default function Protocol({
  color,
  title,
  description,
  image,
}: {
  image: string | StaticImageData;
  color: string;
  title: string;
  description: string;
}) {
  const styles: Record<string, { overlay: string; accent: string; description: string }> = {
    blue: { overlay: "from-blue-900/90 via-blue-800/50", accent: "bg-blue-400", description: "text-blue-100" },
    green: { overlay: "from-green-900/90 via-green-800/50", accent: "bg-green-400", description: "text-green-100" },
    purple: { overlay: "from-purple-900/90 via-purple-800/50", accent: "bg-purple-400", description: "text-purple-100" },
  };
  const style = styles[color] ?? styles.blue;

  return (
    <div className="group relative">
      <div className="absolute -inset-0.5 rounded-sm bg-gradient-to-r from-white/10 to-white/5 opacity-30 blur transition duration-500 group-hover:opacity-50"></div>
      <div className="relative aspect-square overflow-hidden rounded-sm border border-white/20 bg-gray-900 shadow-2xl transition-all duration-500">
        <Image
          alt="Protocol Image"
          src={image}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${style.overlay} to-transparent`}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col justify-end p-6">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <div className={`h-0.5 w-16 ${style.accent}`}></div>
            <p className={`text-sm leading-relaxed ${style.description}`}>{description}</p>
          </div>
        </div>
        <div className={`absolute inset-0 bg-${color}-900/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100`}></div>
      </div>
    </div>
  );
}