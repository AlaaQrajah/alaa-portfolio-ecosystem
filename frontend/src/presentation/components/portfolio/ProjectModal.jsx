import { CheckCircle2, ExternalLink, Layers } from 'lucide-react';
import { GithubIcon } from '../ui/BrandIcons.jsx';
import Modal from '../ui/Modal.jsx';
import Badge from '../ui/Badge.jsx';
import Button from '../ui/Button.jsx';

export function ProjectModal({ project, isOpen, onClose, labels }) {
  if (!project) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={project.title} maxWidth="max-w-2xl">
      <div className="space-y-6">
        {project.imageUrl && (
          <div
            className="overflow-hidden border"
            style={{
              borderRadius: 'var(--radius-button)',
              borderColor: 'var(--card-border)',
              backgroundColor: 'var(--bg-primary)',
            }}
          >
            <img
              src={project.imageUrl}
              alt={project.title}
              loading="lazy"
              className="max-h-64 w-full object-cover"
              onError={(e) => {
                e.currentTarget.parentElement.style.display = 'none';
              }}
            />
          </div>
        )}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="cyan">
            <Layers className="h-3.5 w-3.5" />
            {project.categoryLabel}
          </Badge>
          {project.featured && <Badge variant="indigo">{labels.featuredBadge}</Badge>}
        </div>

        <p
          className="text-sm sm:text-base leading-relaxed opacity-90"
          style={{ color: 'var(--text-secondary)' }}
        >
          {project.longDescription || project.description}
        </p>

        {project.highlights?.length > 0 && (
          <div className="theme-surface-soft space-y-3 p-4">
            <h4
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--text-primary)' }}
            >
              {labels.highlightsTitle}
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--accent-secondary)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2.5">
          <h4
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--text-primary)' }}
          >
            {labels.techStackTitle}
          </h4>
          <div className="flex flex-wrap gap-2">
            {(project.techStack || []).map((tech) => (
              <Badge key={tech} variant="default">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-3 border-t pt-4"
          style={{ borderColor: 'var(--card-border)' }}
        >
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer">
              <Button size="md">
                <ExternalLink className="h-4 w-4" />
                <span>{labels.liveDemo}</span>
              </Button>
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer">
              <Button variant="secondary" size="md">
                <GithubIcon className="h-4 w-4" />
                <span>{labels.sourceCode}</span>
              </Button>
            </a>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ProjectModal;
