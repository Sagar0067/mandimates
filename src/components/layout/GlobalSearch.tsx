import { buyers, crops, markets } from '@/data/mock'
import { Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Hit = { kind: 'Crop' | 'Market' | 'Buyer'; id: string; label: string; sub: string; to: string }

export function GlobalSearch({ placeholder }: { placeholder: string }) {
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  const hits = useMemo<Hit[]>(() => {
    const s = q.trim().toLowerCase()
    if (s.length < 1) return []
    const cropHits = crops
      .filter((c) => c.name.toLowerCase().includes(s) || Object.values(c.nameLocal).some((n) => n?.toLowerCase().includes(s)))
      .slice(0, 5)
      .map((c) => ({ kind: 'Crop' as const, id: c.id, label: `${c.image} ${c.name}`, sub: c.category, to: `/app/markets?crop=${c.id}` }))
    const marketHits = markets
      .filter((m) => `${m.name} ${m.area} ${m.district}`.toLowerCase().includes(s))
      .slice(0, 4)
      .map((m) => ({ kind: 'Market' as const, id: m.id, label: m.name, sub: `${m.area} · ${m.distanceKm} km`, to: `/app/markets/${m.id}` }))
    const buyerHits = buyers
      .filter((b) => `${b.name} ${b.location}`.toLowerCase().includes(s))
      .slice(0, 4)
      .map((b) => ({ kind: 'Buyer' as const, id: b.id, label: b.name, sub: b.location, to: `/app/buyers/${b.id}` }))
    return [...cropHits, ...marketHits, ...buyerHits].slice(0, 10)
  }, [q])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const go = (to: string) => {
    setOpen(false)
    setQ('')
    nav(to)
  }

  return (
    <div ref={boxRef} className="relative flex-1">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        value={q}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && hits[0]) {
            e.preventDefault()
            go(hits[0].to)
          }
          if (e.key === 'Escape') setOpen(false)
        }}
        className="h-11 w-full rounded-full border border-leaf-200 bg-leaf-50/50 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-leaf-200"
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {open && q.trim() && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-leaf-100 bg-white shadow-xl">
          {hits.length === 0 ? (
            <p className="px-4 py-3 text-sm text-leaf-800/70">No matching crops, markets or buyers.</p>
          ) : (
            <ul>
              {hits.map((h) => (
                <li key={`${h.kind}-${h.id}`}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-leaf-50"
                    onClick={() => go(h.to)}
                  >
                    <span>
                      <span className="block text-sm font-semibold">{h.label}</span>
                      <span className="block text-xs text-leaf-800/70">{h.sub}</span>
                    </span>
                    <span className="rounded-full bg-leaf-100 px-2 py-0.5 text-[10px] font-bold uppercase text-leaf-800">{h.kind}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
