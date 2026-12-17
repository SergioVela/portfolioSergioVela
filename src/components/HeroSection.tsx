import {ArrowDownToLine, Briefcase, Check, Cpu, Moon, Share2, Sun} from 'lucide-react';
import {useState} from 'react';
import type {HighlightMetric, Language, ProfileDTO, Theme} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {sharePortfolio} from '../utils/sharePortfolio';
import {SpotlightCard} from './SpotlightCard';

interface HeroSectionProps {
  lang: Language;
  theme: Theme;
  profile: ProfileDTO;
  highlights: HighlightMetric[];
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
}

type HeroPerspective = 'hr' | 'tech';

export function HeroSection({
  lang,
  theme,
  profile,
  highlights,
  onChangeLang,
  onToggleTheme,
}: HeroSectionProps) {
  const [perspective, setPerspective] = useState<HeroPerspective>('hr');
  const [shareState, setShareState] = useState<'idle' | 'shared' | 'copied'>('idle');

  async function handleShare() {
    const result = await sharePortfolio(lang, profile.fullName);
    if (result === 'shared' || result === 'copied') {
      setShareState(result);
      window.setTimeout(() => setShareState('idle'), 2200);
    }
  }

  return (
    <section id="inicio" className="relative overflow-hidden py-10 sm:py-14 lg:py-16">
      <div className="hero-dot-grid pointer-events-none absolute inset-0 -z-10 print:hidden" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Utility bar: unboxed location metadata + ES/EN and theme toggles */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-4 print:mb-4 print:pb-2">
          <p className="m-0 text-sm text-[var(--muted)]">
            <span>{profile.location}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span className="text-[var(--text)]">{profile.availability}</span>
          </p>

          <div className="flex items-center gap-2 print:hidden">
            <div
              role="group"
              aria-label={lang === 'es' ? 'Idioma' : 'Language'}
              className="inline-flex rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5"
            >
              <button
                type="button"
                onClick={() => onChangeLang('es')}
                aria-pressed={lang === 'es'}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  lang === 'es'
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                aria-pressed={lang === 'en'}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? lang === 'es'
                    ? 'Cambiar a tema claro'
                    : 'Switch to light theme'
                  : lang === 'es'
                    ? 'Cambiar a tema oscuro'
                    : 'Switch to dark theme'
              }
              className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text)] transition-colors duration-150 hover:border-[var(--accent)]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Claro' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'es' ? 'Oscuro' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Split */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex min-w-0 flex-col justify-center lg:col-span-6">
            <p className="mb-3 text-base font-medium tracking-tight text-[var(--mint)] sm:text-lg">
              {profile.headline}
            </p>
            <h1 className="mb-5 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em] text-[var(--text)]">
              {profile.firstName} {profile.lastName}
            </h1>
            <p className="mb-3 font-mono text-sm text-[var(--accent)]">{profile.roleLine}</p>
            <p className="mb-7 max-w-xl text-base leading-relaxed text-[var(--muted)] sm:text-[1.0625rem]">
              {profile.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 print:hidden">
              <a
                href="#experiencia"
                className="inline-flex shrink-0 whitespace-nowrap rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90"
              >
                {lang === 'es' ? 'Ver experiencia' : 'View experience'}
              </a>
              <a
                href="#proyectos"
                className="inline-flex shrink-0 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
              >
                {lang === 'es' ? 'Ver proyectos' : 'View projects'}
              </a>
              <a
                href={profile.cvPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Sergio_Velasco_Desarrollador_FullStack.pdf"
                onClick={() => trackEvent('cv-download-hero', 'Descarga CV PDF (Hero)')}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-transparent px-3 py-2.5 text-sm font-medium text-[var(--muted)] no-underline transition-colors duration-150 hover:text-[var(--text)]"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'es' ? 'CV en PDF' : 'CV PDF'}</span>
              </a>
              <button
                type="button"
                onClick={handleShare}
                aria-label={lang === 'es' ? 'Compartir portafolio' : 'Share portfolio'}
                className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                  shareState !== 'idle'
                    ? 'border-[var(--mint)] text-[var(--mint)]'
                    : 'border-transparent text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {shareState !== 'idle' ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {shareState === 'shared'
                    ? lang === 'es'
                      ? 'Compartido'
                      : 'Shared'
                    : shareState === 'copied'
                      ? lang === 'es'
                        ? 'Enlace copiado'
                        : 'Link copied'
                      : lang === 'es'
                        ? 'Compartir'
                        : 'Share'}
                </span>
              </button>
            </div>
          </div>

          {/* Right column: Interactive HR / Tech Lead switcher + dual summary cards */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
            <SpotlightCard className="flex flex-1 flex-col p-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
                <div
                  role="tablist"
                  aria-label={lang === 'es' ? 'Perspectiva del perfil' : 'Profile perspective'}
                  className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface-2)] p-0.5 print:hidden"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={perspective === 'hr'}
                    onClick={() => {
                      setPerspective('hr');
                      trackEvent('hero-perspective-hr', 'Hero: Vista RR. HH.');
                    }}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                      perspective === 'hr'
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'es' ? 'Vista RR. HH.' : 'HR View'}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={perspective === 'tech'}
                    onClick={() => {
                      setPerspective('tech');
                      trackEvent('hero-perspective-tech', 'Hero: Vista Tech Lead');
                    }}
                    className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                      perspective === 'tech'
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'es' ? 'Vista Tech Lead' : 'Tech Lead View'}</span>
                  </button>
                </div>

                <span className="font-mono text-xs text-[var(--mint)]">
                  {perspective === 'hr'
                    ? lang === 'es'
                      ? '5+ años · FinTech'
                      : '5+ yrs · FinTech'
                    : 'AWS · Spring · SQL'}
                </span>
              </div>

              {perspective === 'hr' ? (
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--mint)]">
                        {lang === 'es' ? '2 años · SOFIPA' : '2 yrs · SOFIPA'}
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Liderazgo técnico' : 'Technical leadership'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Desarrollador líder en seguimiento mensual de KPIs, objetivos Q y coordinación técnica.'
                          : 'Lead developer driving monthly KPIs, quarterly (Q) goals, and team alignment.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--mint)]">
                        {lang === 'es' ? 'ITIL · SLA 2021–2026' : 'ITIL · SLA 2021–2026'}
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Estabilidad operativa' : 'Production stability'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Reducción sostenida de tickets e incidencias con Buró, Círculo de Crédito y SMS.'
                          : 'Sustained ticket reduction across core ops and credit bureau / SMS vendors.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                        {lang === 'es' ? 'Híbrido / Remoto' : 'Hybrid / Remote'}
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Disponibilidad e idiomas' : 'Availability & languages'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Disponible para vacantes y proyectos. Español nativo e Inglés técnico.'
                          : 'Open to full-time roles and projects. Native Spanish, technical English.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                        {lang === 'es' ? 'Vigentes · Verificadas' : 'Verified credentials'}
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Google Cloud & MongoDB' : 'Google Cloud & MongoDB'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Gemini for DevOps Engineers, Cloud Data y MongoDB Node.js Path.'
                          : 'Gemini for DevOps Engineers, Cloud Data & MongoDB Node.js Path.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                    <span>
                      {lang === 'es'
                        ? 'Enfoque: impacto de negocio, continuidad y entrega en Scrum.'
                        : 'Focus: business continuity, SLA delivery & Scrum execution.'}
                    </span>
                    <a
                      href="#certificaciones"
                      className="font-semibold text-[var(--accent)] no-underline hover:underline"
                    >
                      {lang === 'es' ? 'Ver certificaciones →' : 'View certifications →'}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                        AWS · Docker · CI/CD
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Arquitectura Cloud AWS' : 'AWS Cloud Architecture'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Migración on-premise a AWS con ECR, CodeBuild, CodeCommit, RDS y S3.'
                          : 'On-premise migration to AWS using ECR, CodeBuild, CodeCommit, RDS & S3.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                        Java 21 · Spring Boot 3
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Backend & Microservicios' : 'Backend & Microservices'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'APIs REST con Spring Boot y NestJS, JSP e integraciones externas.'
                          : 'REST APIs with Spring Boot & NestJS, JSP and external integrations.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--mint)]">
                        SQL · SAFI · MXN/USD
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'SQL & Core Bancario' : 'SQL & Core Banking'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'Stored procedures SQL, validación multimoneda y reportes Excel/PDF.'
                          : 'SQL stored procedures, multi-currency logic & regulatory Excel/PDF.'}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-2)] p-3.5">
                      <p className="m-0 font-mono text-[11px] font-semibold uppercase tracking-wide text-[var(--mint)]">
                        Angular · SQLite · Retrofit
                      </p>
                      <h2 className="mt-1 mb-1 text-sm font-semibold text-[var(--text)]">
                        {lang === 'es' ? 'Frontend & Android offline' : 'Frontend & Android offline'}
                      </h2>
                      <p className="m-0 text-xs leading-relaxed text-[var(--muted)]">
                        {lang === 'es'
                          ? 'SPAs en Angular y apps Android Java online-offline con impresión Bluetooth.'
                          : 'Angular SPAs and online-offline Android Java apps with Bluetooth print.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                    <span>
                      {lang === 'es'
                        ? 'Enfoque: alta disponibilidad, SQL de alto volumen y contenedores.'
                        : 'Focus: high availability, heavy SQL & containerized deployments.'}
                    </span>
                    <a
                      href="#habilidades"
                      className="font-semibold text-[var(--accent)] no-underline hover:underline"
                    >
                      {lang === 'es' ? 'Ver stack técnico →' : 'View technical stack →'}
                    </a>
                  </div>
                </div>
              )}
            </SpotlightCard>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SpotlightCard className="p-4">
                <p className="m-0 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text)]">
                  {lang === 'es' ? 'Core bancario y SOFIPO' : 'Core banking & SOFIPO'}
                </p>
                <p className="mt-1 mb-0 text-sm text-[var(--muted)]">
                  {lang === 'es'
                    ? 'SAFI, multimoneda, créditos y reportes regulatorios'
                    : 'SAFI, multi-currency, credit modules & regulatory reports'}
                </p>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <p className="m-0 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--text)]">
                  {lang === 'es' ? 'Arquitectura desacoplada' : 'Decoupled architecture'}
                </p>
                <p className="mt-1 mb-0 text-sm text-[var(--muted)]">
                  {lang === 'es'
                    ? 'Cliente Angular preparado para APIs Spring Boot'
                    : 'Angular client engineered for Spring Boot REST APIs'}
                </p>
              </SpotlightCard>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quantitative highlights strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <SpotlightCard key={item.label} className="p-5">
              <p className="m-0 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight tabular-nums text-[var(--text)]">
                {item.value}
              </p>
              <p className="mt-1 mb-0 text-sm font-semibold text-[var(--accent)]">{item.label}</p>
              <p className="mt-1 mb-0 text-xs leading-relaxed text-[var(--muted)]">{item.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
