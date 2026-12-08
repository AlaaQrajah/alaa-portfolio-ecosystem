import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Code2,
  Download,
  Github,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';
import TechMarquee from './TechMarquee.jsx';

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

  return (
    <section
      id="hero"
      className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="cyan" className="py-1.5 px-3.5 text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              {availability}
            </Badge>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-cyan-500" />
              {location}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {avatarUrl && (
              <div className="relative shrink-0">
                <div className="absolute -inset-0.5 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-500 opacity-80 blur-[2px]" />
                <img
                  src={avatarUrl}
                  alt={name || englishName}
                  className="relative h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 border-white dark:border-slate-900 shadow-lg"
                />
              </div>
            )}
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
                {labels.greeting}
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.15]">
                <span className="gradient-text">{name}</span>
              </h1>
            </div>
          </div>
          <h2 className="text-xl font-bold text-slate-700 dark:text-slate-200 sm:text-2xl">
            {title}
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {summary}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a href="#projects">
              <Button size="lg">
                <span>{labels.exploreProjects}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </a>

            <a href={cvUrl} download>
              <Button variant="secondary" size="lg">
                <Download className="h-4 w-4 text-cyan-500" />
                <span>{labels.downloadCv}</span>
              </Button>
            </a>

            <a href="#contact">
              <Button variant="outline" size="lg">
                <Mail className="h-4 w-4" />
                <span>{labels.contactMe}</span>
              </Button>
            </a>

            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-cyan-500 hover:text-cyan-500 transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ perspective: 1000 }}
          className="lg:col-span-5"
        >
          <motion.div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ rotateX, rotateY }}
            className="relative"
          >
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-indigo-500/30 blur-xl opacity-75" />
            <div className="relative glass-card rounded-3xl overflow-hidden border border-slate-200/90 dark:border-cyan-400/20">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/90 bg-slate-100/80 dark:bg-slate-950/70 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-500" />
                  {labels.codeCardTitle}
                </span>
              </div>

              <div dir="ltr" className="p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-2 text-left">
                <p className="text-slate-400">{'{'}</p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"architect"</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-emerald-600 dark:text-emerald-400">"{englishName}"</span>
                  <span className="text-slate-400">,</span>
                </p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"focus"</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-amber-600 dark:text-amber-300">"React.js &amp; Clean Architecture"</span>
                  <span className="text-slate-400">,</span>
                </p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"degree"</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-indigo-600 dark:text-indigo-300">"Informatics Engineering"</span>
                  <span className="text-slate-400">,</span>
                </p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"stack"</span>
                  <span className="text-slate-400">: [</span>
                  <span className="text-sky-600 dark:text-sky-300">"React", "Tailwind", "Next.js", "MongoDB"</span>
                  <span className="text-slate-400">],</span>
                </p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"bilingual"</span>
                  <span className="text-slate-400">: [</span>
                  <span className="text-emerald-600 dark:text-emerald-400">"AR (RTL)", "EN (LTR)"</span>
                  <span className="text-slate-400">],</span>
                </p>
                <p className="ps-4">
                  <span className="text-cyan-600 dark:text-cyan-400">"openToWork"</span>
                  <span className="text-slate-400">: </span>
                  <span className="text-purple-600 dark:text-purple-400 font-semibold">true</span>
                  <span className="ms-1 inline-block h-4 w-2 align-middle bg-cyan-400 animate-pulse" />
                </p>
                <p className="text-slate-400">{'}'}</p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-950/50 px-5 py-3 text-xs">
                <span className="flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300">
                  <Code2 className="h-4 w-4 text-cyan-500" />
                  {labels.codeStackLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  Clean UI Craft
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-12">
        <TechMarquee />
      </div>

      <div className="mt-6 hidden justify-center sm:flex">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-cyan-500 transition-colors"
        >
          <span>{labels.scrollDown}</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

export default HeroView;
