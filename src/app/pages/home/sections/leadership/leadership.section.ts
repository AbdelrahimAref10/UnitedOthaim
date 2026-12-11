import { Component } from '@angular/core';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { LEADERS } from '../../../../data/company';

@Component({
  selector: 'app-leadership-section',
  imports: [RevealDirective, ...I18N_PIPES],
  template: `
    <section id="leadership" class="section section--alt">
      <div class="container leadership">
        <div reveal>
          <p class="kicker">{{ 'home.leadership.kicker' | t }}</p>
          <h2 class="section-title">{{ 'home.leadership.title' | t }}</h2>
        </div>
        <ul class="leaders">
          @for (leader of leaders; track leader.name.en; let i = $index) {
            <li class="leader card card--hover" reveal [revealDelay]="i * 120">
              <div class="leader__photo">
                <img [src]="leader.photo" [alt]="leader.name | loc" loading="lazy" width="160" height="160" />
              </div>
              <div>
                <p class="leader__role">{{ leader.role | loc }}</p>
                <h3>{{ leader.name | loc }}</h3>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .leadership { display: grid; grid-template-columns: 5fr 7fr; gap: 2.5rem clamp(3rem, 8vw, 8rem); align-items: center; }
    .leaders { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    .leader { padding: 1.5rem; }
    .leader__photo {
      position: relative; aspect-ratio: 1; margin-bottom: 1.25rem; overflow: hidden;
      border-radius: var(--radius-md);
      background: linear-gradient(160deg, var(--surface-2), var(--accent-soft));
    }
    .leader__photo img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; transition: transform .8s var(--ease-out); }
    .leader:hover .leader__photo img { transform: scale(1.04); }
    .leader__role { font-size: var(--step--1); font-weight: 600; color: var(--accent-text); }
    .leader h3 { margin-top: .3rem; font-size: var(--step-1); line-height: 1.5; }
    @media (max-width: 900px) { .leadership { grid-template-columns: 1fr; } }
    @media (max-width: 520px) { .leaders { grid-template-columns: 1fr; } }
  `,
})
export class LeadershipSection {
  protected leaders = LEADERS;
}
