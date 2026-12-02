import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Atom,
  Binary,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Grid,
  Layers,
  Layout,
  Palette,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Zap,
} from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useSkills } from '../../hooks/usePortfolioData';
import { cn } from '../../lib/utils';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';

const skillIconMap = {
  Atom,
  Binary,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  Grid,
  Layers,
  Layout,
  Palette,
  Server,
  Shield,
  Smartphone,
  Sparkles,
  Table2,
  Terminal,
  Zap,
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { t } = useDirection();
  const { data: skills = [] } = useSkills();

  const categories = [
    { key: 'all', label: t.skills.tabs.all },
    { key: 'frontend', label: t.skills.tabs.frontend },
    { key: 'backend', label: t.skills.tabs.backend },
    { key: 'tools', label: t.skills.tabs.tools },
  ];

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
        <div className="max-w-2xl space-y-2">
          <Badge variant="cyan">{t.skills.eyebrow}</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {t.skills.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.skills.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setActiveCategory(cat.key)}
              className={cn(
                'rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                activeCategory === cat.key
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                  : 'border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredSkills.map((skill, idx) => {
          const IconComponent = skillIconMap[skill.icon] || Code2;
          return (
            <motion.div
              key={skill._id || skill.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.25) }}
            >
              <Card hoverable className="p-5 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-600 dark:text-cyan-400">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-slate-400">
                        {skill.category}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                    {skill.proficiency}%
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500"
                  />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsSection;
