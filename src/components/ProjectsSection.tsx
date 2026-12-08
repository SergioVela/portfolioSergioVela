import {ArrowUpRight, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import type {Language, ProjectDTO} from '../types/portfolio';
import {SpotlightCard} from './SpotlightCard';

interface ProjectsSectionProps {
  lang: Language;
  projects: ProjectDTO[];
}

type ProjectFilter = 'all' | 'banking' | 'cloud' | 'fullstack';

export function ProjectsSection({lang, projects}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectDTO | null>(null);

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

  const filters: Array<{id: ProjectFilter; es: string; en: string}> = [
    {id: 'all', es: 'Todos', en: 'All'},
    {id: 'banking', es: 'Core Bancario y SQL', en: 'Core Banking & SQL'},
    {id: 'cloud', es: 'Cloud y AWS', en: 'Cloud & AWS'},
    {id: 'fullstack', es: 'Angular + Spring', en: 'Angular + Spring'},
  ];

  const visibleProjects =
    filter === 'all' ? projects : projects.filter((project) => project.category === filter);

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
            className="flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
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
                {lang === 'es' ? item.es : item.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <SpotlightCard key={project.id} className="flex flex-col justify-between p-6 sm:p-7">
              <div>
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

              <div className="flex min-w-0 items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <p className="m-0 min-w-0 flex-1 truncate font-mono text-xs text-[var(--muted)]">
                  {project.stack.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)]"
                >
                  <span>{lang === 'es' ? 'Ver detalle' : 'View details'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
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

            <p className="mb-4 text-sm leading-relaxed text-[var(--muted)]">{selectedProject.summary}</p>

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
              <ul className="m-0 space-y-2 p-0 list-none">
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
