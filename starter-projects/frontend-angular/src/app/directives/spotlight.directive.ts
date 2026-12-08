import { Directive, ElementRef, HostListener, OnDestroy, OnInit, inject } from '@angular/core';

const registeredCards = new Set<HTMLElement>();
let scrollManagerAttached = false;
let rafPending = false;
let activeScrollCard: HTMLElement | null = null;

function isTouchSpotlightMode(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return (
    window.matchMedia('(hover: none)').matches ||
    window.matchMedia('(pointer: coarse)').matches
  );
}

function updateScrollSpotlight(): void {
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

function scheduleScrollSpotlight(): void {
  if (rafPending || typeof window === 'undefined') return;
  rafPending = true;
  window.requestAnimationFrame(updateScrollSpotlight);
}

function ensureScrollManager(): void {
  if (scrollManagerAttached || typeof window === 'undefined') return;
  scrollManagerAttached = true;
  window.addEventListener('scroll', scheduleScrollSpotlight, { passive: true });
  window.addEventListener('resize', scheduleScrollSpotlight, { passive: true });
}

@Directive({
  selector: '.card',
  standalone: true,
})
export class SpotlightDirective implements OnInit, OnDestroy {
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private touchTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    registeredCards.add(this.elementRef.nativeElement);
    ensureScrollManager();
    scheduleScrollSpotlight();
  }

  ngOnDestroy(): void {
    const el = this.elementRef.nativeElement;
    registeredCards.delete(el);
    if (activeScrollCard === el) {
      activeScrollCard = null;
    }
    if (this.touchTimer) {
      clearTimeout(this.touchTimer);
    }
  }

  private setCoords(clientX: number, clientY: number): void {
    const el = this.elementRef.nativeElement;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${clientX - rect.left}px`);
    el.style.setProperty('--my', `${clientY - rect.top}px`);
  }

  private triggerTouchGlow(clientX: number, clientY: number, durationMs: number): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = this.elementRef.nativeElement;
    this.setCoords(clientX, clientY);
    el.classList.add('spotlight-touch');
    if (this.touchTimer) {
      clearTimeout(this.touchTimer);
    }
    this.touchTimer = setTimeout(() => {
      el.classList.remove('spotlight-touch');
    }, durationMs);
  }

  @HostListener('pointerdown', ['$event'])
  onPointerDown(event: PointerEvent): void {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      this.triggerTouchGlow(event.clientX, event.clientY, 650);
    }
  }

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      this.triggerTouchGlow(event.clientX, event.clientY, 550);
    } else {
      this.setCoords(event.clientX, event.clientY);
    }
  }
}
