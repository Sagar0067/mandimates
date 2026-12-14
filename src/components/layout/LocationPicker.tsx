import { useAuth } from '@/context/AuthContext'
import { useI18n } from '@/context/LanguageContext'
import { locationChoices } from '@/data/mock'
import { cn } from '@/lib/cn'
import { MapPin, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

export function LocationPicker() {
  const { tr } = useI18n()
  const { user, updateUser } = useAuth()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const boxRef = useRef<HTMLDivElement>(null)
  const locKey = user ? `${user.district}|${user.state}` : 'Nashik|Maharashtra'
  const current = locationChoices.find((l) => l.key === locKey) ?? locationChoices.find((l) => l.key === 'Nashik|Maharashtra') ?? locationChoices[0]

  const grouped = useMemo(() => {
    const s = q.trim().toLowerCase()
    const filtered = locationChoices.filter(
      (l) => !s || l.label.toLowerCase().includes(s) || l.state.toLowerCase().includes(s) || l.district.toLowerCase().includes(s),
    )
    const map = new Map<string, typeof locationChoices>()
    for (const l of filtered) {
      const list = map.get(l.state) ?? []
      list.push(l)
      map.set(l.state, list)
    }
    return [...map.entries()]
  }, [q])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div ref={boxRef} className="relative hidden sm:block">
      <button
        type="button"
        aria-label={tr('location')}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 max-w-[240px] items-center gap-2 rounded-full border border-leaf-200 bg-leaf-50/80 pl-3 pr-4 text-left text-sm font-semibold text-leaf-800"
      >
        <MapPin className="h-4 w-4 shrink-0" />
        <span className="truncate">{current.label}</span>
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-leaf-100 bg-white shadow-xl">
          <div className="relative border-b border-leaf-100 p-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={tr('searchLocation')}
              className="h-10 w-full rounded-xl border border-leaf-200 bg-leaf-50/60 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-leaf-200"
            />
          </div>
          <div className="max-h-72 overflow-y-auto p-1">
            {grouped.length === 0 ? (
              <p className="px-3 py-4 text-sm text-leaf-800/70">{tr('noLocations')}</p>
            ) : (
              grouped.map(([state, places]) => (
                <div key={state} className="mb-1">
                  <p className="px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-leaf-700">{state}</p>
                  {places.map((l) => (
                    <button
                      key={l.key}
                      type="button"
                      onClick={() => {
                        updateUser({ district: l.district, state: l.state, locationLabel: l.label })
                        setOpen(false)
                        setQ('')
                      }}
                      className={cn(
                        'flex w-full rounded-xl px-3 py-2 text-left text-sm',
                        l.key === current.key ? 'bg-leaf-600 font-semibold text-white' : 'hover:bg-leaf-50',
                      )}
                    >
                      {l.district}
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
