import { derived, writable } from 'svelte/store';
import { en } from './en';
import { id } from './id';
import type { Dictionary, Locale } from './types';

const STORAGE_KEY = 'ternak-automation-locale';

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';

  if (window.location.pathname.startsWith('/id')) {
    return 'id';
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'id') {
    return saved;
  }

  return 'en';
}

export const locale = writable<Locale>(detectInitialLocale());

const dictionaries: Record<Locale, Dictionary> = { en, id };

export const t = derived(locale, ($locale) => dictionaries[$locale]);

export function setLocale(next: Locale): void {
  locale.set(next);

  if (typeof window === 'undefined') return;

  window.localStorage.setItem(STORAGE_KEY, next);
  document.documentElement.lang = next;
  document.title = dictionaries[next].meta.title;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', dictionaries[next].meta.description);
  }

  const hash = window.location.hash || '';
  const targetPath = next === 'id' ? `/id${hash}` : `/${hash}`;
  if (window.location.pathname + hash !== targetPath) {
    window.history.replaceState(null, '', targetPath);
  }
}

export function syncDocumentLocale(current: Locale): void {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = current;
  document.title = dictionaries[current].meta.title;
}
