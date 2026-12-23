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
import Meteors from '../ui/effects/Meteors.jsx';
import { getDynamicResponsiveGridClass } from '../../lib/utils.js';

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
    <section id="skills" className="relative overflow-hidden py-16 sm:py-20">
      <Meteors number={24} />
      <div className="relative z-10 mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-10">
        <div className="max-w-2xl space-y-2">
          <Badge variant="cyan">{labels.eyebrow}</Badge>
          <h2
            className="font-heading text-2xl xs:text-3xl font-extrabold sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            {labels.title}
          </h2>
          <p className="text-sm sm:text-base opacity-90" style={{ color: 'var(--text-secondary)' }}>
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

      <motion.div
        layout
        className={`grid gap-4 ${getDynamicResponsiveGridClass(skills.length)}`}
      >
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
                      <div
                        className="flex h-10 w-10 items-center justify-center"
                        style={{
                          borderRadius: 'var(--radius-button)',
                          background:
                            'linear-gradient(135deg, color-mix(in srgb, var(--accent-primary) 24%, transparent), color-mix(in srgb, var(--accent-secondary) 18%, transparent))',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {skill.name}
                        </h3>
                        <p
                          className="text-[11px] uppercase tracking-wider opacity-75"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {skill.category}
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: 'var(--accent-secondary)' }}
                    >
                      {skill.proficiency}%
                    </span>
                  </div>

                  <div
                    className="h-2 w-full overflow-hidden rounded-full"
                    style={{
                      backgroundColor: 'color-mix(in srgb, var(--bg-primary) 75%, transparent)',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))',
                      }}
                    />
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
      </div>
    </section>
  );
}

export default SkillsView;
