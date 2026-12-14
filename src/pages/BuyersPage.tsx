import { BuyerCard } from '@/components/buyers/BuyerCard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ErrorState, Skeleton } from '@/components/ui/states'
import { useI18n } from '@/context/LanguageContext'
import { api } from '@/services/api'
import type { Buyer } from '@/types'
import { formatInrExact, formatKg } from '@/utils/format'
import { ShieldCheck } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export function BuyersPage() {
  const { tr } = useI18n()
  const [buyers, setBuyers] = useState<Buyer[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(false)
  const load = () => {
    setLoading(true)
    setErr(false)
    api.getBuyers().then(setBuyers).catch(() => setErr(true)).finally(() => setLoading(false))
  }
  useEffect(load, [])
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">{tr('findBuyers')}</h1>
      <p className="text-leaf-800/70">Verified buyers looking for produce like yours.</p>
      {err && <ErrorState message={tr('buyersError')} onRetry={load} />}
      {loading ? <div className="grid gap-3 md:grid-cols-2">{[1, 2, 3].map((i) => <Skeleton key={i} className="h-48" />)}</div> : (
        <div className="grid gap-3 md:grid-cols-2">{buyers.map((b) => <BuyerCard key={b.id} buyer={b} />)}</div>
      )}
    </div>
  )
}

export function BuyerDetailsPage() {
  const { id } = useParams()
  const [buyer, setBuyer] = useState<Buyer | null>(null)
  useEffect(() => {
    if (id) api.getBuyer(id).then(setBuyer)
  }, [id])
  if (!buyer) return <Skeleton className="h-64" />
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">{buyer.name}</h1>
          <p>{buyer.location}</p>
        </div>
        {buyer.verified && <Badge><ShieldCheck className="mr-1 h-4 w-4" /> Verified Buyer</Badge>}
      </div>
      <Card>
        <p>{buyer.about}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 text-sm">
          <p>Crop required: <strong className="capitalize">{buyer.currentCropId}</strong></p>
          <p>Quantity: <strong>{formatKg(buyer.quantityRequiredKg)}</strong></p>
          <p>Offer: <strong>{formatInrExact(buyer.offeredPrice, 0)}/kg</strong></p>
          <p>Typical lot: <strong>{formatKg(buyer.typicalQuantityKg)}</strong></p>
          <p>Payment: <strong>{buyer.paymentTerms}</strong></p>
          <p>Procurement: <strong>{buyer.procurementDate}</strong></p>
          <p>Demand: <strong>{buyer.demandStatus}</strong></p>
          <p>Distance: <strong>{buyer.distanceKm} km</strong></p>
        </div>
      </Card>
      <Card>
        <p className="font-display font-semibold">Farmer reviews</p>
        {buyer.reviews.length === 0 && <p className="mt-2 text-sm text-leaf-800/70">No reviews yet.</p>}
        {buyer.reviews.map((r) => (
          <div key={r.farmer} className="mt-3 rounded-xl bg-leaf-50 p-3">
            <p className="font-semibold">{r.farmer} · {Array.from({ length: r.rating }).map(() => '★').join('')}</p>
            <p className="text-sm">{r.text}</p>
          </div>
        ))}
      </Card>
      <div className="flex gap-2">
        <Link to={`/app/sell?buyer=${buyer.id}`}><Button>Send Offer</Button></Link>
        <a href="tel:18001216263"><Button variant="outline">Contact Buyer</Button></a>
      </div>
    </div>
  )
}
