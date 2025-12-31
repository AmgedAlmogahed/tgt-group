export type Language = 'nl' | 'en';

export type PageId = 'home' | 'traffic' | 'cleaning' | 'admin' | 'under-construction';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  name: string;
}

export interface PriceItem {
  service: string;
  price: string;
}

export enum SectionId {
  HOME = 'home',
  VERKEER = 'verkeer',
  SCHOONMAAK = 'schoonmaak',
  WERKWIJZE = 'werkwijze',
  TARIEVEN = 'tarieven',
  CONTACT = 'contact',
}