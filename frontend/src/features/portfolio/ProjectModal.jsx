import { CheckCircle2, ExternalLink, Github, Layers } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { pickLocalized } from '../../lib/utils';
import Modal from '../../components/ui/Modal';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export function ProjectModal({ project, isOpen, onClose }) {
  const { lang, t } = useDirection();

  if (!project) return null;

  const title = pickLocalized(project.title, lang);
  const description =
    pickLocalized(project.longDescription, lang) || pickLocalized(project.description, lang);
  const highlights =
    project.highlights?.[lang]?.length > 0
      ? project.highlights[lang]
      : project.highlights?.en || [];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} maxWidth="max-w-2xl">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="cyan">
            <Layers className="h-3.5 w-3.5" />
            {t.projects.categories[project.category] || project.category}
          </Badge>
          {project.featured && <Badge variant="indigo">{t.projects.featuredBadge}</Badge>}
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {description}
        </p>

        {highlights.length > 0 && (
          <div className="space-y-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              {t.projects.highlightsTitle}
            </h4>
            <ul className="space-y-2">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {t.projects.techStackTitle}
          </h4>
          <div className="flex flex-wrap gap-2">
            {(project.techStack || []).map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <Button size="md">
                <ExternalLink className="h-4 w-4" />
                <span>{t.projects.liveDemo}</span>
              </Button>
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="md">
                <Github className="h-4 w-4" />
                <span>{t.projects.sourceCode}</span>
              </Button>
            </a>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ProjectModal;
