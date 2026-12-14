import { languages } from '@/i18n'
import { useI18n } from '@/context/LanguageContext'
import type { LanguageCode } from '@/types'

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, tr } = useI18n()
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      {!compact && <span className="hidden sm:inline text-leaf-800">{tr('language')}</span>}
      <span className="sr-only">{tr('language')}</span>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as LanguageCode)}
        className="h-10 rounded-full border border-leaf-200 bg-white px-3 text-sm font-semibold text-leaf-800"
        aria-label={tr('language')}
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  )
}
