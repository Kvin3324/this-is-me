import { content, type Content } from '../data/content'
import { contentEn } from '../data/content.en'

export type Locale = 'fr' | 'en'

interface LocaleConfig {
  /** Adresse de la page dans cette langue. */
  path: string
  /** Libellé court, affiché dans le lien de changement de langue. */
  label: string
  /** Nom complet, lu par les lecteurs d'écran. */
  name: string
  ogLocale: string
  ogImage: string
  content: Content
}

export const LOCALES: Record<Locale, LocaleConfig> = {
  fr: {
    path: '/',
    label: 'FR',
    name: 'Version française',
    ogLocale: 'fr_FR',
    ogImage: '/og-image.png',
    content,
  },
  en: {
    path: '/en/',
    label: 'EN',
    name: 'English version',
    ogLocale: 'en_US',
    ogImage: '/og-image-en.png',
    content: contentEn,
  },
}

export const isLocale = (value: string): value is Locale => Object.hasOwn(LOCALES, value)

export const localeFromPath = (pathname: string): Locale =>
  /^\/en(\/|$)/.test(pathname) ? 'en' : 'fr'
