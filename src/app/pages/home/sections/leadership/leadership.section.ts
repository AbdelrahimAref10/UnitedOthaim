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
        <header class="leadership__head" reveal>
          <p class="kicker">{{ 'home.leadership.kicker' | t }}</p>
          <h2 class="section-title">{{ 'home.leadership.title' | t }}</h2>
          <p class="leadership__lead">{{ 'home.leadership.lead' | t }}</p>
        </header>

        <ul class="leaders" reveal [revealDelay]="120">
          @for (leader of leaders; track leader.name.en) {
            <li class="leader">
              <div class="leader__photo">
                <img [src]="leader.photo" [alt]="leader.name | loc" loading="lazy" width="438" height="444" />
              </div>
              <div class="leader__text">
                <p class="leader__role">{{ leader.role | loc }}</p>
                <h3 class="leader__name">{{ leader.name | loc }}</h3>
              </div>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .leadership {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr);
      gap: 2.5rem clamp(3rem, 7vw, 7rem);
      align-items: center;
    }
    .leadership__lead { margin-top: 1rem; max-width: 40ch; color: var(--text-muted); }

    /* One panel, two people, divided by a hairline: reads as a board listing, not a card grid. */
    .leaders {
      display: grid;
      grid-template-columns: 1fr 1fr;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }
    .leader {
      display: flex;
      align-items: center;
      gap: 1.25rem;
      padding: clamp(1.25rem, 2.4vw, 1.75rem);
      border-top: 3px solid transparent;
      transition: border-color var(--dur), background-color var(--dur);
    }
    .leader + .leader { border-inline-start: 1px solid var(--line); }
    .leader:hover { border-top-color: var(--accent); }

    /* Photos have a white studio background, so they sit on white in both themes. */
    .leader__photo {
      flex: none;
      width: clamp(5.5rem, 7vw, 7rem);
      aspect-ratio: 1;
      border-radius: 50%;
      overflow: hidden;
      background: #ffffff;
      box-shadow: 0 0 0 1px var(--line), 0 0 0 5px var(--surface), 0 0 0 6px var(--line);
    }
    .leader__photo img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; }

    .leader__role { font-size: var(--step--1); font-weight: 600; color: var(--accent-text); }
    .leader__name { margin-top: 0.3rem; font-size: var(--step-1); line-height: 1.5; }

    @media (max-width: 1100px) { .leadership { grid-template-columns: 1fr; } }
    @media (max-width: 640px) {
      .leaders { grid-template-columns: 1fr; }
      .leader + .leader { border-inline-start: 0; border-top: 1px solid var(--line); }
      .leader:hover { border-top-color: var(--line); }
      .leader:first-child:hover { border-top-color: var(--accent); }
    }
  `,
})
export class LeadershipSection {
  protected leaders = LEADERS;
}
