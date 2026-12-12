import { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { uiCopy } from '../data/profile';
import type { Project } from '../data/types';
import { IconClose, IconExternal, IconGitHub, IconImage } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;

    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      lastFocusedRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasLinks = Boolean(project.repoUrl || project.demoUrl);
  const hasImages = Boolean(project.images && project.images.length > 0);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        id="project-detail-modal"
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-header">
          <div>
            <div className="modal-header__meta">
              <span className="project-card__index">{project.index}</span>
              <span className={`status-badge ${project.isProduction ? 'status-badge--prod' : ''}`}>
                {project.status[lang]}
              </span>
            </div>
            <h3 id="project-modal-title" className="modal-header__title">
              {project.title[lang]}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            id="modal-close-btn"
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label={uiCopy.projects.modal.close[lang]}
          >
            <IconClose />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-grid">
            <div className="modal-block">
              <span className="modal-block__label">{uiCopy.projects.modal.problem[lang]}</span>
              <p className="modal-block__text">{project.problem[lang]}</p>
            </div>

            <div className="modal-block">
              <span className="modal-block__label">{uiCopy.projects.modal.impact[lang]}</span>
              <p className="modal-block__text">{project.impact[lang]}</p>
            </div>
          </div>

          <div className="modal-block">
            <span className="modal-block__label">{uiCopy.projects.modal.solution[lang]}</span>
            <p className="modal-block__text">{project.solution[lang]}</p>
          </div>

          <div className="modal-block">
            <span className="modal-block__label">{uiCopy.projects.modal.architecture[lang]}</span>
            <ul className="modal-highlights">
              {project.architectureHighlights[lang].map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <div className="modal-block">
            <span className="modal-block__label">{uiCopy.projects.modal.stack[lang]}</span>
            <div className="project-card__stack">
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-block">
            <span className="modal-block__label">{uiCopy.projects.modal.mediaTitle[lang]}</span>
            {hasImages ? (
              <div className="modal-gallery">
                {project.images!.map((img) => (
                  <figure key={img.src}>
                    <img src={img.src} alt={img.alt[lang]} loading="lazy" />
                    {img.caption && <figcaption>{img.caption[lang]}</figcaption>}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="modal-media-placeholder">
                <IconImage />
                <span>{uiCopy.projects.modal.mediaPlaceholder[lang]}</span>
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          {!hasLinks && (
            <p className="modal-footer__note">{uiCopy.projects.modal.privateNote[lang]}</p>
          )}

          <div className="modal-footer__actions">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary btn--sm"
              >
                <IconGitHub size={14} />
                <span>{uiCopy.projects.modal.viewRepo[lang]}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <span>{uiCopy.projects.modal.viewDemo[lang]}</span>
                <IconExternal size={14} />
              </a>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={onClose}>
              {uiCopy.projects.modal.close[lang]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
