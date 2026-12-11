import { Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, input, signal, viewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { I18N_PIPES } from '../../core/i18n/i18n.pipes';
import { I18nService } from '../../core/i18n/i18n.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { RevealDirective } from '../../shared/motion/reveal.directive';
import { CountUpDirective } from '../../shared/motion/count-up.directive';
import { CtaBand } from '../home/sections/cta/cta.section';
import { SECTORS, findSector } from '../../data/sectors';
import { clientLogo } from '../../data/company';
import { SectorProject } from '../../core/models/content.model';

const PROJECTS_PREVIEW = 9;
const SERVICE_ICONS = ['gear', 'wrench', 'layers', 'check', 'plan', 'building'];

/** /sectors/:id — all content comes from src/app/data/sectors/<id>.ts */
@Component({
  selector: 'app-sector-page',
  imports: [RouterLink, IconComponent, RevealDirective, CountUpDirective, CtaBand, ...I18N_PIPES],
  templateUrl: './sector.page.html',
  styleUrl: './sector.page.css',
})
export class SectorPage {
  /** Route parameter, bound by the router. */
  id = input.required<string>();

  private i18n = inject(I18nService);
  protected sectors = SECTORS;
  protected serviceIcons = SERVICE_ICONS;
  protected sector = computed(() => findSector(this.id()));
  protected others = computed(() => SECTORS.filter(s => s.id !== this.id()));

  // In-page navigation
  protected anchors = computed(() => {
    const s = this.sector();
    return [
      { id: 'overview', key: 'sector.overview' },
      { id: 'services', key: 'sector.services' },
      ...(s?.projects.length ? [{ id: 'projects', key: 'sector.projects' }] : []),
      { id: 'strengths', key: 'sector.strengths' },
      ...(s?.clients.length ? [{ id: 'sector-clients', key: 'sector.clients' }] : []),
    ];
  });
  protected activeAnchor = signal('overview');

  // Projects
  protected showAll = signal(false);
  protected projects = computed(() => {
    const all = this.sector()?.projects ?? [];
    return this.showAll() ? all : all.slice(0, PROJECTS_PREVIEW);
  });
  protected hasMoreProjects = computed(() => (this.sector()?.projects.length ?? 0) > PROJECTS_PREVIEW);
  protected clientLogos = computed(() => (this.sector()?.clients ?? []).map(clientLogo));

  // Project viewer (native <dialog>)
  private dialog = viewChild<ElementRef<HTMLDialogElement>>('viewer');
  protected viewing = signal<number | null>(null);
  protected viewed = computed<SectorProject | null>(() => {
    const i = this.viewing();
    return i === null ? null : this.sector()?.projects[i] ?? null;
  });

  constructor() {
    const router = inject(Router);
    const title = inject(Title);
    effect(() => {
      const sector = this.sector();
      if (!sector) {
        router.navigate(['/']);
        return;
      }
      title.setTitle(`${sector.name[this.i18n.lang()]} | ${this.i18n.t('brandShort')}`);
    });
    effect(() => {
      this.id();
      this.showAll.set(false);
      this.activeAnchor.set('overview');
    });

    // Highlight the in-page link for the section in view.
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const observer = new IntersectionObserver(
        entries => entries.forEach(e => e.isIntersecting && this.activeAnchor.set(e.target.id)),
        { rootMargin: '-40% 0px -55% 0px' },
      );
      const observeAll = () => {
        observer.disconnect();
        this.anchors().forEach(a => {
          const el = document.getElementById(a.id);
          if (el) observer.observe(el);
        });
      };
      observeAll();
      const sub = router.events.subscribe(() => requestAnimationFrame(observeAll));
      destroyRef.onDestroy(() => { observer.disconnect(); sub.unsubscribe(); });
    });
  }

  protected open(index: number): void {
    this.viewing.set(index);
    this.dialog()?.nativeElement.showModal();
  }

  protected close(): void {
    this.dialog()?.nativeElement.close();
  }

  protected step(delta: number): void {
    const total = this.sector()?.projects.length ?? 0;
    this.viewing.update(i => (i === null ? 0 : (i + delta + total) % total));
  }

  protected onDialogKey(event: KeyboardEvent): void {
    const rtl = this.i18n.isRtl();
    if (event.key === 'ArrowRight') this.step(rtl ? -1 : 1);
    if (event.key === 'ArrowLeft') this.step(rtl ? 1 : -1);
  }

  /** Clicking the dark backdrop (outside the panel) closes the viewer. */
  protected onDialogClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }
}
