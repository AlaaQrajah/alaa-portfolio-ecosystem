import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Globe2, GraduationCap, MapPin } from 'lucide-react';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import CountUpStat from '../ui/CountUpStat.jsx';

const statIcons = [Briefcase, Code, Award, GraduationCap];
const statColors = ['text-cyan-500', 'text-blue-500', 'text-indigo-500', 'text-emerald-500'];

export function AboutBentoView({ summary, location, stats = [], labels }) {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45 }}
        className="mb-10 max-w-2xl space-y-2"
      >
        <Badge variant="indigo">{labels.eyebrow}</Badge>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {labels.title}
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-12">
        <Card hoverable className="md:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {labels.bioTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {summary}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
            {stats.map((item, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5"
                >
                  <Icon className={`h-4 w-4 ${statColors[idx % statColors.length]} mb-2`} />
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    <CountUpStat value={item.value} />
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="md:col-span-5 grid gap-6">
          <Card hoverable className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {labels.locationTitle}
                </p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">{location}</p>
              </div>
              <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-500">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <div className="border-t border-slate-200/80 dark:border-slate-800 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {labels.educationTitle}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {labels.educationDesc}
              </p>
            </div>
          </Card>

          <Card hoverable className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {labels.languagesTitle}
              </h3>
              <Globe2 className="h-5 w-5 text-indigo-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-950/60 px-4 py-2.5 border border-slate-200/70 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {labels.arabicLabel}
                </span>
                <Badge variant="emerald">{labels.arabicLevel}</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-950/60 px-4 py-2.5 border border-slate-200/70 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {labels.englishLabel}
                </span>
                <Badge variant="cyan">{labels.englishLevel}</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default AboutBentoView;
