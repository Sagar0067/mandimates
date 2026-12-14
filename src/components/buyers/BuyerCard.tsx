import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatInrExact, formatKg } from '@/utils/format'
import type { Buyer } from '@/types'
import { ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

export function BuyerCard({ buyer }: { buyer: Buyer }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-display font-semibold">{buyer.name}</p>
          <p className="text-sm text-leaf-800/70">{buyer.location} · {buyer.distanceKm} km</p>
        </div>
        {buyer.verified && (
          <Badge>
            <ShieldCheck className="mr-1 h-3.5 w-3.5" /> Verified
          </Badge>
        )}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        <p>Required: <strong>{formatKg(buyer.quantityRequiredKg)}</strong></p>
        <p>Offer: <strong>{formatInrExact(buyer.offeredPrice, 0)}/kg</strong></p>
        <p>Payment: <strong>{buyer.paymentTerms}</strong></p>
        <p>Demand: <strong>{buyer.demandStatus}</strong></p>
      </div>
      <div className="mt-4 flex gap-2">
        <Link to={`/app/buyers/${buyer.id}`} className="flex-1">
          <Button variant="outline" className="w-full">View Buyer</Button>
        </Link>
        <Link to={`/app/sell?buyer=${buyer.id}`} className="flex-1">
          <Button className="w-full">Send Offer</Button>
        </Link>
      </div>
    </Card>
  )
}
