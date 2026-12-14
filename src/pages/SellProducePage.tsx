import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { useFarm } from '@/context/FarmContext'
import { crops } from '@/data/mock'
import type { ProduceListing, QualityGrade } from '@/types'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

export function SellProducePage() {
  const { addListing } = useFarm()
  const [params] = useSearchParams()
  const [cropId, setCropId] = useState('tomato')
  const [quantityKg, setQuantityKg] = useState(1000)
  const [quality, setQuality] = useState<QualityGrade>('Grade A')
  const [harvestDate, setHarvestDate] = useState('2026-08-28')
  const [expectedSellingDate, setExpectedSellingDate] = useState('2026-09-02')
  const [location, setLocation] = useState('Nashik')
  const [expectedPrice, setExpectedPrice] = useState(30)
  const [availableFrom, setAvailableFrom] = useState('2026-08-31')
  const [listedId, setListedId] = useState<string | null>(null)
  const buyer = params.get('buyer')

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="font-display text-3xl font-bold">List my produce</h1>
      {buyer && <p className="rounded-xl bg-leaf-50 px-3 py-2 text-sm">You are sending an offer related to a verified buyer.</p>}
      {listedId ? (
        <Card>
          <p className="font-display text-xl font-bold">Your produce is listed under My Produce.</p>
          <p className="mt-2 text-leaf-800/70">
            Open My Produce in the sidebar (or tap View my listing) to see crop, quantity, price and status.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/app/stock?listed=${listedId}`}><Button>View my listing</Button></Link>
            <Link to="/app/buyers"><Button variant="outline">Find Buyers</Button></Link>
          </div>
        </Card>
      ) : (
        <form
          className="space-y-3"
          onSubmit={(e) => {
            e.preventDefault()
            const listing: ProduceListing = {
              id: `list-${Date.now()}`,
              cropId,
              quantityKg,
              quality,
              harvestDate,
              expectedSellingDate,
              location,
              expectedPrice,
              availableFrom,
              status: 'Active',
            }
            addListing(listing)
            setListedId(listing.id)
          }}
        >
          <div><Label>Crop</Label>
            <Select value={cropId} onChange={(e) => setCropId(e.target.value)}>{crops.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</Select>
          </div>
          <div><Label>Quantity (kg)</Label><Input type="number" value={quantityKg} onChange={(e) => setQuantityKg(Number(e.target.value))} /></div>
          <div><Label>Quality grade</Label>
            <Select value={quality} onChange={(e) => setQuality(e.target.value as QualityGrade)}>
              <option>Grade A</option><option>Grade B</option><option>Grade C</option>
            </Select>
          </div>
          <div><Label>Harvest date</Label><Input type="date" value={harvestDate} onChange={(e) => setHarvestDate(e.target.value)} /></div>
          <div><Label>Expected selling date</Label><Input type="date" value={expectedSellingDate} onChange={(e) => setExpectedSellingDate(e.target.value)} /></div>
          <div><Label>Location</Label><Input value={location} onChange={(e) => setLocation(e.target.value)} /></div>
          <div><Label>Expected price (₹/kg)</Label><Input type="number" value={expectedPrice} onChange={(e) => setExpectedPrice(Number(e.target.value))} /></div>
          <div><Label>Available from</Label><Input type="date" value={availableFrom} onChange={(e) => setAvailableFrom(e.target.value)} /></div>
          <div><Label>Photos (optional)</Label><Input type="file" accept="image/*" /></div>
          <Button type="submit" className="w-full" size="lg">List my produce</Button>
        </form>
      )}
    </div>
  )
}
