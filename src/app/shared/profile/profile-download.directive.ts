import { Directive, computed, inject, signal } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { COMPANY } from '../../data/company';

/**
 * Turns a link into the "download company profile" link for the open language.
 *
 * The file is fetched by the page and saved under a readable name, so the download does not
 * depend on how the browser or a download manager handles plain links. If fetching fails,
 * the PDF opens in a new tab instead. The href stays real, so right-click "Save link as" works too.
 *
 * Usage: <a appProfileDownload>Download profile</a>
 */
@Directive({
  selector: 'a[appProfileDownload]',
  host: {
    '[attr.href]': 'url()',
    '[attr.aria-busy]': 'busy() || null',
    '(click)': 'download($event)',
  },
})
export class ProfileDownloadDirective {
  private i18n = inject(I18nService);

  readonly url = computed(() => COMPANY.profilePdf[this.i18n.lang()]);
  readonly busy = signal(false);

  async download(event: MouseEvent): Promise<void> {
    // Let the browser handle "open in new tab" (Ctrl/Cmd/Shift/middle click).
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (this.busy()) return;

    const href = new URL(this.url(), document.baseURI).href;
    this.busy.set(true);
    try {
      const response = await fetch(href);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = COMPANY.profileFileName[this.i18n.lang()];
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 30_000);
    } catch {
      window.open(href, '_blank', 'noopener');
    } finally {
      this.busy.set(false);
    }
  }
}
