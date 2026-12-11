import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';

export type RevealStyle = 'up' | 'fade' | 'scale' | 'wipe';

/**
 * Animates an element in the first time it scrolls into view.
 * <div reveal>…</div>   <img reveal="wipe" [revealDelay]="200">
 * Styles live in styles/motion.css.
 */
@Directive({
  selector: '[reveal]',
  host: { '[attr.data-reveal]': 'reveal() || "up"', '[style.--reveal-delay.ms]': 'revealDelay()' },
})
export class RevealDirective implements OnInit, OnDestroy {
  reveal = input<RevealStyle | ''>('up');
  revealDelay = input(0);
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.el.classList.add('is-in');
        this.observer?.disconnect();
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    // A fully clipped element never reports as visible, so a wipe watches its container instead.
    const target = this.reveal() === 'wipe' ? (this.el.parentElement ?? this.el) : this.el;
    this.observer.observe(target);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
