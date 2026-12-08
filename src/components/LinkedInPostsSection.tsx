import {ExternalLink, MessageSquareQuote} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {Language, LinkedInPostDTO} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {resolveLinkedInEmbedUrl} from '../utils/linkedinEmbed';
import {SpotlightCard} from './SpotlightCard';

interface LinkedInPostsSectionProps {
  lang: Language;
  posts: LinkedInPostDTO[];
  linkedinUrl: string;
}

export function LinkedInPostsSection({lang, posts, linkedinUrl}: LinkedInPostsSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');

  const resolvedPosts = useMemo(
    () =>
      posts
        .map((post) => ({
          ...post,
          safeEmbedUrl: resolveLinkedInEmbedUrl(post.embedUrl),
        }))
        .filter((post): post is LinkedInPostDTO & {safeEmbedUrl: string} => Boolean(post.safeEmbedUrl)),
    [posts],
  );

  const topics = useMemo(
    () => Array.from(new Set(resolvedPosts.map((post) => post.topic).filter(Boolean))),
    [resolvedPosts],
  );

  const visiblePosts =
    selectedTopic === 'all'
      ? resolvedPosts
      : resolvedPosts.filter((post) => post.topic === selectedTopic);

  return (
    <section id="publicaciones" className="py-14 sm:py-18 print:hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              {lang === 'es' ? 'Publicaciones en LinkedIn' : 'LinkedIn Posts'}
            </h2>
            <p className="mt-2 mb-0 text-sm text-[var(--muted)]">
              {lang === 'es'
                ? 'Publicaciones destacadas y contenido técnico incrustado directamente desde LinkedIn.'
                : 'Featured technical updates and posts embedded directly from LinkedIn.'}
            </p>
          </div>

          {topics.length > 0 ? (
            <div
              role="group"
              aria-label={lang === 'es' ? 'Filtrar publicaciones por tema' : 'Filter posts by topic'}
              className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedTopic('all')}
                aria-pressed={selectedTopic === 'all'}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  selectedTopic === 'all'
                    ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {lang === 'es' ? 'Todas' : 'All'}
              </button>
              {topics.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  aria-pressed={selectedTopic === topic}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    selectedTopic === topic
                      ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'text-[var(--muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          ) : (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('link-linkedin-posts-header', 'Clic en LinkedIn (Publicaciones)')}
              className="inline-flex shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)] lg:self-auto"
            >
              <span>{lang === 'es' ? 'Ver perfil en LinkedIn' : 'View LinkedIn profile'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {visiblePosts.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2">
            {visiblePosts.map((post) => (
              <SpotlightCard key={post.id} className="flex flex-col justify-between p-4 sm:p-5">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="mb-1 font-mono text-xs text-[var(--muted)]">
                      <span className="text-[var(--mint)]">{post.topic}</span>
                      {post.publishedAt && (
                        <>
                          <span className="mx-2" aria-hidden="true">
                            ·
                          </span>
                          <span>{post.publishedAt}</span>
                        </>
                      )}
                    </p>
                    <h3 className="m-0 text-base font-semibold text-[var(--text)]">{post.title}</h3>
                  </div>

                  {post.postUrl && (
                    <a
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent(`linkedin-post-${post.id}`, `Post LinkedIn: ${post.title}`)}
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                    >
                      <span>{lang === 'es' ? 'Abrir' : 'Open'}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
                  <iframe
                    src={post.safeEmbedUrl}
                    title={post.title}
                    height={post.height ?? 480}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="block w-full border-0"
                  />
                </div>
              </SpotlightCard>
            ))}
          </div>
        ) : (
          <SpotlightCard className="p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex items-start gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface-2)] text-[var(--accent)]"
                >
                  <MessageSquareQuote className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="m-0 text-lg font-semibold text-[var(--text)]">
                    {lang === 'es'
                      ? 'Vitrina lista para embeds de LinkedIn'
                      : 'Showcase ready for LinkedIn embeds'}
                  </h3>
                  <p className="mt-1.5 mb-0 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                    {lang === 'es'
                      ? 'Esta sección acepta el código <iframe> oficial de LinkedIn (o la URL/URN de cada publicación) y los muestra en un grid responsivo de dos columnas.'
                      : 'This section renders official LinkedIn <iframe> embeds (or post URLs/URNs) in a responsive two-column grid.'}
                  </p>
                </div>
              </div>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('link-linkedin-posts-cta', 'Clic en LinkedIn (Vitrina publicaciones)')}
                className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90 sm:self-center"
              >
                <span>{lang === 'es' ? 'Ir a mi LinkedIn' : 'Visit LinkedIn'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>
        )}
      </div>
    </section>
  );
}
