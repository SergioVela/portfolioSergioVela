import type {ExperienceDTO, Language} from '../types/portfolio';
import {SpotlightCard} from './SpotlightCard';

interface ExperienceSectionProps {
  lang: Language;
  experiences: ExperienceDTO[];
}

export function ExperienceSection({lang, experiences}: ExperienceSectionProps) {
  return (
    <section id="experiencia" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
          {lang === 'es' ? 'Experiencia profesional' : 'Professional experience'}
        </h2>

        <div className="relative space-y-5 pl-5 sm:pl-7 before:absolute before:top-6 before:bottom-6 before:left-[0.3rem] sm:before:left-[0.42rem] before:w-[2px] before:rounded-full before:bg-[linear-gradient(to_bottom,var(--accent),color-mix(in_srgb,var(--accent)_14%,transparent))]">
          {experiences.map((exp) => (
            <div key={exp.id} className="relative min-w-0">
              <span
                aria-hidden="true"
                className="absolute top-6 -left-[1.28rem] sm:top-7 sm:-left-[1.68rem] h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
              />

              <SpotlightCard className="p-5 sm:p-7">
                <div className="mb-4 flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="m-0 text-xl font-semibold text-[var(--text)]">{exp.role}</h3>
                    <p className="mt-1 mb-0 text-sm font-medium text-[var(--muted)]">
                      <span>{exp.company}</span>
                      {exp.companySubtitle && (
                        <>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{exp.companySubtitle}</span>
                        </>
                      )}
                    </p>
                  </div>

                  <p className="m-0 shrink-0 font-mono text-xs tabular-nums text-[var(--accent)]">
                    <span>{exp.period}</span>
                    <span className="mx-2 text-[var(--muted)]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[var(--muted)]">{exp.modality}</span>
                  </p>
                </div>

                <ul className="m-0 space-y-2.5 p-0 list-none">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="relative pl-4 text-sm leading-relaxed text-[var(--muted)] sm:text-[0.95rem] before:absolute before:top-[0.62rem] before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-[var(--mint)]"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 mb-0 border-t border-[var(--border)] pt-3.5 font-mono text-xs text-[var(--muted)]">
                  {exp.stack.join(' · ')}
                </p>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
