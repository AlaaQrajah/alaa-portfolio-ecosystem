import { Code2, Cpu, Database, GitBranch, Layers, Sparkles } from 'lucide-react';

const stackItems = [
  { name: 'React.js', icon: Code2 },
  { name: 'Next.js API', icon: Layers },
  { name: 'Tailwind CSS', icon: Sparkles },
  { name: 'MongoDB', icon: Database },
  { name: 'Node.js', icon: Cpu },
  { name: 'JavaScript ES6+', icon: Code2 },
  { name: 'Framer Motion', icon: Sparkles },
  { name: 'Zustand & React Query', icon: Layers },
  { name: 'Git & GitHub', icon: GitBranch },
  { name: 'Clean Architecture', icon: Layers },
];

export function TechMarquee() {
  const repeated = [...stackItems, ...stackItems];

  return (
    <div
      dir="ltr"
      className="marquee-wrapper relative mx-auto max-w-7xl overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
    >
      <div className="animate-marquee gap-4">
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.name}-${idx}`}
              className="mx-2 inline-flex items-center gap-2 rounded-full border border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-sm backdrop-blur-md"
            >
              <Icon className="h-3.5 w-3.5 text-cyan-500" />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TechMarquee;
