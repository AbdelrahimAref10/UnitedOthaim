import { Component } from '@angular/core';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { CountUpDirective } from '../../../../shared/motion/count-up.directive';
import { FIGURES } from '../../../../data/company';

@Component({
  selector: 'app-figures-section',
  imports: [IconComponent, RevealDirective, CountUpDirective, ...I18N_PIPES],
  templateUrl: './figures.section.html',
  styleUrl: './figures.section.css',
})
export class FiguresSection {
  protected figures = FIGURES;
}
