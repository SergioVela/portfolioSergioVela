import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
  selector: '.card',
  standalone: true,
})
export class SpotlightDirective {
  private readonly elementRef = inject(ElementRef<HTMLElement>);

  @HostListener('pointermove', ['$event'])
  onPointerMove(event: PointerEvent): void {
    const el = this.elementRef.nativeElement;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    el.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }
}
