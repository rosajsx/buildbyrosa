'use client'

import { createContext, useContext, useEffect } from 'react'
import { createLocalStore } from '@/lib/localStore'
import { translations, Lang, TranslationKey } from '@/lib/translations'

interface LangContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: TranslationKey) => string
}

const isLang = (v: string | null): v is Lang => v !== null && Object.hasOwn(translations, v)
const langStore = createLocalStore<Lang>('lang', 'pt', isLang)
const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' }

const LangContext = createContext<LangContextValue>({
  lang: 'pt',
  setLang: () => {},
  t: (key) => translations.pt[key],
})

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = langStore.useValue()

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
  }, [lang])

  const setLang = (l: Lang) => langStore.set(l)

  const t = (key: TranslationKey) => translations[lang][key]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export const useLang = () => useContext(LangContext)
