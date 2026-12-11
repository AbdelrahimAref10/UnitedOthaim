import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { TranslatePipe } from './core/i18n/i18n.pipes';
import { I18nService } from './core/i18n/i18n.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, TranslatePipe],
  template: `
    <a class="skip-link" href="#main">{{ 'nav.skip' | t }}</a>
    <app-header />
    <main id="main" tabindex="-1">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: `
    .skip-link {
      position: fixed; inset-inline-start: 1rem; top: -4rem; z-index: 100;
      padding: .75rem 1rem; background: var(--accent); color: var(--on-accent); font-weight: 600;
    }
    .skip-link:focus { top: 1rem; }
    main:focus { outline: none; }
  `,
})
export class App {
  // Created here so the <html> lang/dir attributes stay in sync from the first render.
  protected i18n = inject(I18nService);
}
