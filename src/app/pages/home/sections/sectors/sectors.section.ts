import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { SECTORS } from '../../../../data/sectors';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';

@Component({
  selector: 'app-sectors-section',
  imports: [RevealDirective, RouterLink, IconComponent, ...I18N_PIPES],
  templateUrl: './sectors.section.html',
  styleUrl: './sectors.section.css',
})
export class SectorsSection {
  protected sectors = SECTORS;
  /** The sector whose photo is shown in the preview panel (desktop). */
  protected active = signal(0);
}
