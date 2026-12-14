import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { EmptyState } from '@/components/ui/states'
import { useFarm } from '@/context/FarmContext'
import { crops } from '@/data/mock'
import { formatInrExact, formatKg } from '@/utils/format'
import { Link, useSearchParams } from 'react-router-dom'

const listingTone = { Active: 'green', Sold: 'blue', Expired: 'gray' } as const

export function StockPage() {
  const { stock, listings } = useFarm()
  const [params] = useSearchParams()
  const highlightId = params.get('listed')

  if (stock.length === 0 && listings.length === 0) {
    return <EmptyState title="You haven't added any produce yet." body="List a crop to start tracking stock." action={<Link to="/app/sell"><Button>Add Produce</Button></Link>} />
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold">My produce / stock</h1>
        <p className="mt-1 text-leaf-800/70">Produce you list for sale appears here as an active listing, and is added to your stock.</p>
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Listed for buyers</h2>
        {listings.length === 0 ? (
          <Card>
            <p className="text-sm text-leaf-800/70">No listings yet. Use Sell Produce to list a crop.</p>
            <Link to="/app/sell"><Button className="mt-3">List produce</Button></Link>
          </Card>
        ) : (
          listings.map((listing) => {
            const crop = crops.find((c) => c.id === listing.cropId)
            const highlighted = highlightId === listing.id
            return (
              <Card
                key={listing.id}
                id={`listing-${listing.id}`}
                className={highlighted ? 'border-leaf-500 ring-2 ring-leaf-200' : ''}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-display text-xl font-bold">
                      {crop?.image} {crop?.name ?? listing.cropId}
                    </p>
                    <p className="text-sm text-leaf-800/70">
                      {listing.location} · harvest {listing.harvestDate} · available from {listing.availableFrom}
                    </p>
                  </div>
                  <Badge tone={listingTone[listing.status]}>{listing.status}</Badge>
                </div>
                <div className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
                  <p>Quantity <strong>{formatKg(listing.quantityKg)}</strong></p>
                  <p>Quality <strong>{listing.quality}</strong></p>
                  <p>Expected price <strong>{formatInrExact(listing.expectedPrice, 0)}/kg</strong></p>
                  <p>Expected sell date <strong>{listing.expectedSellingDate}</strong></p>
                </div>
              </Card>
            )
          })
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Stock on hand</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {stock.map((s) => (
            <Card key={s.cropId}>
              <p className="font-display text-xl font-bold">{crops.find((c) => c.id === s.cropId)?.name}</p>
              <p className="text-sm text-leaf-800/70">{s.quality} · {s.storage}</p>
              <dl className="mt-3 space-y-1 text-sm">
                <div className="flex justify-between"><dt>Produced</dt><dd>{formatKg(s.producedKg)}</dd></div>
                <div className="flex justify-between"><dt>Sold</dt><dd>{formatKg(s.soldKg)}</dd></div>
                <div className="flex justify-between"><dt>Reserved</dt><dd>{formatKg(s.reservedKg)}</dd></div>
                <div className="flex justify-between font-bold"><dt>Available</dt><dd>{formatKg(s.availableKg)}</dd></div>
              </dl>
            </Card>
          ))}
        </div>
      </section>

      <Link to="/app/sell"><Button>List more produce</Button></Link>
    </div>
  )
}
