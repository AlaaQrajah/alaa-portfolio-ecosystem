import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useExperience } from '../../hooks/usePortfolioData';
import { cn, pickLocalized } from '../../lib/utils';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';

const typeIcons = {
  work: Briefcase,
  education: GraduationCap,
  certification: Award,
};

const typeVariants = {
  work: 'cyan',
  education: 'indigo',
  certification: 'emerald',
};

export function TimelineSection() {
  const [filter, setFilter] = useState('all');
  const { lang, t } = useDirection();
  const { data: items = [] } = useExperience('all');

  const filters = [
    { key: 'all', label: t.timeline.filters.all },
    { key: 'work', label: t.timeline.filters.work },
    { key: 'education', label: t.timeline.filters.education },
    { key: 'certification', label: t.timeline.filters.certification },
  ];

  const filtered = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((item) => item.type === filter);
  }, [items, filter]);

  return (
    <section id="timeline" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
        <div className="max-w-2xl space-y-2">
          <Badge variant="indigo">{t.timeline.eyebrow}</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {t.timeline.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.timeline.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={cn(
                'rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                filter === f.key
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                  : 'border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* RTL-safe Timeline Spine */}
      <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:start-5 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-indigo-500 before:to-transparent">
        {filtered.map((item, idx) => {
          const Icon = typeIcons[item.type] || Briefcase;
          return (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="relative ps-14"
            >
              <div className="absolute start-0 top-5 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-white dark:bg-slate-900 text-cyan-600 dark:text-cyan-400 shadow-md">
                <Icon className="h-4 w-4" />
              </div>

              <Card hoverable className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant={typeVariants[item.type] || 'default'}>
                      {t.timeline.types[item.type] || item.type}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                      {pickLocalized(item.period, lang)}
                    </span>
                  </div>

                  {pickLocalized(item.location, lang) && (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                      {pickLocalized(item.location, lang)}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {pickLocalized(item.title, lang)}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                    {pickLocalized(item.organization, lang)}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pickLocalized(item.description, lang)}
                </p>

                {Array.isArray(item.technologies) && item.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.technologies.map((tech) => (
                      <Badge key={tech} variant="default" className="text-[11px] py-0.5 px-2.5">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default TimelineSection;
