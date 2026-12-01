import type { LocalizedText } from './portfolioData';
import kennzeichenSucheImg from '../assets/images/kennzeichen-suche.png';
import loftitemsStorefrontImg from '../assets/images/loftitems_storefront.jpg';
import loftitemsPayloadCmsImg from '../assets/images/loftitems_payload_cms.jpg';

const resolveSrc = (asset: string | { src: string }): string =>
  typeof asset === 'string' ? asset : asset.src;

export type WorkStatus = 'done' | 'in-progress';

export interface WorkImage {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface WorkShowcaseItem {
  id: string;
  index: string;
  title: LocalizedText;
  status: WorkStatus;
  description: LocalizedText;
  technologies: string[];
  links: { href: string; label: LocalizedText }[];
  images: WorkImage[];
}

export const MY_WORKS: WorkShowcaseItem[] = [
  {
    id: 'work-loftitems',
    index: '01',
    title: {
      de: 'loftitems.de — Online-Shop für Designer-Möbel im Loft-Stil',
      en: 'loftitems.de — Designer Loft-Style Furniture Online Store',
    },
    status: 'done',
    description: {
      de: 'Eigenentwickelter Online-Shop für Designer-Möbel im Loft-Stil — komplett von Grund auf umgesetzt: vom UI-Design und der Bildbearbeitung über die Payment-Integration bis hin zur Einrichtung der Werbekampagnen.',
      en: 'End-to-end online store for designer loft-style furniture — built completely from scratch, covering UI design and product photo editing, payment system integration, and ad campaign setup.',
    },
    technologies: ['Nuxt', 'Payload CMS'],
    links: [
      {
        href: 'https://loftitems.de',
        label: { de: 'loftitems.de öffnen', en: 'Visit loftitems.de' },
      },
    ],
    images: [
      {
        src: resolveSrc(loftitemsStorefrontImg),
        alt: {
          de: 'loftitems.de Storefront mit Hero-Bereich und Designer-Möbel-Highlights',
          en: 'loftitems.de storefront featuring hero banner and designer furniture highlights',
        },
        caption: {
          de: 'Storefront & Produktübersicht',
          en: 'Storefront & Product Highlights',
        },
      },
      {
        src: resolveSrc(loftitemsPayloadCmsImg),
        alt: {
          de: 'Payload CMS Admin-Oberfläche mit Layout-Blöcken und E-Commerce-Verwaltung',
          en: 'Payload CMS admin interface with modular layout blocks and e-commerce management',
        },
        caption: {
          de: 'Payload CMS & Page Builder',
          en: 'Payload CMS & Page Builder',
        },
      },
    ],
  },
  {
    id: 'work-kennzeichen-suche',
    index: '02',
    title: {
      de: 'Kfz-Kennzeichen-Suche',
      en: 'German License Plate Search',
    },
    status: 'done',
    description: {
      de: 'Einfache und schnelle Suche nach deutschen Städten und Landkreisen anhand ihrer Kfz-Kennzeichen. Ich habe die Anwendung 2019–2020 während meiner Ausbildung entwickelt. Sie war eines meiner ersten Lernprojekte mit Vue 2.',
      en: 'A quick, simple way to look up German cities and districts by their license plate codes. I built it in 2019–2020 during my vocational training as one of my first projects for learning Vue 2.',
    },
    technologies: ['Vue 2'],
    links: [
      {
        href: 'https://gerasem.github.io/kennzeichen-suche/',
        label: { de: 'Website öffnen', en: 'Visit website' },
      },
      {
        href: 'https://github.com/gerasem/kennzeichen-suche',
        label: { de: 'Quellcode auf GitHub', en: 'Source code on GitHub' },
      },
    ],
    images: [
      {
        src: resolveSrc(kennzeichenSucheImg),
        alt: {
          de: 'Startansicht der Kfz-Kennzeichen-Suche mit Eingabefeld für das Ortskürzel',
          en: 'German license plate search home screen with a field for the regional code',
        },
        caption: {
          de: 'Kfz-Kennzeichen-Suche',
          en: 'German License Plate Search',
        },
      },
    ],
  },
];
