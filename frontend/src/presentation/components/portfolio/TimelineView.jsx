import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import AnimatedTabs from '../ui/AnimatedTabs.jsx';
import Badge from '../ui/Badge.jsx';
import MovingBorderContainer from '../ui/effects/MovingBorder.jsx';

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
    <section
      id="timeline"
      className="mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end mb-12">
        <div className="max-w-2xl space-y-2">
          <Badge variant="indigo">{labels.eyebrow}</Badge>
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
          tabs={filters}
          activeKey={activeFilter}
          onSelect={onSelectFilter}
          layoutId="timeline-tab-pill"
        />
      </div>

      <motion.div layout className="relative space-y-6">
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 start-4 xs:start-5 w-0.5"
          style={{
            background:
              'linear-gradient(180deg, var(--accent-secondary), var(--accent-primary), transparent)',
          }}
        />
        <AnimatePresence mode="popLayout">
          {items.map((item, idx) => {
            const Icon = typeIcons[item.type] || Briefcase;
            return (
              <motion.div
                key={item.id || idx}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="relative ps-11 xs:ps-14"
              >
                <div
                  className="absolute start-0 top-5 flex h-8 w-8 xs:h-10 xs:w-10 items-center justify-center border shadow-md theme-transition"
                  style={{
                    borderRadius: 'var(--radius-button)',
                    borderColor: 'var(--card-border)',
                    backgroundColor: 'var(--bg-primary)',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <MovingBorderContainer
                  duration={11000 + idx * 1200}
                  className="p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={typeVariants[item.type] || 'default'}>
                        {item.typeLabel}
                      </Badge>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                        {item.period}
                      </span>
                    </div>

                    {item.location && (
                      <span
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3
                      className="font-heading text-lg font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                      {item.organization}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed opacity-90" style={{ color: 'var(--text-secondary)' }}>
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
                </MovingBorderContainer>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export default TimelineView;
