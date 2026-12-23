import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2, Search, Sparkles } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons.jsx';
import AnimatedTabs from '../ui/AnimatedTabs.jsx';
import Badge from '../ui/Badge.jsx';
import Card from '../ui/Card.jsx';
import Button from '../ui/Button.jsx';
import ProjectModal from './ProjectModal.jsx';
import ProjectMockupBanner from './ProjectMockupBanner.jsx';
import PinCard3D from '../ui/effects/PinCard3D.jsx';
import { getDynamicResponsiveGridClass } from '../../lib/utils.js';

export function ProjectsGalleryView({
  projects = [],
  categories = [],
  activeCategory,
  onSelectCategory,
  search,
  onSearchChange,
  selectedProject,
  onSelectProject,
  onCloseModal,
  labels,
}) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl 2xl:max-w-[1400px] px-4 py-16 sm:py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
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

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-nowrap shrink-0">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-secondary)' }}
            />
            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={labels.searchPlaceholder}
              style={{
                borderRadius: 'var(--radius-button)',
                borderColor: 'var(--card-border)',
                backgroundColor: 'color-mix(in srgb, var(--bg-surface) 32%, var(--bg-primary))',
                color: 'var(--text-primary)',
              }}
              className="w-full sm:w-52 border ps-10 pe-4 py-2 text-xs placeholder:opacity-60 focus:outline-none focus:ring-2 focus:ring-themeAccent/30 theme-transition"
            />
          </div>

          <AnimatedTabs
            tabs={categories}
            activeKey={activeCategory}
            onSelect={onSelectCategory}
            layoutId="projects-tab-pill"
            size="sm"
          />
        </div>
      </div>

      {projects.length === 0 ? (
        <Card className="py-12 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
          {labels.empty}
        </Card>
      ) : (
        <motion.div
          layout
          className={`grid gap-6 ${getDynamicResponsiveGridClass(projects.length)}`}
        >
          <AnimatePresence mode="popLayout">
            {projects.map((project, idx) => (
              <motion.div
                key={project.id || idx}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <PinCard3D pinLabel={labels.viewDetails}>
                  <Card
                    hoverable
                    className="flex h-full flex-col justify-between overflow-hidden p-0"
                  >
                  <ProjectMockupBanner
                    category={project.category}
                    imageUrl={project.imageUrl}
                    index={idx}
                  >
                    <div className="flex items-center justify-between">
                      <Badge variant="cyan">{project.categoryLabel}</Badge>
                      {project.featured && (
                        <Badge variant="indigo">
                          <Sparkles className="h-3 w-3" />
                          {labels.featuredBadge}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex h-10 w-10 items-center justify-center border shadow-sm backdrop-blur-md"
                        style={{
                          borderRadius: 'var(--radius-button)',
                          borderColor: 'var(--card-border)',
                          backgroundColor: 'color-mix(in srgb, var(--bg-primary) 82%, transparent)',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        <FolderGit2 className="h-4 w-4" />
                      </div>
                      <div className="flex items-center gap-2">
                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Source code"
                            style={{
                              borderRadius: 'var(--radius-button)',
                              borderColor: 'var(--card-border)',
                              backgroundColor:
                                'color-mix(in srgb, var(--bg-primary) 82%, transparent)',
                              color: 'var(--text-primary)',
                            }}
                            className="flex h-9 w-9 items-center justify-center border backdrop-blur-md hover:brightness-125 theme-transition"
                          >
                            <GithubIcon className="h-4 w-4" />
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Live demo"
                            style={{
                              borderRadius: 'var(--radius-button)',
                              borderColor: 'var(--card-border)',
                              backgroundColor:
                                'color-mix(in srgb, var(--bg-primary) 82%, transparent)',
                              color: 'var(--text-primary)',
                            }}
                            className="flex h-9 w-9 items-center justify-center border backdrop-blur-md hover:brightness-125 theme-transition"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </ProjectMockupBanner>

                  <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                    <div className="space-y-2.5">
                      <h3
                        className="font-heading text-lg font-bold line-clamp-2 min-h-[3.25rem]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed line-clamp-3 opacity-90"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {project.description}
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
                        onClick={() => onSelectProject(project)}
                      >
                        <span>{labels.viewDetails}</span>
                        <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                      </Button>
                    </div>
                  </div>
                </Card>
                </PinCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={onCloseModal}
        labels={labels}
      />
    </section>
  );
}

export default ProjectsGalleryView;
