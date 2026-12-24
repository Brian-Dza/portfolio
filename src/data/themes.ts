export type ThemeId =
  | 'deep-ocean'
  | 'formal'
  | 'terracotta'
  | 'steel-sky'
  | 'midnight-bloom'
  | 'indigo-noren';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  swatchClass: string;
  subtitle: {
    es: string;
    en: string;
  };
}

export const DEFAULT_THEME_ID: ThemeId = 'deep-ocean';

export const THEMES: readonly ThemeConfig[] = [
  {
    id: 'deep-ocean',
    name: 'Deep Ocean',
    swatchClass: 'swatch-deep-ocean',
    subtitle: {
      es: 'Abisal y cian',
      en: 'Abyssal & cyan',
    },
  },
  {
    id: 'formal',
    name: 'Formal',
    swatchClass: 'swatch-formal',
    subtitle: {
      es: 'Editorial oscuro',
      en: 'Dark editorial',
    },
  },
  {
    id: 'terracotta',
    name: 'Terracotta',
    swatchClass: 'swatch-terracotta',
    subtitle: {
      es: 'Carbón y terracota',
      en: 'Charcoal & terracotta',
    },
  },
  {
    id: 'steel-sky',
    name: 'Steel Sky',
    swatchClass: 'swatch-steel-sky',
    subtitle: {
      es: 'Grafito y cuadrícula',
      en: 'Graphite & grid',
    },
  },
  {
    id: 'midnight-bloom',
    name: 'Midnight Bloom',
    swatchClass: 'swatch-midnight-bloom',
    subtitle: {
      es: 'Púrpura y cristal',
      en: 'Purple & glass',
    },
  },
  {
    id: 'indigo-noren',
    name: 'Indigo Noren',
    swatchClass: 'swatch-indigo-noren',
    subtitle: {
      es: 'Índigo y trama',
      en: 'Indigo & weave',
    },
  },
] as const;
