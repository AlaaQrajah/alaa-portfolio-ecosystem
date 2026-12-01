import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Globe2, GraduationCap, MapPin } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useProfile } from '../../hooks/usePortfolioData';
import { pickLocalized } from '../../lib/utils';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

export function AboutBento() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();

  const stats = [
    {
      label: t.about.stats.experience,
      value: `${profile?.stats?.yearsExperience ?? 2}+`,
      icon: Briefcase,
      color: 'text-cyan-500',
    },
    {
      label: t.about.stats.projects,
      value: `${profile?.stats?.projectsCount ?? 12}+`,
      icon: Code,
      color: 'text-blue-500',
    },
    {
      label: t.about.stats.certifications,
      value: `${profile?.stats?.certificationsCount ?? 4}`,
      icon: Award,
      color: 'text-indigo-500',
    },
    {
      label: t.about.stats.commitment,
      value: `${profile?.stats?.satisfactionRate ?? 100}%`,
      icon: GraduationCap,
      color: 'text-emerald-500',
    },
  ];

  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45 }}
        className="mb-10 max-w-2xl space-y-2"
      >
        <Badge variant="indigo">{t.about.eyebrow}</Badge>
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
          {t.about.title}
        </h2>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Main Bio Card */}
        <Card hoverable className="md:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
              <Code className="h-5 w-5" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.about.bioTitle}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {pickLocalized(profile?.summary, lang)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5"
                >
                  <Icon className={`h-4 w-4 ${item.color} mb-2`} />
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {item.value}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Right Bento Stack */}
        <div className="md:col-span-5 grid gap-6">
          {/* Location & Academic */}
          <Card hoverable className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {t.about.locationTitle}
                </p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">
                  {pickLocalized(profile?.location, lang)}
                </p>
              </div>
              <div className="rounded-xl bg-cyan-500/10 p-2.5 text-cyan-500">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <div className="border-t border-slate-200/80 dark:border-slate-800 pt-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                {t.about.educationTitle}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {t.about.educationDesc}
              </p>
            </div>
          </Card>

          {/* Languages Card */}
          <Card hoverable className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.about.languagesTitle}
              </h3>
              <Globe2 className="h-5 w-5 text-indigo-500" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-950/60 px-4 py-2.5 border border-slate-200/70 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.about.arabicLabel}
                </span>
                <Badge variant="emerald">{t.about.arabicLevel}</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-slate-50 dark:bg-slate-950/60 px-4 py-2.5 border border-slate-200/70 dark:border-slate-800">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {t.about.englishLabel}
                </span>
                <Badge variant="cyan">{t.about.englishLevel}</Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default AboutBento;
