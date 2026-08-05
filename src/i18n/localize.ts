import type { Locale } from './dictionary';

export function L(locale: Locale, ko: string, en?: string | null): string {
  if (locale === 'en' && en && en.trim()) return en;
  return ko;
}
