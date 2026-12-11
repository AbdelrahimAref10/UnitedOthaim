import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { ProfileDownloadDirective } from '../../../../shared/profile/profile-download.directive';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { SECTORS } from '../../../../data/sectors';
import { COMPANY } from '../../../../data/company';

/** Background photos, crossfaded in order. */
const SLIDES = [
  'assets/images/hero-slide-1.jpg',
  'assets/images/hero-slide-3.jpg',
  'assets/images/services/contracting2.jpg',
];

@Component({
  selector: 'app-hero-section',
  imports: [ProfileDownloadDirective, RouterLink, IconComponent, ...I18N_PIPES],
  templateUrl: './hero.section.html',
  styleUrl: './hero.section.css',
})
export class HeroSection {
  protected sectors = SECTORS;
  protected company = COMPANY;
  protected slides = SLIDES;
  protected current = signal(0);

  constructor() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => this.current.update(i => (i + 1) % SLIDES.length), 6500);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
