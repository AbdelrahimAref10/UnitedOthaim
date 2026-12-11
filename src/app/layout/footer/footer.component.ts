import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../core/i18n/i18n.pipes';
import { ProfileDownloadDirective } from '../../shared/profile/profile-download.directive';
import { SECTORS } from '../../data/sectors';
import { COMPANY } from '../../data/company';
import { NAV_LINKS } from '../nav-links';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-footer',
  imports: [ProfileDownloadDirective, RouterLink, IconComponent, ...I18N_PIPES],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
})
export class FooterComponent {
  protected sectors = SECTORS;
  protected company = COMPANY;
  protected links = NAV_LINKS;
  protected year = new Date().getFullYear();
}
