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
      <div
        className="flex w-max animate-scroll gap-4 hover:[animation-play-state:paused]"
        style={{ '--animation-duration': '50s' }}
      >
        {repeated.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.name}-${idx}`}
              style={{
                borderRadius: 'var(--radius-button)',
                borderColor: 'var(--card-border)',
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 38%, var(--bg-primary))',
                color: 'var(--text-primary)',
              }}
              className="mx-2 inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold shadow-sm backdrop-blur-md theme-transition"
            >
              <Icon className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TechMarquee;
