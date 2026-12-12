import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { uiCopy } from '../data/profile';
import { featuredProjects, secondaryProjects } from '../data/projects';
import type { Project, ProjectCategory } from '../data/types';
import { IconArrowRight, IconExternal, IconGitHub } from './Icons';

type FilterValue = 'all' | ProjectCategory;

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filters: { value: FilterValue; label: string; count: number }[] = useMemo(
    () => [
      {
        value: 'all',
        label: uiCopy.projects.filters.all[lang],
        count: featuredProjects.length,
      },
      {
        value: 'ai',
        label: uiCopy.projects.filters.ai[lang],
        count: featuredProjects.filter((p) => p.categories.includes('ai')).length,
      },
      {
        value: 'fullstack',
        label: uiCopy.projects.filters.fullstack[lang],
        count: featuredProjects.filter((p) => p.categories.includes('fullstack')).length,
      },
      {
        value: 'production',
        label: uiCopy.projects.filters.production[lang],
        count: featuredProjects.filter((p) => p.categories.includes('production')).length,
      },
    ],
    [lang]
  );

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'all') return featuredProjects;
    return featuredProjects.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="proyectos" className="section section--subtle">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">{uiCopy.projects.eyebrow[lang]}</p>
          <h2 className="section-title">{uiCopy.projects.title[lang]}</h2>
          <p className="section-subtitle">{uiCopy.projects.subtitle[lang]}</p>
        </div>

        <div className="projects-toolbar">
          <div
            className="filter-group"
            role="group"
            aria-label={lang === 'es' ? 'Filtrar proyectos por categoría' : 'Filter projects by category'}
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  id={`filter-${filter.value}`}
                  type="button"
                  className={`filter-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.value)}
                >
                  <span>{filter.label}</span>
                  <span className="filter-btn__count">{filter.count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-card__top">
                <span className="project-card__index">{project.index}</span>
                <span className={`status-badge ${project.isProduction ? 'status-badge--prod' : ''}`}>
                  {project.status[lang]}
                </span>
              </div>

              <h3 className="project-card__title">{project.title[lang]}</h3>
              <p className="project-card__summary">{project.summary[lang]}</p>

              <div className="project-card__stack" aria-label={uiCopy.projects.modal.stack[lang]}>
                {project.stack.slice(0, 6).map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 6 && (
                  <span className="tag">+{project.stack.length - 6}</span>
                )}
              </div>

              <div className="project-card__footer">
                <button
                  id={`inspect-${project.id}`}
                  type="button"
                  className="project-card__action"
                  onClick={() => onSelectProject(project)}
                >
                  <span>{uiCopy.projects.inspectButton[lang]}</span>
                  <IconArrowRight size={15} />
                </button>

                <div className="project-card__ext-links">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                      aria-label={`${uiCopy.projects.modal.viewRepo[lang]}: ${project.title[lang]}`}
                    >
                      <IconGitHub size={13} />
                      <span>Repo</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-link"
                      aria-label={`${uiCopy.projects.modal.viewDemo[lang]}: ${project.title[lang]}`}
                    >
                      <span>Demo</span>
                      <IconExternal size={12} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="secondary-projects">
          <div className="secondary-projects__header">
            <h3 className="secondary-projects__title">{uiCopy.projects.secondaryTitle[lang]}</h3>
            <p className="secondary-projects__subtitle">{uiCopy.projects.secondarySubtitle[lang]}</p>
          </div>

          <ul className="secondary-list">
            {secondaryProjects.map((item) => (
              <li key={item.id} className="secondary-list__item">
                <span className="secondary-list__name">{item.name}</span>
                <p className="secondary-list__summary">{item.summary[lang]}</p>
                <div className="secondary-list__stack">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
