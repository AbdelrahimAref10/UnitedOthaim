import { Directive, ElementRef, OnDestroy, OnInit, effect, inject, input, signal } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';

/**
 * Counts from 0 to a number when the element scrolls into view.
 * <span [countUp]="500" suffix="+"></span>
 * Uses Arabic-Indic digits and separators in Arabic.
 */
@Directive({ selector: '[countUp]' })
export class CountUpDirective implements OnInit, OnDestroy {
  countUp = input.required<number>();
  suffix = input('');
  duration = input(1800);

  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private i18n = inject(I18nService);
  private current = signal(0);
  private observer?: IntersectionObserver;
  private frame = 0;

  constructor() {
    effect(() => {
      const format = new Intl.NumberFormat(this.i18n.lang() === 'ar' ? 'ar-SA' : 'en-US');
      this.el.textContent = format.format(this.current()) + this.suffix();
    });
  }

  ngOnInit(): void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.current.set(this.countUp());
      return;
    }
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.observer?.disconnect();
        this.run();
      },
      { threshold: 0.4 },
    );
    this.observer.observe(this.el);
  }

  private run(): void {
    const target = this.countUp();
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / this.duration(), 1);
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t); // ease-out-expo: fast start, soft landing
      this.current.set(Math.round(target * eased));
      if (t < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    cancelAnimationFrame(this.frame);
  }
}
