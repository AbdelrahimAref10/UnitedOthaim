import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DOCUMENT } from '@angular/common';
import { firstValueFrom } from 'rxjs';

export type Language = 'ar' | 'en';

const STORAGE_KEY = 'uo-lang';
const DEFAULT_LANGUAGE: Language = 'ar';

type Dictionary = { [key: string]: string | Dictionary };

/**
 * Loads `assets/i18n/<lang>.json` and resolves dotted keys such as `home.hero.title`.
 * The first language is loaded before the app renders (see app.config.ts), so no raw keys flash on screen.
 */
@Injectable({ providedIn: 'root' })
export class I18nService {
  private http = inject(HttpClient);
  private document = inject(DOCUMENT);
  private cache = new Map<Language, Dictionary>();
  private dictionary = signal<Dictionary>({});

  readonly lang = signal<Language>(this.initialLanguage());
  readonly isRtl = computed(() => this.lang() === 'ar');

  /** Loads a language and makes it the active one. */
  async use(lang: Language): Promise<void> {
    if (!this.cache.has(lang)) {
      const data = await firstValueFrom(this.http.get<Dictionary>(`assets/i18n/${lang}.json`));
      this.cache.set(lang, data);
    }
    this.dictionary.set(this.cache.get(lang)!);
    this.lang.set(lang);
    const html = this.document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch { /* storage unavailable */ }
  }

  toggle(): Promise<void> {
    return this.use(this.lang() === 'ar' ? 'en' : 'ar');
  }

  /** Returns the text for a key, or the key itself when it is missing so gaps are easy to spot. */
  t(key: string, params?: Record<string, string | number>): string {
    let value: unknown = this.dictionary();
    for (const part of key.split('.')) {
      value = (value as Dictionary | undefined)?.[part];
    }
    if (typeof value !== 'string') return key;
    return params ? value.replace(/\{(\w+)\}/g, (m, p) => String(params[p] ?? m)) : value;
  }

  private initialLanguage(): Language {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en') return stored;
    } catch { /* storage unavailable */ }
    return DEFAULT_LANGUAGE;
  }
}
