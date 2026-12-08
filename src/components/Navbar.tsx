import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import type {Language} from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  activeSection: string;
}

const NAV_ITEMS: Array<{id: string; es: string; en: string}> = [
  {id: 'sobre-mi', es: 'Sobre mí', en: 'About'},
  {id: 'experiencia', es: 'Experiencia', en: 'Experience'},
  {id: 'proyectos', es: 'Proyectos', en: 'Projects'},
  {id: 'habilidades', es: 'Habilidades', en: 'Skills'},
  {id: 'certificaciones', es: 'Certificaciones', en: 'Certifications'},
  {id: 'publicaciones', es: 'Publicaciones', en: 'Posts'},
];

export function Navbar({lang, activeSection}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--bg)_82%,transparent)] backdrop-blur-lg print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#inicio"
          className="shrink-0 whitespace-nowrap font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-[var(--text)] no-underline"
        >
          Sergio Velasco
        </a>

        <nav aria-label={lang === 'es' ? 'Secciones principales' : 'Main sections'} className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium no-underline transition-colors duration-150 ${
                  isActive
                    ? 'border-[var(--accent)] text-[var(--text)]'
                    : 'border-transparent text-[var(--muted)] hover:border-[var(--border)] hover:text-[var(--text)]'
                }`}
              >
                {lang === 'es' ? item.es : item.en}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contacto"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90 sm:inline-flex"
          >
            {lang === 'es' ? 'Contacto' : 'Contact'}
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={lang === 'es' ? 'Abrir menú' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-3 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium no-underline ${
                  activeSection === item.id
                    ? 'bg-[var(--surface-2)] text-[var(--text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {lang === 'es' ? item.es : item.en}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 rounded-lg bg-[var(--accent)] px-3 py-2.5 text-center text-sm font-semibold text-[var(--accent-text)] no-underline"
            >
              {lang === 'es' ? 'Contacto' : 'Contact'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
