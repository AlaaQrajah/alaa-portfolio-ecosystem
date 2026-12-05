import { AnimatePresence, motion } from 'framer-motion';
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
import AnimatedTabs from '../ui/AnimatedTabs.jsx';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';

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

export function SkillsView({
  skills = [],
  categories = [],
  activeCategory,
  onSelectCategory,
  labels,
}) {
  return (
    <section id="skills" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10">
        <div className="max-w-2xl space-y-2">
          <Badge variant="cyan">{labels.eyebrow}</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {labels.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {labels.subtitle}
          </p>
        </div>

        <AnimatedTabs
          tabs={categories}
          activeKey={activeCategory}
          onSelect={onSelectCategory}
          layoutId="skills-tab-pill"
        />
      </div>

      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {skills.map((skill, idx) => {
            const IconComponent = skillIconMap[skill.icon] || Code2;
            return (
              <motion.div
                key={skill._id || skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.2) }}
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
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default SkillsView;
