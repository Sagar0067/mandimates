import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { LanguageCode } from '@/types'
import { t, type TranslationKey } from '@/i18n'

const LanguageContext = createContext<{
  lang: LanguageCode
  setLang: (l: LanguageCode) => void
  tr: (key: TranslationKey, vars?: Record<string, string | number>) => string
} | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LanguageCode>(() => {
    return (localStorage.getItem('mm-lang') as LanguageCode) || 'en'
  })
  const setLang = (l: LanguageCode) => {
    setLangState(l)
    localStorage.setItem('mm-lang', l)
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ur' ? 'rtl' : 'ltr'
  }
  const value = useMemo(
    () => ({
      lang,
      setLang,
      tr: (key: TranslationKey, vars?: Record<string, string | number>) => t(lang, key, vars),
    }),
    [lang],
  )
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('LanguageProvider missing')
  return ctx
}
