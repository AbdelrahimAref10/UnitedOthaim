import { Component } from '@angular/core';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { CLIENT_LOGO_COUNT, clientLogo } from '../../../../data/company';
import { elevator } from '../../../../data/sectors/elevator';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';

const all = Array.from({ length: CLIENT_LOGO_COUNT }, (_, i) => clientLogo(i + 1));
const half = Math.ceil(all.length / 2);

@Component({
  selector: 'app-clients-section',
  imports: [RevealDirective, ...I18N_PIPES],
  templateUrl: './clients.section.html',
  styleUrl: './clients.section.css',
})
export class ClientsSection {
  protected count = CLIENT_LOGO_COUNT;
  /** Manufacturer partners, from the elevator sector data. */
  protected partners = elevator.partners ?? [];
  /** Two rows moving in opposite directions. Each row is rendered twice for a seamless loop. */
  protected rows = [all.slice(0, half), all.slice(half)];
}
