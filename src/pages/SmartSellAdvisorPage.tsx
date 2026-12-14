import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { useFarm } from '@/context/FarmContext'
import { buyers, crops } from '@/data/mock'
import { advisorOptions } from '@/services/api'
import type { QualityGrade, Sale } from '@/types'
import { formatInrExact } from '@/utils/format'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function SmartSellAdvisorPage() {
  const { stock, completeSale } = useFarm()
  const nav = useNavigate()
  const [cropId, setCropId] = useState('tomato')
  const [qty, setQty] = useState(stock.find((s) => s.cropId === 'tomato')?.availableKg || 1000)
  const [quality, setQuality] = useState<QualityGrade>('Grade A')
  const options = useMemo(() => advisorOptions(cropId, qty), [cropId, qty])
  const best = options[0]

  const sellBest = () => {
    if (!best || best.kind !== 'buyer') {
      nav('/app/markets/compare')
      return
    }
    const buyer = buyers.find((b) => b.id === best.id)
    const sale: Sale = {
      id: `sale-live-${Date.now()}`,
      cropId,
      quantityKg: qty,
      buyerId: best.id,
      buyerName: best.name,
      marketName: buyer?.location ?? 'Buyer pickup',
      sellingPrice: best.offer,
      date: '2026-08-31',
      transportCost: best.transportPerKg * qty,
      commission: 0,
      grossRevenue: best.offer * qty,
      netRevenue: best.net * qty,
      paymentStatus: 'Processing',
    }
    completeSale(sale)
    nav('/app/sales')
  }

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Smart Sell Advisor</h1>
      <p className="text-leaf-800/70">Find where your produce can earn the best estimated net return. Recommendations are estimates based on available data — we never guarantee profit.</p>
      <Card className="grid gap-3 md:grid-cols-4">
        <div><Label>Crop</Label><Select value={cropId} onChange={(e) => setCropId(e.target.value)}>{crops.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select></div>
        <div><Label>Quantity kg</Label><Input type="number" value={qty} onChange={(e) => setQty(Number(e.target.value))} /></div>
        <div><Label>Quality</Label><Select value={quality} onChange={(e) => setQuality(e.target.value as QualityGrade)}><option>Grade A</option><option>Grade B</option></Select></div>
        <div><Label>Location</Label><Input value="Nashik" readOnly /></div>
      </Card>
      {best && (
        <Card className="border-leaf-500 bg-leaf-50">
          <p className="text-sm font-bold uppercase">🏆 Best option · estimated</p>
          <p className="mt-1 font-display text-2xl font-bold">{best.name}</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <p>Offer: <strong>{formatInrExact(best.offer, 2)}/kg</strong></p>
            <p>Transport: <strong>{formatInrExact(best.transportPerKg, 2)}/kg</strong></p>
            <p>Estimated net: <strong>{formatInrExact(best.net, 2)}/kg</strong></p>
          </div>
          <ul className="mt-3 space-y-1 text-sm">
            {best.reasons.map((r) => <li key={r}>✓ {r}</li>)}
          </ul>
          <p className="mt-2 text-xs">Based on available market data. Never a guarantee of profit or payment.</p>
          <Button className="mt-4" onClick={sellBest}>Sell to {best.name}</Button>
        </Card>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        {options.slice(1, 5).map((o) => (
          <Card key={o.id + o.kind}>
            <p className="text-xs uppercase text-leaf-700">{o.kind}</p>
            <p className="font-display font-semibold">{o.name}</p>
            <p>Net {formatInrExact(o.net, 2)}/kg · Offer {formatInrExact(o.offer, 2)}/kg</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
