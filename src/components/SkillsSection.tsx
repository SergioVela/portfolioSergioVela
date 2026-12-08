import {useState} from 'react';
import type {Language, SkillCategoryDTO} from '../types/portfolio';
import {SpotlightCard} from './SpotlightCard';

interface SkillsSectionProps {
  lang: Language;
  skillCategories: SkillCategoryDTO[];
}

export function SkillsSection({lang, skillCategories}: SkillsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SkillCategoryDTO['id']>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="habilidades" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === 'es' ? 'Habilidades técnicas' : 'Technical skills'}
            </h2>
            <p className="mt-2 mb-0 text-sm text-[var(--muted)]">
              {lang === 'es'
                ? 'Stack completo consolidado en proyectos financieros, nube AWS y desarrollo móvil.'
                : 'Complete stack consolidated across financial platforms, AWS cloud, and mobile apps.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'es' ? 'Filtrar habilidades' : 'Filter skills'}
            className="flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 print:hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                selectedCategory === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {lang === 'es' ? 'Todas' : 'All'}
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={selectedCategory === cat.id}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  selectedCategory === cat.id
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => (
            <SpotlightCard key={category.id} className="p-6">
              <div className="mb-4 flex items-baseline justify-between border-b border-[var(--border)] pb-3">
                <h3 className="m-0 text-lg font-semibold text-[var(--text)]">{category.title}</h3>
                <span className="font-mono text-xs tabular-nums text-[var(--muted)]">
                  {category.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-[var(--text)]">
                {category.items.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {idx < category.items.length - 1 && (
                      <span className="text-[var(--muted)]" aria-hidden="true">
                        /
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
