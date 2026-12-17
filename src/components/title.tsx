export default function Title({ title, description }: { title: string; description: string }) {
  return (
    <div className="relative mb-16">
      <div className="absolute -top-8 left-0 h-1 w-32 bg-gradient-to-r from-violet-500 to-transparent shadow-lg shadow-violet-500/20"></div>
      <div className="absolute -top-4 left-8 h-1 w-16 bg-gradient-to-r from-slate-500/60 to-transparent dark:from-white/60"></div>
      <div className="mb-6 flex items-center gap-4">
        <div className="h-1 w-12 bg-gradient-to-r from-violet-500 to-transparent"></div>
        <h1 className="text-4xl font-bold text-slate-950 dark:text-white lg:text-6xl">{title}</h1>
      </div>
      <p className="max-w-3xl text-xl text-slate-600 dark:text-gray-300">{description}</p>
    </div>
  );
}
