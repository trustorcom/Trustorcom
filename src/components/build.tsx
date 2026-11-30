export default function Build({ title, progress, color }: { title: string; progress: string; color: string }) {
  const styles: Record<string, { glow: string; progress: string; bar: string }> = {
    blue: { glow: "bg-blue-500/30", progress: "text-blue-400", bar: "bg-blue-500/20" },
    purple: { glow: "bg-purple-500/30", progress: "text-purple-400", bar: "bg-purple-500/20" },
    orange: { glow: "bg-orange-500/30", progress: "text-orange-400", bar: "bg-orange-500/20" },
  };
  const style = styles[color] ?? styles.blue;

  return (
    <div className="group relative">
      <div className={`absolute -inset-0.5 rounded-sm opacity-50 blur transition duration-300 group-hover:opacity-75 ${style.glow}`}></div>
      <div className="relative rounded-sm border border-white/20 bg-gray-800/80 p-6 shadow-xl backdrop-blur-sm">
        <div className={`mb-2 text-3xl font-bold ${style.progress}`}>{progress}</div>
        <div className="font-medium text-gray-300">{title}</div>
        <div className={`mt-3 h-1 w-full rounded-full ${style.bar}`}></div>
      </div>
    </div>
  );
}