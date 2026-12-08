import { BookOpen, Gamepad2, ShoppingBag, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils.js';

const gradientByIndex = [
  'from-cyan-500/20 via-blue-500/15 to-indigo-600/25',
  'from-indigo-500/20 via-purple-500/15 to-cyan-500/20',
  'from-emerald-500/20 via-cyan-500/15 to-blue-600/25',
];

function WireframePreview({ category }) {
  if (category === 'fullstack') {
    return (
      <div className="pointer-events-none absolute inset-x-6 bottom-3 top-11 rounded-t-xl border border-b-0 border-white/30 dark:border-cyan-400/20 bg-white/40 dark:bg-slate-950/55 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-600 dark:text-cyan-300">
            <ShoppingBag className="h-3 w-3" />
            <span>STOREFRONT UI</span>
          </div>
          <span className="h-2 w-10 rounded-full bg-indigo-500/30" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((cell) => (
            <div
              key={cell}
              className="rounded-lg border border-slate-200/60 dark:border-slate-800 bg-white/60 dark:bg-slate-900/70 p-1.5 space-y-1"
            >
              <div className="h-6 rounded bg-gradient-to-br from-cyan-400/25 to-indigo-500/25" />
              <div className="h-1.5 w-3/4 rounded bg-slate-400/30" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (category === 'ui') {
    return (
      <div className="pointer-events-none absolute inset-x-6 bottom-3 top-11 rounded-t-xl border border-b-0 border-white/30 dark:border-emerald-400/20 bg-white/40 dark:bg-slate-950/55 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">
            <BookOpen className="h-3 w-3" />
            <span>LMS MODULES</span>
          </div>
          <span className="text-[9px] font-mono text-emerald-500">85%</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-2 w-full rounded-full bg-slate-200/60 dark:bg-slate-800 overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500" />
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className="h-6 rounded bg-white/50 dark:bg-slate-900/70 border border-slate-200/40 dark:border-slate-800" />
            <div className="h-6 rounded bg-white/50 dark:bg-slate-900/70 border border-slate-200/40 dark:border-slate-800" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-6 bottom-3 top-11 rounded-t-xl border border-b-0 border-white/30 dark:border-cyan-400/20 bg-white/40 dark:bg-slate-950/55 p-2.5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-[1.03]">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-700 dark:text-cyan-300">
          <Gamepad2 className="h-3.5 w-3.5" />
          <span>GAME HUB</span>
        </div>
        <Sparkles className="h-3 w-3 text-cyan-400" />
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        <div className="col-span-2 h-11 rounded-lg bg-gradient-to-br from-cyan-500/30 to-blue-600/30 border border-cyan-400/20" />
        <div className="h-11 rounded-lg bg-white/50 dark:bg-slate-900/70 border border-slate-200/40 dark:border-slate-800" />
        <div className="h-11 rounded-lg bg-white/50 dark:bg-slate-900/70 border border-slate-200/40 dark:border-slate-800" />
      </div>
    </div>
  );
}

export function ProjectMockupBanner({ category, imageUrl, index = 0, children }) {
  return (
    <div
      className={cn(
        'group relative flex h-44 flex-col justify-between overflow-hidden bg-gradient-to-br p-5 border-b border-slate-200/70 dark:border-slate-800/80',
        gradientByIndex[index % gradientByIndex.length]
      )}
    >
      {imageUrl ? (
        <img
          src={imageUrl}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <WireframePreview category={category} />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </div>
  );
}

export default ProjectMockupBanner;
