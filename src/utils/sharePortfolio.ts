import type {Language} from '../types/portfolio';
import {trackEvent} from './analytics';

export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'error';

export async function sharePortfolio(lang: Language, fullName: string): Promise<ShareResult> {
  if (typeof window === 'undefined') return 'error';

  const url = `${window.location.origin}${window.location.pathname}`;
  const title = `${fullName || 'Sergio Velasco'} — Full-Stack Developer`;
  const text =
    lang === 'es'
      ? 'Portafolio profesional de Sergio Velasco (Java · Spring Boot · Angular · SQL · AWS)'
      : 'Sergio Velasco — Full-Stack Developer Portfolio (Java · Spring Boot · Angular · SQL · AWS)';

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({title, text, url});
      trackEvent('portfolio-share-native', 'Portafolio compartido (menú nativo)');
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to clipboard fallback when native share is unavailable in this environment
    }
  }

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
    } else {
      const helper = document.createElement('textarea');
      helper.value = url;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      document.body.removeChild(helper);
    }
    trackEvent('portfolio-share-copy', 'Enlace de portafolio copiado');
    return 'copied';
  } catch {
    return 'error';
  }
}
