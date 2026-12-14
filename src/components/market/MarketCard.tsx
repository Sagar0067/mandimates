import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { formatInrExact, formatPct } from '@/utils/format'
import type { Market, MarketPrice } from '@/types'
import { ArrowDownRight, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'

export function MarketCard({
  market,
  price,
  cropName,
  cropImage,
  onClick,
}: {
  market: Market
  price: MarketPrice
  cropName: string
  cropImage?: string
  onClick?: () => void
}) {
  const Trend = price.trend === 'up' ? ArrowUpRight : price.trend === 'down' ? ArrowDownRight : ArrowRight
  const tone = price.trend === 'up' ? 'text-leaf-600' : price.trend === 'down' ? 'text-red-600' : 'text-slate-600'
  return (
    <button type="button" onClick={onClick} className="w-full text-left">
      <Card className="transition hover:border-leaf-300">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-display font-semibold">{market.name}</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm text-leaf-800/70">
              <MapPin className="h-3.5 w-3.5" /> {market.distanceKm} km · {price.demand} demand
            </p>
          </div>
          <Badge tone={market.openStatus === 'Busy' ? 'amber' : 'green'}>{market.openStatus}</Badge>
        </div>
        <p className="mt-3 text-sm font-semibold text-leaf-800">
          {cropImage ? `${cropImage} ` : ''}{cropName}
        </p>
        <p className="mt-1 font-display text-3xl font-bold">{formatInrExact(price.modal, 0)}/kg</p>
        <p className={`mt-1 inline-flex items-center gap-1 text-sm font-semibold ${tone}`}>
          <Trend className="h-4 w-4" /> {formatPct(price.changePct)}
        </p>
        <p className="mt-2 text-sm text-leaf-800/70">
          Min {formatInrExact(price.min, 0)} · Max {formatInrExact(price.max, 0)}
        </p>
      </Card>
    </button>
  )
}
