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

/** `{{ 2024 | num }}` — Latin digits in both languages (the client wants English digits in Arabic too). */
@Pipe({ name: 'num', pure: false })
export class NumberPipe implements PipeTransform {
  transform(value: number | string): string {
    return String(value);
  }
}

export const I18N_PIPES = [TranslatePipe, LocalizePipe, NumberPipe] as const;
