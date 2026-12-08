import {ArrowDownToLine, Check, Copy, Send, Share2} from 'lucide-react';
import {type FormEvent, useState} from 'react';
import {portfolioApi} from '../services/portfolioApi';
import type {ContactResponseDTO, Language, ProfileDTO} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {sharePortfolio} from '../utils/sharePortfolio';

interface ContactSectionProps {
  lang: Language;
  profile: ProfileDTO;
}

export function ContactSection({lang, profile}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'shared' | 'copied'>('idle');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [receipt, setReceipt] = useState<ContactResponseDTO | null>(null);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      trackEvent('contact-email-copy', 'Correo copiado (1 clic)');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API fallback omitted intentionally
    }
  }

  async function handleShare() {
    const result = await sharePortfolio(lang, profile.fullName);
    if (result === 'shared' || result === 'copied') {
      setShareState(result);
      window.setTimeout(() => setShareState('idle'), 2200);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage('');
    setReceipt(null);

    try {
      const response = await portfolioApi.sendContactMessage({
        name,
        email,
        subject,
        message,
      });
      setReceipt(response);
      trackEvent('contact-form-submitted', 'Formulario de contacto enviado');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : lang === 'es'
            ? 'No fue posible enviar el mensaje.'
            : 'Unable to send message.',
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contacto" className="py-14 sm:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="contact-banner-surface rounded-2xl border p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="mb-3 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                  {lang === 'es' ? 'Hablemos' : "Let's talk"}
                </h2>
                <p className="mb-6 text-base leading-relaxed text-[var(--muted)]">
                  {lang === 'es'
                    ? 'Si buscas un Desarrollador Full-Stack Java / Spring Boot / Angular / SQL o quieres conversar sobre un proyecto en el sector financiero, escríbeme.'
                    : 'If you are looking for a Java / Spring Boot / Angular / SQL Full-Stack Developer or want to discuss a financial systems project, reach out.'}
                </p>

                <div className="space-y-3 border-t border-[var(--border)] pt-5 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">{lang === 'es' ? 'Correo' : 'Email'}</span>
                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${profile.email}`}
                        onClick={() => trackEvent('link-email-contact', 'Clic en correo (Contacto)')}
                        className="font-mono text-xs text-[var(--text)] underline-offset-4 hover:text-[var(--accent)]"
                      >
                        {profile.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={lang === 'es' ? 'Copiar correo' : 'Copy email'}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] print:hidden"
                      >
                        {copiedEmail ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">{lang === 'es' ? 'Teléfono' : 'Phone'}</span>
                    <a
                      href="tel:+522212584361"
                      onClick={() => trackEvent('link-phone-contact', 'Clic en teléfono (Contacto)')}
                      className="font-mono text-xs tabular-nums text-[var(--text)] hover:text-[var(--accent)]"
                    >
                      {profile.phone}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">LinkedIn</span>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('link-linkedin-contact', 'Clic en LinkedIn (Contacto)')}
                      className="min-w-0 break-all font-mono text-xs text-[var(--accent)] underline-offset-4"
                    >
                      {profile.linkedinLabel}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">GitHub</span>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('link-github-contact', 'Clic en GitHub (Contacto)')}
                      className="min-w-0 break-all font-mono text-xs text-[var(--accent)] underline-offset-4"
                    >
                      {profile.githubLabel}
                    </a>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[var(--muted)]">{lang === 'es' ? 'Ubicación' : 'Location'}</span>
                    <span className="text-right text-xs text-[var(--text)]">{profile.location}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 print:hidden">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={() => trackEvent('link-email-cta', 'Clic en correo directo (Contacto)')}
                  className="inline-flex shrink-0 whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90"
                >
                  {lang === 'es' ? 'Enviar correo directo' : 'Send direct email'}
                </a>
                <a
                  href={profile.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="CV_Sergio_Velasco_Desarrollador_FullStack.pdf"
                  onClick={() => trackEvent('cv-download-contact', 'Descarga CV PDF (Contacto)')}
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'es' ? 'CV en PDF' : 'CV PDF'}</span>
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={lang === 'es' ? 'Compartir portafolio' : 'Share portfolio'}
                  className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                    shareState !== 'idle'
                      ? 'border-[var(--mint)] bg-[var(--surface)] text-[var(--mint)]'
                      : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]'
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
                          ? 'Compartir portafolio'
                          : 'Share portfolio'}
                  </span>
                </button>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6 lg:col-span-7 print:hidden"
            >
              <p className="mb-4 font-mono text-xs text-[var(--muted)]">
                POST /api/v1/contact
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {lang === 'es' ? 'Nombre' : 'Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'es' ? 'Tu nombre' : 'Your name'}
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                    {lang === 'es' ? 'Correo electrónico' : 'Email address'}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                  {lang === 'es' ? 'Asunto' : 'Subject'}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  maxLength={160}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={
                    lang === 'es'
                      ? 'Vacante Full-Stack / Proyecto Spring Boot + Angular'
                      : 'Full-Stack role / Spring Boot + Angular project'
                  }
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-[var(--text)]">
                  {lang === 'es' ? 'Mensaje' : 'Message'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  minLength={8}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'es'
                      ? 'Cuéntame sobre el equipo, el proyecto o la vacante...'
                      : 'Tell me about the team, project, or opportunity...'
                  }
                  className="w-full resize-y rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {errorMessage && (
                <p role="alert" className="mt-3 mb-0 text-xs font-medium text-rose-400">
                  {errorMessage}
                </p>
              )}

              {receipt && (
                <div
                  role="status"
                  className="mt-3 rounded-lg border border-[var(--mint)]/40 bg-[var(--mint)]/10 px-3.5 py-2.5 text-xs text-[var(--text)]"
                >
                  <span className="font-semibold text-[var(--mint)]">{receipt.status}</span> ·{' '}
                  {receipt.message} ({receipt.id.slice(0, 8)})
                </div>
              )}

              <div className="mt-5 flex justify-end">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-text)] transition-opacity duration-150 hover:opacity-90 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitting
                      ? lang === 'es'
                        ? 'Enviando...'
                        : 'Sending...'
                      : lang === 'es'
                        ? 'Enviar mensaje'
                        : 'Send message'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
