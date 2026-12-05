import { motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';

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

export function TimelineView({
  items = [],
  filters = [],
  activeFilter,
  onSelectFilter,
  labels,
}) {
  return (
    <section id="timeline" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-12">
        <div className="max-w-2xl space-y-2">
          <Badge variant="indigo">{labels.eyebrow}</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {labels.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {labels.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => onSelectFilter(f.key)}
              className={cn(
                'rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
                activeFilter === f.key
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                  : 'border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative space-y-6 before:absolute before:top-2 before:bottom-2 before:start-5 before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-indigo-500 before:to-transparent">
        {items.map((item, idx) => {
          const Icon = typeIcons[item.type] || Briefcase;
          return (
            <motion.div
              key={item.id || idx}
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
                      {item.typeLabel}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      <Calendar className="h-3.5 w-3.5 text-cyan-500" />
                      {item.period}
                    </span>
                  </div>

                  {item.location && (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                      {item.location}
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                    {item.organization}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>

                {item.technologies?.length > 0 && (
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

export default TimelineView;
