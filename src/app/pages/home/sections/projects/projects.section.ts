import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18N_PIPES } from '../../../../core/i18n/i18n.pipes';
import { IconComponent } from '../../../../shared/icon/icon.component';
import { RevealDirective } from '../../../../shared/motion/reveal.directive';
import { SECTORS } from '../../../../data/sectors';
import { Sector, SectorProject } from '../../../../core/models/content.model';

interface Item { project: SectorProject; sector: Sector; }
const PER_TAB = 6;

/** Featured projects, filterable by sector. Content comes from data/sectors. */
@Component({
  selector: 'app-projects-section',
  imports: [RouterLink, IconComponent, RevealDirective, ...I18N_PIPES],
  templateUrl: './projects.section.html',
  styleUrl: './projects.section.css',
})
export class ProjectsSection {
  protected tabs = SECTORS.filter(s => s.projects.length);
  protected filter = signal<string>('all');

  protected items = computed<Item[]>(() => {
    const id = this.filter();
    if (id !== 'all') {
      const sector = SECTORS.find(s => s.id === id)!;
      return sector.projects.slice(0, PER_TAB).map(project => ({ project, sector }));
    }
    // "All": take projects with photos from each sector in turn.
    const photoSectors = this.tabs.filter(s => s.projectImageFit !== 'contain');
    const mixed: Item[] = [];
    for (let i = 0; mixed.length < PER_TAB && i < 10; i++) {
      for (const sector of photoSectors) {
        if (sector.projects[i] && mixed.length < PER_TAB) mixed.push({ project: sector.projects[i], sector });
      }
    }
    return mixed;
  });
}
