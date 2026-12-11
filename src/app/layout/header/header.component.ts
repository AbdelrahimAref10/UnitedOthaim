import { Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { filter } from 'rxjs';
import { I18nService } from '../../core/i18n/i18n.service';
import { ThemeService } from '../../core/theme/theme.service';
import { TranslatePipe } from '../../core/i18n/i18n.pipes';
import { IconComponent } from '../../shared/icon/icon.component';
import { NAV_LINKS } from '../nav-links';

@Component({
  selector: 'app-header',
  imports: [RouterLink, TranslatePipe, IconComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  protected i18n = inject(I18nService);
  protected theme = inject(ThemeService);
  private document = inject(DOCUMENT);
  protected links = NAV_LINKS;
  protected menuOpen = signal(false);
  protected scrolled = signal(false);
  private onHome = signal(false);
  /** On the home page, before scrolling, the header sits transparent on top of the hero photos. */
  protected overHero = computed(() => this.onHome() && !this.scrolled() && !this.menuOpen());

  constructor() {
    inject(Router).events.pipe(filter(e => e instanceof NavigationEnd)).subscribe(e => {
      this.menuOpen.set(false);
      this.onHome.set(e.urlAfterRedirects.split(/[?#]/)[0] === '/');
      this.onScroll();
    });
    effect(() => this.document.body.style.setProperty('overflow', this.menuOpen() ? 'hidden' : ''));
  }

  @HostListener('window:scroll')
  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 40);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.menuOpen.set(false);
  }
}
