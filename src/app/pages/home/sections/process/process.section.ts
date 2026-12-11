import { Component } from '@angular/core';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';

/** How a project moves from first meeting to handover. A real sequence, so steps are numbered. */
@Component({
  selector: 'app-process-section',
  imports: [IconComponent, RevealDirective, ...I18N_PIPES],
  template: `
    <section id="process" class="section section--alt">
      <div class="container">
        <header class="section-head section-head--center" reveal>
          <div>
            <p class="kicker">{{ 'home.process.kicker' | t }}</p>
            <h2 class="section-title">{{ 'home.process.title' | t }}</h2>
          </div>
          <p class="section-lead">{{ 'home.process.lead' | t }}</p>
        </header>

        <ol class="steps" reveal="fade">
          @for (step of steps; track step.key; let i = $index) {
            <li class="step" [style.--i]="i">
              <div class="step__marker">
                <span class="step__icon"><app-icon [name]="step.icon" /></span>
              </div>
              <span class="step__num">{{ (i + 1) | num }}</span>
              <h3>{{ 'home.process.' + step.key + '.title' | t }}</h3>
              <p>{{ 'home.process.' + step.key + '.text' | t }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styleUrl: './process.section.css',
})
export class ProcessSection {
  protected steps = [
    { key: 's1', icon: 'search' },
    { key: 's2', icon: 'plan' },
    { key: 's3', icon: 'crane' },
    { key: 's4', icon: 'wrench' },
  ];
}
