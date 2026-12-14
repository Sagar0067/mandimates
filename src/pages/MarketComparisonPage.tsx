import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Select } from '@/components/ui/input'
import { useFarm } from '@/context/FarmContext'
import { comparisonRows } from '@/services/api'
import { crops } from '@/data/mock'
import { formatInrExact, formatKg } from '@/utils/format'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function MarketComparisonPage() {
  const [params] = useSearchParams()
  const { stock } = useFarm()
  const [cropId, setCropId] = useState(params.get('crop') ?? 'tomato')
  const [view, setView] = useState<'list' | 'table'>('table')
  const qty = stock.find((s) => s.cropId === cropId)?.availableKg || 1000
  const rows = useMemo(() => comparisonRows(cropId, qty), [cropId, qty])
  const best = rows[0]
  const nashik = rows.find((r) => r.market.id === 'nashik-apmc')
  const extra = best && nashik ? (best.net - nashik.net) * qty : 0

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Compare Markets</h1>
      <p className="text-leaf-800/70">We recommend the best estimated net return — selling price minus transport and other costs — not the highest mandi rate alone.</p>
      <div className="flex flex-wrap gap-3">
        <Select value={cropId} onChange={(e) => setCropId(e.target.value)} className="max-w-xs">
          {crops.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </Select>
        <div className="flex rounded-xl border bg-white p-1">
          <button type="button" className={`h-10 rounded-lg px-3 font-semibold ${view === 'list' ? 'bg-leaf-600 text-white' : ''}`} onClick={() => setView('list')}>List view</button>
          <button type="button" className={`h-10 rounded-lg px-3 font-semibold ${view === 'table' ? 'bg-leaf-600 text-white' : ''}`} onClick={() => setView('table')}>Comparison view</button>
        </div>
      </div>
      {best && (
        <Card className="border-leaf-400 bg-leaf-50">
          <p className="text-sm font-bold uppercase tracking-wide text-leaf-800">🏆 Best net return</p>
          <p className="mt-1 font-display text-2xl font-bold">{best.market.name}</p>
          <p className="text-lg">{formatInrExact(best.net, 2)}/kg estimated net</p>
          <p className="mt-2 text-sm">You could earn approximately {formatInrExact(extra, 0)} more by selling your {formatKg(qty)} stock in {best.market.name} instead of Nashik.</p>
          <p className="mt-1 text-xs text-leaf-800/70">Estimated · based on available market data. We never guarantee profit.</p>
          <div className="mt-4 flex gap-2">
            <Link to={`/app/markets/${best.market.id}`}><Button>View Market</Button></Link>
            <Link to="/app/buyers"><Button variant="orange">Find Buyers</Button></Link>
          </div>
        </Card>
      )}
      {view === 'list' ? (
        <div className="space-y-3">
          {rows.map((r, i) => (
            <Card key={r.market.id} className={i === 0 ? 'border-leaf-400' : ''}>
              <div className="flex justify-between">
                <p className="font-display font-semibold">{r.market.name}</p>
                {i === 0 && <span className="rounded-full bg-leaf-600 px-2 py-0.5 text-xs font-bold text-white">Best</span>}
              </div>
              <p>Price {formatInrExact(r.price.modal, 0)}/kg · {r.market.distanceKm} km · {r.price.demand}</p>
              <p>Transport {formatInrExact(r.transport, 0)} · Net {formatInrExact(r.net, 2)}/kg</p>
            </Card>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-leaf-100 bg-white">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-leaf-50 text-leaf-900">
              <tr>
                {['Market', 'Price', 'Distance', 'Demand', 'Transport', 'Net Return'].map((h) => (
                  <th key={h} className="px-3 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.market.id} className={i === 0 ? 'bg-leaf-50 font-semibold' : 'border-t'}>
                  <td className="px-3 py-3">{r.market.name}</td>
                  <td className="px-3 py-3">{formatInrExact(r.price.modal, 0)}/kg</td>
                  <td className="px-3 py-3">{r.market.distanceKm} km</td>
                  <td className="px-3 py-3">{r.price.demand}</td>
                  <td className="px-3 py-3">{formatInrExact(r.transport, 0)}</td>
                  <td className="px-3 py-3">{formatInrExact(r.net, 2)}/kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Card>
        <p className="font-display font-semibold">Estimated net return by market</p>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rows.map((r) => ({ name: r.market.area, net: Number(r.net.toFixed(2)) }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="net" fill="#166534" name="₹/kg net" radius={6} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
