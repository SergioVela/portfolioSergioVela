import {type MouseEvent, type PointerEvent, type ReactNode, useEffect, useRef} from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

const registeredCards = new Set<HTMLElement>();
let scrollManagerAttached = false;
let rafPending = false;
let activeScrollCard: HTMLElement | null = null;

function isTouchSpotlightMode(): boolean {
  if (typeof window === 'undefined') return false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return false;
  return (
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  );
}

function updateScrollSpotlight() {
  rafPending = false;
  if (!isTouchSpotlightMode() || registeredCards.size === 0) {
    if (activeScrollCard) {
      activeScrollCard.classList.remove('spotlight-scroll');
      activeScrollCard = null;
    }
    return;
  }

  const viewportHeight = window.innerHeight || 1;
  const focalY = viewportHeight * 0.45;
  let bestCard: HTMLElement | null = null;
  let bestScore = Number.POSITIVE_INFINITY;
  let bestRect: DOMRect | null = null;

  for (const card of registeredCards) {
    const rect = card.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewportHeight || rect.height <= 0) {
      continue;
    }
    const containsFocal = rect.top <= focalY && rect.bottom >= focalY;
    const centerDistance = Math.abs(rect.top + rect.height * 0.5 - focalY);
    const score = containsFocal ? centerDistance * 0.25 : centerDistance + viewportHeight;
    if (score < bestScore) {
      bestScore = score;
      bestCard = card;
      bestRect = rect;
    }
  }

  if (activeScrollCard && activeScrollCard !== bestCard) {
    activeScrollCard.classList.remove('spotlight-scroll');
  }

  if (bestCard && bestRect) {
    const rawProgress = (focalY - bestRect.top) / bestRect.height;
    const progress = Math.min(0.88, Math.max(0.12, rawProgress));
    const xRatio = 0.28 + 0.44 * Math.sin(progress * Math.PI);
    bestCard.style.setProperty('--mx', `${Math.round(bestRect.width * xRatio)}px`);
    bestCard.style.setProperty('--my', `${Math.round(bestRect.height * progress)}px`);
    bestCard.classList.add('spotlight-scroll');
    activeScrollCard = bestCard;
  } else {
    activeScrollCard = null;
  }
}

function scheduleScrollSpotlight() {
  if (rafPending || typeof window === 'undefined') return;
  rafPending = true;
  window.requestAnimationFrame(updateScrollSpotlight);
}

function ensureScrollManager() {
  if (scrollManagerAttached || typeof window === 'undefined') return;
  scrollManagerAttached = true;
  window.addEventListener('scroll', scheduleScrollSpotlight, {passive: true});
  window.addEventListener('resize', scheduleScrollSpotlight, {passive: true});
}

export function SpotlightCard({children, className = '', onClick}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const touchTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    registeredCards.add(el);
    ensureScrollManager();
    scheduleScrollSpotlight();

    return () => {
      registeredCards.delete(el);
      if (activeScrollCard === el) {
        activeScrollCard = null;
      }
      if (touchTimerRef.current !== undefined) {
        window.clearTimeout(touchTimerRef.current);
      }
    };
  }, []);

  function setSpotlightCoords(el: HTMLElement, clientX: number, clientY: number) {
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${clientX - rect.left}px`);
    el.style.setProperty('--my', `${clientY - rect.top}px`);
  }

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    setSpotlightCoords(event.currentTarget, event.clientX, event.clientY);
  }

  function triggerTouchGlow(el: HTMLElement, clientX: number, clientY: number, durationMs: number) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setSpotlightCoords(el, clientX, clientY);
    el.classList.add('spotlight-touch');
    if (touchTimerRef.current !== undefined) {
      window.clearTimeout(touchTimerRef.current);
    }
    touchTimerRef.current = window.setTimeout(() => {
      el.classList.remove('spotlight-touch');
    }, durationMs);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      triggerTouchGlow(event.currentTarget, event.clientX, event.clientY, 650);
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      triggerTouchGlow(event.currentTarget, event.clientX, event.clientY, 550);
    } else {
      setSpotlightCoords(event.currentTarget, event.clientX, event.clientY);
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onClick={onClick}
      className={`spotlight-card min-w-0 rounded-2xl p-5 sm:p-6 ${className}`}
    >
      {children}
    </div>
  );
}
