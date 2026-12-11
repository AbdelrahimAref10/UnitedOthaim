import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { COMPANY } from '../../../../data/company';

/** Call-to-action band. Also used at the bottom of each sector page. */
@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, IconComponent, RevealDirective, ...I18N_PIPES],
  template: `
    <div class="container">
      <div class="cta" reveal="scale">
        <div>
          <h2>{{ title() ?? ('home.cta.title' | t) }}</h2>
          <p>{{ 'home.cta.text' | t }}</p>
        </div>
        <div class="cta__actions">
          <a routerLink="/" fragment="contact" class="btn cta__primary">
            {{ 'actions.contact' | t }}
            <app-icon name="arrow" class="flip" />
          </a>
          <a [href]="'tel:' + company.phone" class="btn btn--ghost">
            <app-icon name="phone" />
            <span dir="ltr">{{ company.phone }}</span>
          </a>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host { display: block; padding-block: clamp(3rem, 6vw, 5rem); }
    .cta {
      position: relative; isolation: isolate; overflow: hidden;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2rem 3rem;
      padding: clamp(2rem, 5vw, 3.5rem) clamp(1.75rem, 5vw, 4rem);
      border-radius: var(--radius-lg);
      background: linear-gradient(120deg, var(--brand-crimson-deep), var(--brand-crimson) 55%, #d4234f);
      color: var(--white);
      box-shadow: 0 40px 80px -40px rgb(179 18 58 / 0.7);
    }
    .cta::before {
      content: ''; position: absolute; inset: 0; z-index: -1;
      background-image: linear-gradient(rgb(255 255 255 / .07) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / .07) 1px, transparent 1px);
      background-size: 48px 48px;
      mask-image: linear-gradient(to left, #000, transparent 70%);
    }
    .cta::after {
      content: ''; position: absolute; z-index: -1; width: 30rem; height: 30rem; inset-inline-end: -10rem; top: -15rem;
      border-radius: 50%; background: radial-gradient(circle, rgb(255 255 255 / .22), transparent 65%);
      animation: drift 9s ease-in-out infinite alternate;
    }
    @keyframes drift { to { transform: translate(-4rem, 6rem); } }
    h2 { font-size: var(--step-4); max-width: 18ch; }
    p { margin-top: .6rem; max-width: 46ch; color: rgb(255 255 255 / .85); }
    .cta__actions { display: flex; flex-wrap: wrap; gap: .75rem; }
    .cta__primary { background: var(--white); color: var(--brand-crimson); }
    .cta__primary:hover { background: var(--brand-night); color: var(--white); }
  `,
})
export class CtaBand {
  protected company = COMPANY;
  /** Optional heading; defaults to the home page wording. */
  title = input<string | null>(null);
}
