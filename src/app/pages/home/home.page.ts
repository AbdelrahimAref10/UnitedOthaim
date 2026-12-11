import { Component } from '@angular/core';
import { HeroSection } from './sections/hero/hero.section';
import { AboutSection } from './sections/about/about.section';
import { FiguresSection } from './sections/figures/figures.section';
import { SectorsSection } from './sections/sectors/sectors.section';
import { ProjectsSection } from './sections/projects/projects.section';
import { ProcessSection } from './sections/process/process.section';
import { WhySection } from './sections/why/why.section';
import { ClientsSection } from './sections/clients/clients.section';
import { LeadershipSection } from './sections/leadership/leadership.section';
import { CtaBand } from './sections/cta/cta.section';
import { ContactSection } from './sections/contact/contact.section';
import { FloorRailComponent } from './floor-rail/floor-rail.component';

/** Home page. Reorder or remove sections here (and keep floors.ts in step). */
@Component({
  selector: 'app-home-page',
  host: { class: 'has-rail' },
  imports: [
    HeroSection, AboutSection, FiguresSection, SectorsSection, ProjectsSection, ProcessSection,
    WhySection, ClientsSection, LeadershipSection, CtaBand, ContactSection, FloorRailComponent,
  ],
  template: `
    <app-floor-rail />
    <app-hero-section />
    <app-about-section />
    <app-figures-section />
    <app-sectors-section />
    <app-projects-section />
    <app-process-section />
    <app-why-section />
    <app-clients-section />
    <app-leadership-section />
    <app-cta-band />
    <app-contact-section />
  `,
})
export class HomePage {}
