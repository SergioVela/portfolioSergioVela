import {ExternalLink} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {CertificationDTO, Language} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {SpotlightCard} from './SpotlightCard';

interface CertificationsSectionProps {
  lang: Language;
  certifications: CertificationDTO[];
}

function IssuerEmblem({issuer, issuerKey}: {issuer: string; issuerKey: CertificationDTO['issuerKey']}) {
  if (issuerKey === 'google') {
    return (
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-white/95"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.88z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.15-4.05 1.15-3.12 0-5.77-2.11-6.72-4.96H1.29v3.1A12 12 0 0 0 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.63H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.37l3.99-3.1z"
          />
          <path
            fill="#EA4335"
            d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.63l3.99 3.1c.95-2.85 3.6-4.96 6.72-4.96z"
          />
        </svg>
      </div>
    );
  }

  if (issuerKey === 'mongodb') {
    return (
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path
            fill="#10AA50"
            d="M12.4 2.1c-.2-.2-.6-.2-.8 0C9.7 4 6.2 8.2 6.2 13.4c0 3.7 2.2 6.5 4.8 7.6v1.9c0 .3.2.5.5.5h1c.3 0 .5-.2.5-.5V21c2.6-1.1 4.8-3.9 4.8-7.6 0-5.2-3.5-9.4-5.4-11.3z"
          />
        </svg>
      </div>
    );
  }

  if (issuerKey === 'santander') {
    return (
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path
            fill="#EC0000"
            d="M12.6 3.2c-.5 1.8.8 3.2 2.2 4.3 1.7 1.3 3.2 2.7 3.2 5.4 0 3.4-2.7 6.1-6 6.1s-6-2.7-6-6.1c0-2.1 1.1-3.9 2.7-5.2-.3 1.6.7 2.8 1.8 3.7.8.7 1.6 1.4 1.6 2.6 0 .9-.6 1.7-1.5 1.9 1.5-.2 2.7-1.4 2.7-3 0-1.9-1.4-3-2.5-4.1-1-1-1.6-2.2-.8-3.9.4-.8 1.5-1.5 2.6-1.7z"
          />
        </svg>
      </div>
    );
  }

  if (issuerKey === 'alura') {
    return (
      <div
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-[#051933] font-mono text-sm font-bold text-[#6bd1ff]"
      >
        al
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] font-mono text-xs font-bold text-[var(--accent)]"
    >
      {issuer.slice(0, 2).toUpperCase()}
    </div>
  );
}

export function CertificationsSection({lang, certifications}: CertificationsSectionProps) {
  const [selectedIssuer, setSelectedIssuer] = useState<string>('all');

  const issuers = useMemo(
    () => Array.from(new Set(certifications.map((cert) => cert.issuer))),
    [certifications],
  );

  const visibleCertifications =
    selectedIssuer === 'all'
      ? certifications
      : certifications.filter((cert) => cert.issuer === selectedIssuer);

  return (
    <section id="certificaciones" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === 'es' ? 'Licencias y certificaciones' : 'Licenses & certifications'}
            </h2>
            <p className="m-0 text-sm text-[var(--muted)]">
              {lang === 'es'
                ? 'Credenciales verificables e insignias técnicas en Cloud, IA y bases de datos.'
                : 'Verifiable credentials and technical badges across Cloud, AI, and databases.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'es' ? 'Filtrar certificaciones por emisor' : 'Filter certifications by issuer'}
            className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1 print:hidden"
          >
            <button
              type="button"
              onClick={() => setSelectedIssuer('all')}
              aria-pressed={selectedIssuer === 'all'}
              className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                selectedIssuer === 'all'
                  ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                  : 'text-[var(--muted)] hover:text-[var(--text)]'
              }`}
            >
              {lang === 'es' ? 'Todas' : 'All'}
            </button>
            {issuers.map((issuer) => {
              const active = selectedIssuer === issuer;
              return (
                <button
                  key={issuer}
                  type="button"
                  onClick={() => setSelectedIssuer(issuer)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {issuer}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {visibleCertifications.map((cert) => (
            <SpotlightCard key={cert.id} className="p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <IssuerEmblem issuer={cert.issuer} issuerKey={cert.issuerKey} />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="m-0 text-base font-semibold text-[var(--text)] sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-0.5 mb-0 text-sm font-medium text-[var(--text)]">{cert.issuer}</p>
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackEvent(`cert-credential-${cert.id}`, `Credencial: ${cert.title}`)}
                        className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)] print:hidden"
                      >
                        <span>{lang === 'es' ? 'Ver credencial' : 'Show credential'}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <p className="mt-1.5 mb-0 break-words font-mono text-xs text-[var(--muted)]">
                    <span>
                      {lang === 'es' ? 'Expedición:' : 'Issued'} {cert.issuedDate}
                    </span>
                    {cert.credentialId && (
                      <span>
                        {' '}
                        · {lang === 'es' ? 'ID de credencial:' : 'Credential ID:'} {cert.credentialId}
                      </span>
                    )}
                  </p>

                  {cert.summary && (
                    <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[var(--muted)]">{cert.summary}</p>
                  )}

                  {cert.skills.length > 0 && (
                    <p className="mt-3 mb-0 border-t border-[var(--border)] pt-2.5 font-mono text-xs text-[var(--muted)]">
                      <span className="text-[var(--accent)]">
                        {lang === 'es' ? 'Aptitudes:' : 'Skills:'}
                      </span>{' '}
                      {cert.skills.join(' · ')}
                    </p>
                  )}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
