import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { ProfileDownloadDirective } from '../../../../shared/profile/profile-download.directive';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { CountUpDirective } from '../../../../shared/motion/count-up.directive';
import { COMPANY } from '../../../../data/company';

/** Milestones in order. A null year shows the word "Today". */
const MILESTONES = [
  { year: COMPANY.founded, title: 'home.about.m1Title', text: 'home.about.m1', image: 'assets/images/hero-slide-2.jpg' },
  { year: 2006, title: 'home.about.m2Title', text: 'home.about.m2', image: 'assets/images/hero-slide-3.jpg' },
  { year: null, title: 'home.about.m3Title', text: 'home.about.m3', image: 'assets/images/hero-slide-1.jpg' },
];

@Component({
  selector: 'app-about-section',
  imports: [ProfileDownloadDirective, RouterLink, IconComponent, RevealDirective, CountUpDirective, ...I18N_PIPES],
  templateUrl: './about.section.html',
  styleUrl: './about.section.css',
})
export class AboutSection {
  protected company = COMPANY;
  protected years = new Date().getFullYear() - COMPANY.founded;
  protected values = [
    { key: 'excellence', icon: 'award' },
    { key: 'innovation', icon: 'idea' },
    { key: 'integrity', icon: 'shield' },
    { key: 'sustainability', icon: 'growth' },
  ];

  // Journey panel: advances on its own when the progress bar finishes; pauses on hover/focus.
  protected milestones = MILESTONES;
  protected active = signal(0);
  protected paused = signal(false);
  protected autoplay = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  protected current = computed(() => MILESTONES[this.active()]);

  protected select(i: number): void {
    this.active.set(i);
  }

  protected next(): void {
    this.active.update(i => (i + 1) % MILESTONES.length);
  }
}
