import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import TechMarquee from './TechMarquee.jsx';
import Spotlight from '../ui/effects/Spotlight.jsx';
import { HeroHighlight, Highlight } from '../ui/effects/HeroHighlight.jsx';
import { MagicButton } from '../ui/effects/MovingBorder.jsx';

export function HeroView({
  name,
  englishName,
  title,
  summary,
  availability,
  location,
  cvUrl,
  avatarUrl,
  githubUrl,
  linkedinUrl,
  heroJson,
  marqueeSkills = [],
  labels,
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-120, 120], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-160, 160], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - (rect.left + rect.width / 2));
    mouseY.set(e.clientY - (rect.top + rect.height / 2));
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const stackList = (heroJson?.stack || ['React', 'Tailwind', 'Next.js', 'MongoDB'])
    .map((item) => `"${item}"`)
    .join(', ');
  const bilingualList = (heroJson?.bilingual || ['AR (RTL)', 'EN (LTR)'])
    .map((item) => `"${item}"`)
    .join(', ');

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 pb-12 pt-10 xs:pt-12 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20 overflow-x-clip"
    >
      <Spotlight className="-top-32 -start-10 md:start-24 md:-top-24" opacity={0.22} />
      <Spotlight
        className="-top-20 end-0 md:end-10"
        fill="var(--accent-primary)"
        opacity={0.14}
      />

      <div className="relative z-10 grid items-center gap-8 lg:gap-12 grid-cols-1 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6"
        >
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <Badge variant="cyan" className="py-1.5 px-3 sm:px-3.5 text-[11px] sm:text-xs">
              <span
                className="h-2 w-2 rounded-full animate-pulse shrink-0"
                style={{ backgroundColor: 'var(--accent-secondary)' }}
              />
              <span>{availability}</span>
            </Badge>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
              <span>{location}</span>
            </span>
          </div>

          <div className="flex items-center gap-3.5 sm:gap-4">
            {avatarUrl && (
              <div className="relative shrink-0">
                <div
                  className="absolute -inset-0.5 rounded-full opacity-80 blur-[3px]"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                  }}
                />
                <img
                  src={avatarUrl}
                  alt={name || englishName}
                  className="relative h-14 w-14 xs:h-16 xs:w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 shadow-lg"
                  style={{ borderColor: 'var(--text-primary)' }}
                />
              </div>
            )}
            <div className="space-y-2 sm:space-y-3 min-w-0">
              <p
                className="text-xs sm:text-sm font-semibold uppercase tracking-widest"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {labels.greeting}
              </p>
              <HeroHighlight>
                <h1 className="font-heading text-3xl xs:text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.15]">
                  <span className="gradient-text">{name}</span>
                </h1>
              </HeroHighlight>
            </div>
          </div>

          <h2
            className="font-heading text-lg xs:text-xl font-bold sm:text-2xl leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          >
            <Highlight>{title}</Highlight>
          </h2>

          <p
            className="max-w-2xl text-sm xs:text-base leading-relaxed sm:text-lg opacity-90"
            style={{ color: 'var(--text-secondary)' }}
          >
            {summary}
          </p>

          <div className="flex flex-col xs:flex-row xs:flex-wrap xs:items-center gap-3 pt-2">
            <a href="#projects" className="w-full xs:w-auto">
              <MagicButton className="w-full xs:w-auto">
                <span>{labels.exploreProjects}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </MagicButton>
            </a>

            <a href={cvUrl} download className="w-full xs:w-auto">
              <Button variant="secondary" size="lg" className="w-full xs:w-auto">
                <Download className="h-4 w-4" style={{ color: 'var(--accent-secondary)' }} />
                <span>{labels.downloadCv}</span>
              </Button>
            </a>

            <div className="flex items-center gap-2.5">
              <a href="#contact" className="flex-1 xs:flex-initial">
                <Button variant="outline" size="lg" className="w-full xs:w-auto">
                  <Mail className="h-4 w-4" />
                  <span>{labels.contactMe}</span>
                </Button>
              </a>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  style={{
                    borderRadius: 'var(--radius-button)',
                    borderColor: 'var(--card-border)',
                    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 38%, var(--bg-primary))',
                    color: 'var(--text-primary)',
                  }}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border hover:brightness-125 theme-transition"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
              )}

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  style={{
                    borderRadius: 'var(--radius-button)',
                    borderColor: 'var(--card-border)',
                    backgroundColor: 'color-mix(in srgb, var(--bg-surface) 38%, var(--bg-primary))',
                    color: 'var(--text-primary)',
                  }}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border hover:brightness-125 theme-transition"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ perspective: 1000 }}
          className="lg:col-span-5 min-w-0"
        >
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ rotateX, rotateY }}
            className="relative"
          >
            <div
              className="absolute -inset-1 blur-xl opacity-75 theme-transition"
              style={{
                borderRadius: 'var(--radius-card)',
                background:
                  'linear-gradient(135deg, var(--ambient-glow-color), color-mix(in srgb, var(--accent-secondary) 28%, transparent))',
              }}
            />
            <div
              className="relative glass-card overflow-hidden"
              style={{ borderColor: 'var(--card-border)' }}
            >
              <div
                className="flex items-center justify-between border-b px-4 sm:px-5 py-3.5"
                style={{
                  borderColor: 'var(--card-border)',
                  backgroundColor: 'color-mix(in srgb, var(--bg-primary) 75%, transparent)',
                }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  />
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: 'var(--accent-secondary)' }}
                  />
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: 'var(--text-primary)', opacity: 0.85 }}
                  />
                </div>
                <span
                  className="flex items-center gap-1.5 font-mono text-[11px] sm:text-xs truncate"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                  {labels.codeCardTitle}
                </span>
              </div>

              <div
                dir="ltr"
                className="overflow-x-auto p-4 sm:p-6 font-mono text-[11px] xs:text-xs sm:text-sm leading-relaxed space-y-2 text-left"
              >
                <p style={{ color: 'var(--text-secondary)' }}>{'{'}</p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"architect"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: </span>
                  <span style={{ color: 'var(--text-primary)' }}>"{englishName}"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>,</span>
                </p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"focus"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: </span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    "{heroJson?.focus || 'React.js & Clean Architecture'}"
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>,</span>
                </p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"degree"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: </span>
                  <span style={{ color: 'var(--text-primary)' }}>
                    "{heroJson?.degree || 'Informatics Engineering'}"
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>,</span>
                </p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"stack"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: [</span>
                  <span style={{ color: 'var(--text-primary)' }}>{stackList}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>],</span>
                </p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"bilingual"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: [</span>
                  <span style={{ color: 'var(--text-primary)' }}>{bilingualList}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>],</span>
                </p>
                <p className="ps-4">
                  <span style={{ color: 'var(--accent-secondary)' }}>"openToWork"</span>
                  <span style={{ color: 'var(--text-secondary)' }}>: </span>
                  <span className="font-semibold" style={{ color: 'var(--accent-secondary)' }}>
                    {String(heroJson?.openToWork !== false)}
                  </span>
                  <span
                    className="ms-1 inline-block h-4 w-2 align-middle animate-pulse"
                    style={{ backgroundColor: 'var(--accent-secondary)' }}
                  />
                </p>
                <p style={{ color: 'var(--text-secondary)' }}>{'}'}</p>
              </div>

              <div
                className="flex items-center justify-between border-t px-4 sm:px-5 py-3 text-xs"
                style={{
                  borderColor: 'var(--card-border)',
                  backgroundColor: 'color-mix(in srgb, var(--bg-primary) 72%, transparent)',
                }}
              >
                <span
                  className="flex items-center gap-1.5 font-medium"
                  style={{ color: 'var(--text-primary)' }}
                >
                  <Code2 className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-secondary)' }} />
                  {labels.codeStackLabel}
                </span>
                <span
                  className="inline-flex items-center gap-1 font-semibold"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  {heroJson?.craftBadge || 'Clean UI Craft'}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-10 sm:mt-12">
        <TechMarquee skills={marqueeSkills} />
      </div>

      <div className="mt-6 hidden justify-center sm:flex">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-medium hover:brightness-125 theme-transition"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>{labels.scrollDown}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

export default HeroView;
