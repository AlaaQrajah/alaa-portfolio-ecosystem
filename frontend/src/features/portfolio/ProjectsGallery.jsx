import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, Github, Search, Sparkles } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useProjects } from '../../hooks/usePortfolioData';
import { cn, pickLocalized } from '../../lib/utils';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ProjectModal from './ProjectModal';

const bannerGradients = [
  'from-cyan-500/20 via-blue-500/15 to-indigo-600/25',
  'from-indigo-500/20 via-purple-500/15 to-cyan-500/20',
  'from-emerald-500/20 via-cyan-500/15 to-blue-600/25',
];

export function ProjectsGallery() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const { lang, t } = useDirection();
  const { data: projects = [] } = useProjects('all');

  const categories = ['all', 'frontend', 'fullstack', 'ui', 'mobile'];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((proj) => {
      const matchesCat = category === 'all' || proj.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      const title = pickLocalized(proj.title, lang).toLowerCase();
      const desc = pickLocalized(proj.description, lang).toLowerCase();
      const stack = (proj.techStack || []).join(' ').toLowerCase();
      return title.includes(q) || desc.includes(q) || stack.includes(q);
    });
  }, [projects, category, search, lang]);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2">
          <Badge variant="cyan">{t.projects.eyebrow}</Badge>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.projects.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.projects.searchPlaceholder}
              className="w-full sm:w-60 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white/85 dark:bg-slate-900/60 ps-10 pe-4 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer',
                  category === cat
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/20'
                    : 'border border-slate-200 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:border-cyan-500/40'
                )}
              >
                {t.projects.categories[cat]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
          {t.projects.empty}
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <motion.div
              key={project._id || idx}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <Card
                hoverable
                className="flex h-full flex-col justify-between overflow-hidden p-0"
              >
                {/* Visual Header Banner */}
                <div
                  className={cn(
                    'relative flex h-40 flex-col justify-between bg-gradient-to-br p-5 border-b border-slate-200/70 dark:border-slate-800/80',
                    bannerGradients[idx % bannerGradients.length]
                  )}
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="cyan">
                      {t.projects.categories[project.category] || project.category}
                    </Badge>
                    {project.featured && (
                      <Badge variant="indigo">
                        <Sparkles className="h-3 w-3" />
                        {t.projects.featuredBadge}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/85 dark:bg-slate-950/75 text-cyan-600 dark:text-cyan-400 shadow-sm">
                      <FolderGit2 className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Source code"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/85 dark:bg-slate-950/75 text-slate-700 dark:text-slate-200 hover:text-cyan-500 transition-colors"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live demo"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/85 dark:bg-slate-950/75 text-slate-700 dark:text-slate-200 hover:text-cyan-500 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {pickLocalized(project.title, lang)}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                      {pickLocalized(project.description, lang)}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(project.techStack || []).slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="default" className="text-[11px] py-0.5 px-2.5">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <Button
                      variant="secondary"
                      size="sm"
                      className="w-full"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>{t.projects.viewDetails}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

export default ProjectsGallery;
