export type Page = 'home' | 'services' | 'resellers' | 'api' | 'blog' | 'faq' | 'contact' | 'dashboard' | 'support';
export type Lang = 'ar' | 'en';

export interface TranslationSet {
  [key: string]: string;
}

export interface Translations {
  ar: TranslationSet;
  en: TranslationSet;
}

export interface ServiceItem {
  id: string;
  name: { ar: string; en: string };
  pricePerK: number;
  speed: { ar: string; en: string };
}

export interface ServicesData {
  [category: string]: ServiceItem[];
}
