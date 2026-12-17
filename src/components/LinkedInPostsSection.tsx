import {ChevronLeft, ChevronRight, ExternalLink, ImageIcon, Info, MessageSquareQuote, X} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import type {Language, LinkedInPostDTO} from '../types/portfolio';
import {trackEvent} from '../utils/analytics';
import {resolveLinkedInEmbedUrl} from '../utils/linkedinEmbed';
import {SpotlightCard} from './SpotlightCard';

interface LinkedInPostsSectionProps {
  lang: Language;
  posts: LinkedInPostDTO[];
  linkedinUrl: string;
}

interface LightboxState {
  post: LinkedInPostDTO;
  images: string[];
  index: number;
}

export function LinkedInPostsSection({lang, posts, linkedinUrl}: LinkedInPostsSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [photoPosts, setPhotoPosts] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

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

  const activeTopic = selectedTopic === 'all' || topics.includes(selectedTopic) ? selectedTopic : 'all';

  const visiblePosts =
    activeTopic === 'all'
      ? resolvedPosts
      : resolvedPosts.filter((post) => post.topic === activeTopic);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(null);
      } else if (event.key === 'ArrowRight' && lightbox.images.length > 1) {
        setLightbox((prev) =>
          prev ? {...prev, index: (prev.index + 1) % prev.images.length} : null,
        );
      } else if (event.key === 'ArrowLeft' && lightbox.images.length > 1) {
        setLightbox((prev) =>
          prev
            ? {...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length}
            : null,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const togglePostMode = (post: LinkedInPostDTO) => {
    setPhotoPosts((prev) => {
      const showPhotos = !prev[post.id];
      trackEvent(
        `linkedin-post-mode-${post.id}`,
        `${showPhotos ? 'Galería fotos' : 'Iframe'} LinkedIn: ${post.title}`,
      );
      return {...prev, [post.id]: showPhotos};
    });
  };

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
                ? 'Publicaciones integradas directamente con el formato oficial de LinkedIn y galería de respaldo.'
                : 'Posts embedded directly with LinkedIn’s official format plus an instant photo gallery fallback.'}
            </p>
          </div>

          {topics.length > 1 ? (
            <div
              role="group"
              aria-label={lang === 'es' ? 'Filtrar publicaciones por tema' : 'Filter posts by topic'}
              className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
            >
              <button
                type="button"
                onClick={() => setSelectedTopic('all')}
                aria-pressed={activeTopic === 'all'}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                  activeTopic === 'all'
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
                  aria-pressed={activeTopic === topic}
                  className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                    activeTopic === topic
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

        {visiblePosts.length > 0 && (
          <div
            role="note"
            className="mb-5 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--muted)] sm:text-sm"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <p className="m-0">
              {lang === 'es' ? (
                <>
                  <strong className="font-semibold text-[var(--text)]">
                    ¿No aparecen las imágenes dentro de las publicaciones?
                  </strong>{' '}
                  Algunos navegadores con protección estricta contra rastreadores (como Brave)
                  bloquean las fotos dentro de los iframes de LinkedIn. Usa el botón{' '}
                  <strong className="font-semibold text-[var(--text)]">Ver fotos</strong> en cada
                  tarjeta o prueba abrir el portafolio en otro navegador como{' '}
                  <strong className="font-semibold text-[var(--text)]">
                    Chrome, Edge o Safari
                  </strong>
                  .
                </>
              ) : (
                <>
                  <strong className="font-semibold text-[var(--text)]">
                    Images not loading inside the embedded posts?
                  </strong>{' '}
                  Some browsers with strict tracker blocking (such as Brave) block third-party
                  media inside LinkedIn iframes. Use the{' '}
                  <strong className="font-semibold text-[var(--text)]">Photos</strong> button on
                  each card or try opening this portfolio in{' '}
                  <strong className="font-semibold text-[var(--text)]">
                    Chrome, Edge, or Safari
                  </strong>
                  .
                </>
              )}
            </p>
          </div>
        )}

        {visiblePosts.length > 0 ? (
          <div className="grid items-start gap-5 md:grid-cols-2">
            {visiblePosts.map((post) => {
              const showPhotos = Boolean(photoPosts[post.id]) && Boolean(post.images?.length);
              const visibleImages = (post.images ?? []).filter(
                (src) => !failedImages[`${post.id}:${src}`],
              );
              const displayImages = visibleImages.slice(0, 4);
              const extraImages = visibleImages.length - displayImages.length;

              return (
                <SpotlightCard key={post.id} className="flex flex-col p-4 sm:p-5">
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
                      <h3 className="m-0 text-base font-semibold leading-snug text-[var(--text)]">
                        {post.title}
                      </h3>
                      {post.author && (
                        <p className="mt-1 mb-0 text-xs text-[var(--muted)]">{post.author}</p>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {visibleImages.length > 0 && (
                        <button
                          type="button"
                          onClick={() => togglePostMode(post)}
                          aria-pressed={showPhotos}
                          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                            showPhotos
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text)]'
                              : 'border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                          }`}
                        >
                          <ImageIcon className="h-3 w-3" aria-hidden="true" />
                          <span>
                            {showPhotos
                              ? 'Iframe'
                              : lang === 'es'
                                ? 'Ver fotos'
                                : 'Photos'}
                          </span>
                        </button>
                      )}

                      {post.postUrl && (
                        <a
                          href={post.postUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackEvent(`linkedin-post-${post.id}`, `Post LinkedIn: ${post.title}`)
                          }
                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--text)] no-underline transition-colors duration-150 hover:border-[var(--accent)]"
                        >
                          <span>{lang === 'es' ? 'Abrir' : 'Open'}</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  {!showPhotos ? (
                    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-white">
                      <iframe
                        src={post.safeEmbedUrl}
                        title={post.title}
                        height={post.height ?? 860}
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        className="block w-full border-0"
                      />
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {post.summary && (
                        <p className="m-0 text-sm leading-relaxed text-[var(--muted)]">
                          {post.summary}
                        </p>
                      )}

                      {displayImages.length > 0 && (
                        <div
                          className={`grid gap-2 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-1.5 ${
                            displayImages.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                          }`}
                        >
                          {displayImages.map((imgUrl, index) => {
                            const isSingle = displayImages.length === 1;
                            const isWideThree = displayImages.length === 3 && index === 0;
                            const showMoreBadge =
                              extraImages > 0 && index === displayImages.length - 1;

                            return (
                              <button
                                key={imgUrl}
                                type="button"
                                onClick={() => {
                                  trackEvent(
                                    `linkedin-post-media-${post.id}`,
                                    `Imagen LinkedIn: ${post.title}`,
                                  );
                                  setLightbox({post, images: visibleImages, index});
                                }}
                                aria-label={
                                  lang === 'es'
                                    ? `Ampliar imagen ${index + 1} de ${post.title}`
                                    : `Enlarge image ${index + 1} of ${post.title}`
                                }
                                className={`group relative cursor-zoom-in overflow-hidden rounded-lg border-0 bg-slate-950 p-0 ${
                                  isSingle
                                    ? 'aspect-[16/10]'
                                    : isWideThree
                                      ? 'col-span-2 aspect-[16/9]'
                                      : 'aspect-[4/3]'
                                }`}
                              >
                                <img
                                  src={imgUrl}
                                  alt={`${post.title} (${index + 1})`}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setFailedImages((prev) => ({
                                      ...prev,
                                      [`${post.id}:${imgUrl}`]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                                {showMoreBadge && (
                                  <span className="absolute inset-0 flex items-center justify-center bg-slate-950/65 text-lg font-bold text-white">
                                    +{extraImages}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </SpotlightCard>
              );
            })}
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
                      ? 'Esta sección acepta el código iframe oficial de LinkedIn (o la URL/URN de cada publicación) y los muestra en un grid responsivo de dos columnas.'
                      : 'This section renders official LinkedIn iframe embeds (or post URLs/URNs) in a responsive two-column grid.'}
                  </p>
                </div>
              </div>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('link-linkedin-posts-cta', 'Clic en LinkedIn (Vitrina publicaciones)')
                }
                className="inline-flex shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-text)] no-underline transition-opacity duration-150 hover:opacity-90 sm:self-center"
              >
                <span>{lang === 'es' ? 'Ir a mi LinkedIn' : 'Visit LinkedIn'}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </SpotlightCard>
        )}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.post.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="m-0 font-mono text-xs text-[var(--mint)]">
                  {lightbox.post.topic} · {lightbox.index + 1} / {lightbox.images.length}
                </p>
                <h3 className="mt-1 mb-0 truncate text-base font-semibold text-[var(--text)]">
                  {lightbox.post.title}
                </h3>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {lightbox.post.postUrl && (
                  <a
                    href={lightbox.post.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] no-underline hover:border-[var(--accent)]"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label={lang === 'es' ? 'Cerrar imagen' : 'Close image'}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative flex max-h-[75vh] items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-slate-950">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.post.title} (${lightbox.index + 1})`}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto max-w-full object-contain"
              />

              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.images.length) % prev.images.length,
                            }
                          : null,
                      )
                    }
                    aria-label={lang === 'es' ? 'Imagen anterior' : 'Previous image'}
                    className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white transition-colors hover:bg-slate-900"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? {...prev, index: (prev.index + 1) % prev.images.length} : null,
                      )
                    }
                    aria-label={lang === 'es' ? 'Siguiente imagen' : 'Next image'}
                    className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/75 text-white transition-colors hover:bg-slate-900"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
