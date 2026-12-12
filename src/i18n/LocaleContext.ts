import { createContext, useContext } from 'react'
import type { Content } from '../data/content'
import { LOCALES, type Locale } from './locales'

export const LocaleContext = createContext<Locale>('fr')

export const useLocale = (): Locale => useContext(LocaleContext)

/** Textes du site dans la langue de la page. */
export const useContent = (): Content => LOCALES[useLocale()].content
