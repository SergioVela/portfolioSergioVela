import {ArrowDownToLine, Check, Moon, Share2, Sun} from 'lucide-react';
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

type CodeTab = 'spring' | 'sql';

export function HeroSection({
  lang,
  theme,
  profile,
  highlights,
  onChangeLang,
  onToggleTheme,
}: HeroSectionProps) {
  const [activeCodeTab, setActiveCodeTab] = useState<CodeTab>('spring');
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

          {/* Right column: Interactive code card + dual summary cards */}
          <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
            <SpotlightCard className="flex-1 p-0">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-5 py-3">
                <div role="tablist" aria-label="Code preview" className="flex items-center gap-1 rounded-lg bg-[var(--surface-2)] p-0.5 print:hidden">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeCodeTab === 'spring'}
                    onClick={() => setActiveCodeTab('spring')}
                    className={`whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors duration-150 ${
                      activeCodeTab === 'spring'
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    PortfolioController.java
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeCodeTab === 'sql'}
                    onClick={() => setActiveCodeTab('sql')}
                    className={`whitespace-nowrap rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors duration-150 ${
                      activeCodeTab === 'sql'
                        ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                        : 'text-[var(--muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    reporte_multimoneda.sql
                  </button>
                </div>
                <span className="font-mono text-xs text-[var(--muted)]">
                  {activeCodeTab === 'spring' ? 'Spring Boot 3' : 'SQL Core Bancario'}
                </span>
              </div>

              {activeCodeTab === 'spring' ? (
                <pre className="m-0 overflow-x-auto px-5 py-4 font-mono text-[0.82rem] leading-7 text-[var(--text)]">
                  <code>
                    <span className="text-[var(--code-type)]">@RestController</span>
                    {'\n'}
                    <span className="text-[var(--code-type)]">@RequestMapping</span>(
                    <span className="text-[var(--code-str)]">&quot;/api/v1&quot;</span>){'\n'}
                    <span className="text-[var(--code-type)]">@CrossOrigin</span>(origins ={' '}
                    <span className="text-[var(--code-str)]">&quot;http://localhost:4200&quot;</span>){'\n'}
                    <span className="text-[var(--code-key)]">public class</span> PortfolioController {'{\n'}
                    {'  '}
                    <span className="text-[var(--code-type)]">@GetMapping</span>(
                    <span className="text-[var(--code-str)]">&quot;/portfolio&quot;</span>){'\n'}
                    {'  '}
                    <span className="text-[var(--code-key)]">public</span> ResponseEntity&lt;PortfolioDTO&gt; get(
                    {'\n'}
                    {'      '}
                    <span className="text-[var(--code-type)]">@RequestParam</span> String lang) {'{\n'}
                    {'    '}
                    <span className="text-[var(--code-key)]">return</span> ResponseEntity.ok(service.find(lang));
                    {'\n'}
                    {'  }\n'}
                    {'}'}
                  </code>
                </pre>
              ) : (
                <pre className="m-0 overflow-x-auto px-5 py-4 font-mono text-[0.82rem] leading-7 text-[var(--text)]">
                  <code>
                    <span className="italic text-[var(--muted)]">-- Validación multimoneda SAFI (MXN / USD)</span>
                    {'\n'}
                    <span className="text-[var(--code-key)]">SELECT</span> c.ClienteID, m.MonedaCodigo,{'\n'}
                    {'       '}
                    <span className="text-[var(--code-key)]">SUM</span>(m.MontoBase) <span className="text-[var(--code-key)]">AS</span> SaldoBase,{'\n'}
                    {'       '}
                    <span className="text-[var(--code-key)]">SUM</span>(m.MontoBase / tc.TipoCambio) <span className="text-[var(--code-key)]">AS</span> SaldoUSD{'\n'}
                    <span className="text-[var(--code-key)]">FROM</span> Clientes c{'\n'}
                    <span className="text-[var(--code-key)]">JOIN</span> Movimientos m <span className="text-[var(--code-key)]">ON</span> m.ClienteID = c.ClienteID{'\n'}
                    <span className="text-[var(--code-key)]">JOIN</span> TiposCambio tc <span className="text-[var(--code-key)]">ON</span> tc.Fecha = m.FechaOperacion{'\n'}
                    <span className="text-[var(--code-key)]">WHERE</span> m.Estatus = <span className="text-[var(--code-str)]">&apos;VIGENTE&apos;</span>{'\n'}
                    <span className="text-[var(--code-key)]">GROUP BY</span> c.ClienteID, m.MonedaCodigo;
                  </code>
                </pre>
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
