import {ArrowUpRight, Code2, ExternalLink, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import type {Language, ProjectDTO} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {SpotlightCard} from './SpotlightCard';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectDTO[];
}

const CATEGORY_LABELS: Record<string, {es: string; en: string}> = {
  banking: {es: 'Core Bancario y SQL', en: 'Core Banking & SQL'},
  cloud: {es: 'Cloud y AWS', en: 'Cloud & AWS'},
  fullstack: {es: 'Angular + Spring', en: 'Angular + Spring'},
  mobile: {es: 'Móvil / Android', en: 'Mobile / Android'},
  ai: {es: 'IA & RAG', en: 'AI & RAG'},
  personal: {es: 'Personales', en: 'Personal'},
};

export function ProjectsSection({lang, projects}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectDTO | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProject) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filters = useMemo(() => {
    const items: Array<{id: string; label: string}> = [
      {id: 'all', label: lang === 'es' ? 'Todos' : 'All'},
    ];
    const seen = new Set<string>();

    for (const project of projects) {
      if (!project.category || seen.has(project.category)) continue;
      seen.add(project.category);
      const mapped = CATEGORY_LABELS[project.category];
      items.push({
        id: project.category,
        label: mapped ? mapped[lang] : project.categoryLabel,
      });
    }

    return items;
  }, [lang, projects]);

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  function markImageFailed(projectId: string) {
    setFailedImages((prev) => (prev[projectId] ? prev : {...prev, [projectId]: true}));
  }

  return (
    <section id="proyectos" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === 'es' ? 'Proyectos y arquitectura' : 'Projects & architecture'}
            </h2>
            <p className="mt-2 mb-0 text-sm text-[var(--muted)]">
              {lang === 'es'
                ? 'Sistemas financieros en producción y arquitectura desacoplada Angular + Spring Boot.'
                : 'Production financial systems and decoupled Angular + Spring Boot architecture.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'es' ? 'Filtrar proyectos' : 'Filter projects'}
            className="flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 print:hidden"
          >
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={filter === item.id}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  filter === item.id
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <SpotlightCard key={project.id} className="flex flex-col justify-between p-6 sm:p-7">
              <div>
                {project.imageUrl && !failedImages[project.id] && (
                  <div className="mb-4 aspect-video overflow-hidden rounded-xl border border-[var(--border)] bg-[#070a12]">
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <p className="mb-2 font-mono text-xs text-[var(--muted)]">
                  <span className="text-[var(--mint)]">{project.categoryLabel}</span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span className="tabular-nums">{project.status}</span>
                </p>

                <h3 className="mb-2 text-xl font-semibold text-[var(--text)]">{project.title}</h3>
                <p className="mb-3 text-sm font-medium text-[var(--accent)]">{project.context}</p>
                <p className="mb-5 text-sm leading-relaxed text-[var(--muted)]">{project.summary}</p>
              </div>

              <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <p className="m-0 min-w-0 flex-1 truncate font-mono text-xs text-[var(--muted)] print:whitespace-normal print:overflow-visible print:text-clip">
                  {project.stack.join(' · ')}
                </p>

                <div className="flex shrink-0 flex-wrap items-center gap-2 print:hidden">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent(`project-github-${project.id}`, `Proyecto GitHub: ${project.title}`)
                      }
                      aria-label={
                        lang === 'es'
                          ? `Repositorio GitHub de ${project.title}`
                          : `GitHub repository for ${project.title}`
                      }
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                    >
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent(`project-demo-${project.id}`, `Proyecto Demo: ${project.title}`)
                      }
                      aria-label={
                        lang === 'es'
                          ? `Demo en vivo de ${project.title}`
                          : `Live demo for ${project.title}`
                      }
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                    >
                      <span>Demo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)]"
                  >
                    <span>{lang === 'es' ? 'Ver detalle' : 'View details'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:hidden"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-5 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <p className="mb-1 font-mono text-xs text-[var(--mint)]">
                  {selectedProject.categoryLabel} · {selectedProject.status}
                </p>
                <h3 id="project-modal-title" className="m-0 text-2xl font-bold text-[var(--text)]">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={lang === 'es' ? 'Cerrar detalle' : 'Close details'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {selectedProject.imageUrl && !failedImages[selectedProject.id] && (
              <div className="mb-4 flex items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[#070a12]">
                <img
                  src={selectedProject.imageUrl}
                  alt={selectedProject.imageAlt || selectedProject.title}
                  onError={() => markImageFailed(selectedProject.id)}
                  className="max-h-72 w-full object-contain"
                />
              </div>
            )}

            <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{selectedProject.summary}</p>

            {(selectedProject.demoUrl || selectedProject.repoUrl) && (
              <div className="mb-5 flex flex-wrap gap-2.5">
                {selectedProject.demoUrl && (
                  <a
                    href={selectedProject.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent(
                        `project-demo-${selectedProject.id}`,
                        `Proyecto Demo (Modal): ${selectedProject.title}`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90"
                  >
                    <span>{lang === 'es' ? 'Ver demo en vivo' : 'View live demo'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}

                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent(
                        `project-github-${selectedProject.id}`,
                        `Proyecto GitHub (Modal): ${selectedProject.title}`,
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                  >
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'es' ? 'Ver código en GitHub' : 'View source on GitHub'}</span>
                  </a>
                )}
              </div>
            )}

            <div className="mb-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <p className="mb-1 font-mono text-xs font-medium text-[var(--accent)]">
                {lang === 'es' ? 'Notas de arquitectura' : 'Architecture notes'}
              </p>
              <p className="m-0 text-sm leading-relaxed text-[var(--text)]">
                {selectedProject.architectureNote}
              </p>
            </div>

            <div className="mb-5">
              <p className="mb-2 text-xs font-semibold text-[var(--text)]">
                {lang === 'es' ? 'Entregables clave' : 'Key deliverables'}
              </p>
              <ul className="m-0 list-none space-y-2 p-0">
                {selectedProject.deliverables.map((item) => (
                  <li
                    key={item}
                    className="relative pl-4 text-sm text-[var(--muted)] before:absolute before:top-[0.55rem] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--mint)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="m-0 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--muted)]">
              {selectedProject.stack.join(' · ')}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
