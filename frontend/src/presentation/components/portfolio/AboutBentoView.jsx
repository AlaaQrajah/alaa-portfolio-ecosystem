import { motion } from 'framer-motion';
import { Award, Briefcase, Code, Globe2, GraduationCap, MapPin } from 'lucide-react';
import Card from '../ui/Card.jsx';
import Badge from '../ui/Badge.jsx';
import CountUpStat from '../ui/CountUpStat.jsx';
import { Globe } from '../ui/effects/Globe3D.jsx';

const statIcons = [Briefcase, Code, Award, GraduationCap];

export function AboutBentoView({
  summary,
  location,
  education,
  languages = [],
  stats = [],
  labels,
}) {
  return (
    <section
      id="about"
      className="mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.45 }}
        className="mb-8 sm:mb-10 max-w-2xl space-y-2"
      >
        <Badge variant="indigo">{labels.eyebrow}</Badge>
        <h2
          className="font-heading text-2xl xs:text-3xl font-extrabold sm:text-4xl"
          style={{ color: 'var(--text-primary)' }}
        >
          {labels.title}
        </h2>
      </motion.div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-12">
        <Card
          hoverable
          revealOnHover
          className="lg:col-span-7 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-3">
            <div
              className="inline-flex h-11 w-11 items-center justify-center"
              style={{
                borderRadius: 'var(--radius-button)',
                backgroundColor: 'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
                color: 'var(--accent-secondary)',
              }}
            >
              <Code className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {labels.bioTitle}
            </h3>
            <p
              className="text-sm sm:text-base leading-relaxed opacity-90"
              style={{ color: 'var(--text-secondary)' }}
            >
              {summary}
            </p>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 pt-2">
            {stats.map((item, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              return (
                <div
                  key={item.label}
                  className="theme-surface-soft p-3.5 theme-transition"
                >
                  <Icon
                    className="h-4 w-4 mb-2"
                    style={{
                      color: idx % 2 === 0 ? 'var(--accent-secondary)' : 'var(--accent-primary)',
                    }}
                  />
                  <p
                    className="font-heading text-2xl font-extrabold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <CountUpStat value={item.value} />
                  </p>
                  <p className="text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="lg:col-span-5 grid gap-6 grid-cols-1">
          <Card hoverable revealOnHover className="relative overflow-hidden space-y-4">
            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="space-y-1 max-w-[82%] sm:max-w-[78%]">
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  {labels.locationTitle}
                </p>
                <p
                  className="font-heading text-base sm:text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {location}
                </p>
              </div>
              <div
                className="p-2.5 shrink-0"
                style={{
                  borderRadius: 'var(--radius-button)',
                  backgroundColor: 'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
                  color: 'var(--accent-secondary)',
                }}
              >
                <MapPin className="h-5 w-5" />
              </div>
            </div>

            <div
              className="relative z-10 border-t pt-3 max-w-full xs:max-w-[66%] sm:max-w-[64%]"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {labels.educationTitle}
              </p>
              <p className="mt-1 text-sm opacity-90" style={{ color: 'var(--text-secondary)' }}>
                {education || labels.educationDesc}
              </p>
            </div>

            {/* Horizon 3D Rotating Globe */}
            <div
              data-spotlight="true"
              className="pointer-events-auto absolute -bottom-28 -end-16 xs:-bottom-24 xs:-end-14 z-0 opacity-35 xs:opacity-85 sm:opacity-90 [mask-image:radial-gradient(circle_at_center,black_55%,transparent_95%)]"
            >
              <Globe size={270} speed={0.008} />
            </div>
          </Card>

          <Card hoverable revealOnHover className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {labels.languagesTitle}
              </h3>
              <Globe2 className="h-5 w-5" style={{ color: 'var(--accent-secondary)' }} />
            </div>
            <div className="grid gap-3 grid-cols-1 xs:grid-cols-2 lg:grid-cols-1">
              {languages.map((langItem, idx) => (
                <div
                  key={`${langItem.name}-${idx}`}
                  className="theme-surface-soft flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
                >
                  <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {langItem.name}
                  </span>
                  <Badge variant={idx % 2 === 0 ? 'emerald' : 'cyan'} className="text-[11px]">
                    {langItem.level}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default AboutBentoView;
