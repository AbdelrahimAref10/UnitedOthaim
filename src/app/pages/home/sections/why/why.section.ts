import { Component } from '@angular/core';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { CountUpDirective } from '../../../../shared/motion/count-up.directive';
import { SECTORS } from '../../../../data/sectors';
import { COMPANY } from '../../../../data/company';

@Component({
  selector: 'app-why-section',
  imports: [IconComponent, RevealDirective, CountUpDirective, ...I18N_PIPES],
  templateUrl: './why.section.html',
  styleUrl: './why.section.css',
})
export class WhySection {
  protected sectors = SECTORS;
  protected years = new Date().getFullYear() - COMPANY.founded;
  protected small = [
    { key: 'f4', icon: 'building' },
    { key: 'f5', icon: 'shield' },
    { key: 'f6', icon: 'wrench' },
  ];

}
