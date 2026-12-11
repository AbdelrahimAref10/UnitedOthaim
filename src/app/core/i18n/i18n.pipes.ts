import { Pipe, PipeTransform, inject } from '@angular/core';
import { I18nService } from './i18n.service';
import { LocalizedText } from '../models/content.model';

/** `{{ 'home.hero.title' | t }}` — text from assets/i18n/<lang>.json */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }
}

/** `{{ sector.name | loc }}` — picks the active language from a LocalizedText */
@Pipe({ name: 'loc', pure: false })
export class LocalizePipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(text: LocalizedText | null | undefined): string {
    return text ? text[this.i18n.lang()] : '';
  }
}

/** `{{ 2024 | num }}` — Arabic-Indic digits in Arabic, Latin digits in English */
@Pipe({ name: 'num', pure: false })
export class NumberPipe implements PipeTransform {
  private i18n = inject(I18nService);
  transform(value: number | string): string {
    return this.i18n.lang() === 'ar'
      ? String(value).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[+d])
      : String(value);
  }
}

export const I18N_PIPES = [TranslatePipe, LocalizePipe, NumberPipe] as const;
