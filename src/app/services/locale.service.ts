import { Injectable, signal } from '@angular/core';

export type AvailableLocale = 'es-CO' | 'fr' | 'en';

@Injectable({
  providedIn: 'root',
})
export class LocaleService {
  private currentLocale = signal<AvailableLocale>('es-CO');

  constructor() {
    this.currentLocale.set((localStorage.getItem('locale') as AvailableLocale) ?? 'es-CO');
  }

  get getLocale() {
    return this.currentLocale();
  }

  changeLocale(locale: AvailableLocale) {
    localStorage.setItem('locale', locale);
    this.currentLocale.set(locale);
    window.location.reload();
  }
}
