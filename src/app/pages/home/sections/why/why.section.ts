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
    { key: 'f4', icon: 'idea' },
    { key: 'f5', icon: 'shield' },
    { key: 'f6', icon: 'wrench' },
  ];

  /** Moves the soft spotlight inside a tile to follow the pointer. */
  protected spot(event: PointerEvent): void {
    const el = event.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - r.left}px`);
    el.style.setProperty('--my', `${event.clientY - r.top}px`);
  }
}
