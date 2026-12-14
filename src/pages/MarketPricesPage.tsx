import { MarketCard } from '@/components/market/MarketCard'
import { MarketMap } from '@/components/maps/MarketMap'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ErrorState, Skeleton } from '@/components/ui/states'
import { useAuth } from '@/context/AuthContext'
import { useI18n } from '@/context/LanguageContext'
import { AGMARKNET_COMMODITIES } from '@/data/agmarknetData'
import { crops, locationChoices, markets, marketsForLocation, recordInLocation } from '@/data/mock'
import { api, priceFor } from '@/services/api'
import type { CropCategory, MarketPrice } from '@/types'
import { cropLabel, formatInrExact } from '@/utils/format'
import { Award } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const cats: { id: CropCategory | 'all'; key: 'vegetables' | 'fruits' | 'pulses' | 'grains' | 'seeds' | 'otherCrops' | 'home' }[] = [
  { id: 'all', key: 'home' },
  { id: 'vegetables', key: 'vegetables' },
  { id: 'fruits', key: 'fruits' },
  { id: 'pulses', key: 'pulses' },
  { id: 'grains', key: 'grains' },
  { id: 'seeds', key: 'seeds' },
  { id: 'other', key: 'otherCrops' },
]

export function MarketPricesPage() {
  const { tr, lang } = useI18n()
  const { user } = useAuth()
  const nav = useNavigate()
  const [params] = useSearchParams()
  const cropFromUrl = params.get('crop')
  const [cat, setCat] = useState<CropCategory | 'all'>('vegetables')
  const [cropId, setCropId] = useState(cropFromUrl && crops.some((c) => c.id === cropFromUrl) ? cropFromUrl : 'tomato')
  const [prices, setPrices] = useState<MarketPrice[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(false)
  const [range, setRange] = useState<7 | 30 | 90>(7)
  const [showMap, setShowMap] = useState(false)

  const locKey = user ? `${user.district}|${user.state}` : 'Nashik|Maharashtra'
  const location = locationChoices.find((l) => l.key === locKey) ?? locationChoices[0]
  const localMarkets = useMemo(
    () => marketsForLocation(location.district, location.state),
    [location.district, location.state],
  )
  const localMarketIds = useMemo(() => new Set(localMarkets.map((m) => m.id)), [localMarkets])

  const selectedCrop = crops.find((c) => c.id === cropId)
  const selectedName = cropLabel(selectedCrop, lang)

  const load = () => {
    setLoading(true)
    setErr(false)
    api.getPrices(cropId).then(setPrices).catch(() => setErr(true)).finally(() => setLoading(false))
  }
  useEffect(load, [cropId])

  useEffect(() => {
    if (!cropFromUrl) return
    const found = crops.find((c) => c.id === cropFromUrl)
    if (!found) return
    setCropId(found.id)
    setCat(found.category)
  }, [cropFromUrl])

  const filteredCrops = useMemo(
    () => crops.filter((c) => cat === 'all' || c.category === cat),
    [cat],
  )

  useEffect(() => {
    if (!filteredCrops.length) return
    if (!filteredCrops.some((c) => c.id === cropId)) {
      setCropId(filteredCrops[0].id)
    }
  }, [filteredCrops, cropId])

  const visiblePrices = useMemo(
    () => prices.filter((p) => localMarketIds.has(p.marketId)),
    [prices, localMarketIds],
  )

  const chartPrice = useMemo(() => {
    return visiblePrices.find((x) => x.marketId === localMarkets[0]?.id) ?? visiblePrices[0] ?? prices[0]
  }, [visiblePrices, localMarkets, prices])

  const chart = useMemo(() => {
    return chartPrice?.history.slice(-range).map((h) => ({ date: h.date.slice(5), modal: h.modal })) ?? []
  }, [chartPrice, range])

  const histInsight = useMemo(() => {
    const p = chartPrice
    if (!p) return null
    const today = p.history.at(-1)?.modal ?? p.modal
    const d30 = p.history.at(-30)?.modal ?? today
    const pct = d30 ? ((today - d30) / d30) * 100 : 0
    return { today, yesterday: p.history.at(-2)?.modal, d7: p.history.at(-7)?.modal, d30, pct }
  }, [chartPrice])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-3xl font-bold">{tr('markets')}</h1>
        <p className="text-leaf-800/70">{tr('marketsSub')}</p>
      </div>
      <p className="text-sm text-leaf-800/70">
        {tr('showingPricesFor', { place: location.label, areas: localMarkets.map((m) => m.area).join(', ') || '—' })}
      </p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {cats.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setCat(c.id)
              const next = crops.filter((crop) => c.id === 'all' || crop.category === c.id)
              if (next[0]) setCropId(next[0].id)
            }}
            className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold ${cat === c.id ? 'bg-leaf-600 text-white' : 'bg-white border border-leaf-200'}`}
          >
            {c.id === 'all' ? tr('allCrops') : tr(c.key === 'home' ? 'home' : c.key)}
          </button>
        ))}
      </div>
      <div className="flex gap-2 overflow-x-auto">
        {filteredCrops.length === 0 ? (
          <p className="py-2 text-sm text-leaf-800/70">{tr('noCropsMatch')}</p>
        ) : (
          filteredCrops.map((c) => (
            <button key={c.id} type="button" onClick={() => setCropId(c.id)} className={`h-11 shrink-0 rounded-xl px-4 font-semibold ${cropId === c.id ? 'bg-leaf-700 text-white' : 'bg-white border'}`}>
              {c.image} {cropLabel(c, lang)}
            </button>
          ))
        )}
      </div>
      {err && <ErrorState message={tr('pricesError')} onRetry={load} />}
      {loading ? (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{[1, 2, 3, 4].map((i) => <Skeleton key={i} className="h-40" />)}</div>
      ) : visiblePrices.length === 0 ? (
        <Card>
          <p className="font-semibold">{tr('noMandiPrices', { place: location.label })}</p>
          <p className="mt-1 text-sm text-leaf-800/70">{tr('tryOtherCrop')}</p>
        </Card>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {visiblePrices.map((p) => {
            const m = markets.find((x) => x.id === p.marketId)
            if (!m) return null
            const crop = crops.find((c) => c.id === cropId)
            return (
              <MarketCard
                key={p.id}
                market={m}
                price={p}
                cropName={cropLabel(crop, lang) || cropId}
                cropImage={crop?.image}
                onClick={() => nav(`/app/markets/${m.id}?crop=${cropId}`)}
              />
            )
          })}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        <Link to={`/app/markets/compare?crop=${cropId}`}><Button>{tr('compareMarkets')}</Button></Link>
        <Button variant="outline" onClick={() => setShowMap((s) => !s)}>{tr('marketMap')}</Button>
      </div>
      {showMap && <MarketMap cropId={cropId} marketIds={[...localMarketIds]} />}

      {/* Official Agmarknet SIH Dataset Summary Card */}
      {(() => {
        const comm = AGMARKNET_COMMODITIES.find((c) => c.id === cropId)
        if (!comm) return null
        return (
          <Card className="border-leaf-300 bg-gradient-to-br from-leaf-50/50 to-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-leaf-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{comm.image}</span>
                <div>
                  <h3 className="font-display text-lg font-bold text-leaf-950">
                    {comm.name} — Agmarknet & SIH Dataset Records
                  </h3>
                  <p className="text-xs text-leaf-800/70">
                    Official market arrivals, modal rates, and state APMC data (01/09/2026)
                  </p>
                </div>
              </div>
              {comm.msp && (
                <div className="flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 border border-amber-300 shadow-sm">
                  <Award className="h-3.5 w-3.5 text-amber-700" />
                  Govt MSP (2026-27): ₹{comm.msp.toLocaleString('en-IN')}/Qtl (₹{(comm.msp / 100).toFixed(2)}/kg)
                </div>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl bg-white p-3 border border-leaf-100 shadow-sm">
                <p className="text-xs text-leaf-800/70">Benchmark Modal</p>
                <p className="font-display text-xl font-bold text-leaf-800">
                  ₹{comm.avgModalPerKg.toFixed(2)}/kg
                </p>
                <p className="text-[11px] text-slate-500">₹{(comm.avgModalPerKg * 100).toLocaleString('en-IN')}/Qtl</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-leaf-100 shadow-sm">
                <p className="text-xs text-leaf-800/70">Min Mandi Rate</p>
                <p className="font-display text-xl font-bold text-slate-800">
                  ₹{comm.minPerKg.toFixed(1)}/kg
                </p>
                <p className="text-[11px] text-slate-500">₹{(comm.minPerKg * 100).toLocaleString('en-IN')}/Qtl</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-leaf-100 shadow-sm">
                <p className="text-xs text-leaf-800/70">Max Mandi Rate</p>
                <p className="font-display text-xl font-bold text-emerald-700">
                  ₹{comm.maxPerKg.toFixed(1)}/kg
                </p>
                <p className="text-[11px] text-slate-500">₹{(comm.maxPerKg * 100).toLocaleString('en-IN')}/Qtl</p>
              </div>
              <div className="rounded-xl bg-white p-3 border border-leaf-100 shadow-sm">
                <p className="text-xs text-leaf-800/70">Category</p>
                <p className="font-display text-lg font-bold capitalize text-leaf-900">
                  {comm.category}
                </p>
                <p className="text-[11px] text-slate-500">{comm.records.length} reported markets</p>
              </div>
            </div>

            {(() => {
              const localRecords = comm.records.filter((r) => recordInLocation(r, location.district, location.state))
              if (localRecords.length === 0) {
                return (
                  <p className="mt-4 text-sm text-leaf-800/70">
                    No official Agmarknet rows for {location.label}. Cards above still show mandi rates for this district’s included areas.
                  </p>
                )
              }
              return (
              <div className="mt-4 overflow-hidden rounded-xl border border-leaf-100 bg-white">
                <div className="bg-leaf-50/80 px-3 py-2 text-xs font-semibold text-leaf-900">
                  📍 {location.label} APMC breakdown ({comm.name})
                </div>
                <div className="max-h-56 overflow-y-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="sticky top-0 bg-slate-50 text-slate-600 border-b">
                      <tr>
                        <th className="px-3 py-2 font-semibold">State / District</th>
                        <th className="px-3 py-2 font-semibold">Market / APMC</th>
                        <th className="px-3 py-2 font-semibold">Variety / Grade</th>
                        <th className="px-3 py-2 font-semibold text-right">Modal (₹/kg)</th>
                        <th className="px-3 py-2 font-semibold text-right">Quintal Rate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {localRecords.map((r, i) => (
                        <tr key={i} className="hover:bg-leaf-50/40">
                          <td className="px-3 py-2 font-medium text-slate-800">{r.state}, {r.district}</td>
                          <td className="px-3 py-2 text-slate-700">{r.market}</td>
                          <td className="px-3 py-2 text-slate-500">{r.variety} · {r.grade}</td>
                          <td className="px-3 py-2 text-right font-bold text-leaf-800">₹{(r.modalPrice / 100).toFixed(1)}</td>
                          <td className="px-3 py-2 text-right text-slate-600">₹{r.modalPrice.toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              )
            })()}
          </Card>
        )
      })()}

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display font-semibold">{tr('priceTrend')} — {selectedName}</p>
          <div className="flex gap-1">
            {([7, 30, 90] as const).map((n) => (
              <button key={n} type="button" onClick={() => setRange(n)} className={`h-9 rounded-lg px-3 text-sm font-semibold ${range === n ? 'bg-leaf-600 text-white' : 'bg-leaf-50'}`}>{n}D</button>
            ))}
          </div>
        </div>
        <div className="mt-3 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chart}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`₹${v}`, 'Modal']} />
              <Line type="monotone" dataKey="modal" stroke="#166534" strokeWidth={2} name="₹/kg" dot={{ r: 3, fill: '#fff', stroke: '#166534', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        {histInsight && (
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
            <p>{tr('today')}: <strong>{formatInrExact(histInsight.today, 0)}/kg</strong></p>
            <p>{tr('yesterday')}: <strong>{formatInrExact(histInsight.yesterday ?? 0, 0)}/kg</strong></p>
            <p>{tr('daysAgo7')}: <strong>{formatInrExact(histInsight.d7 ?? 0, 0)}/kg</strong></p>
            <p>{tr('daysAgo30')}: <strong>{formatInrExact(histInsight.d30, 0)}/kg</strong></p>
          </div>
        )}
      </Card>
    </div>
  )
}

export function MarketDetailsPage() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const cropId = params.get('crop') ?? 'tomato'
  const market = markets.find((m) => m.id === id)
  const { tr } = useI18n()
  if (!market) return <p>Market not found.</p>
  const quotes = ['tomato', 'onion', 'wheat'].map((c) => ({ crop: c, price: priceFor(c, market.id) }))
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">{market.name}</h1>
      <p>{market.area}, {market.district} · {market.distanceKm} km · {market.type}</p>
      <div className="grid gap-3 md:grid-cols-3">
        {quotes.map((q) => (
          <Card key={q.crop}>
            <p className="font-semibold capitalize">{q.crop}</p>
            {q.price ? (
              <>
                <p className="font-display text-3xl font-bold">{formatInrExact(q.price.modal, 0)}/kg</p>
                <p className="text-sm">Min {q.price.min} · Max {q.price.max}</p>
                <p className="text-sm">{q.price.demand} demand</p>
              </>
            ) : (
              <p className="text-sm text-leaf-800/70">No quote today</p>
            )}
          </Card>
        ))}
      </div>
      <div className="flex gap-2">
        <Link to={`/app/markets/compare?crop=${cropId}`}><Button>{tr('compareMarkets')}</Button></Link>
        <Link to="/app/buyers"><Button variant="orange">{tr('findBuyersCta')}</Button></Link>
      </div>
    </div>
  )
}
