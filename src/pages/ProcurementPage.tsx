import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { useFarm } from '@/context/FarmContext'
import { markets } from '@/data/mock'
import type { ProcurementBooking } from '@/types'
import { useState } from 'react'

export function ProcurementPage() {
  const { bookings, addBooking, updateBooking } = useFarm()
  const [marketId, setMarketId] = useState('lasalgaon-apmc')
  const [date, setDate] = useState('2026-09-08')
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Procurement</h1>
      <Card>
        <p className="font-display font-semibold">Book a token</p>
        <div className="mt-3 flex flex-wrap items-end gap-2">
          <div className="min-w-[200px] flex-1">
            <Label htmlFor="token-market">Market</Label>
            <Select id="token-market" value={marketId} onChange={(e) => setMarketId(e.target.value)}>
              {markets.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
            </Select>
          </div>
          <div className="min-w-[180px]">
            <Label htmlFor="token-date">Date</Label>
            <Input
              id="token-date"
              type="date"
              min="2026-09-01"
              max="2026-12-31"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <Button
            className="mb-0"
            onClick={() => {
              if (!date) return
              const m = markets.find((x) => x.id === marketId)!
              const b: ProcurementBooking = {
                id: `bk-${Date.now()}`,
                marketId: m.id,
                marketName: m.name,
                date,
                slot: '10:00 AM – 11:00 AM',
                token: `C${Math.floor(Math.random() * 900 + 100)}`,
                status: 'Confirmed',
                waitingMinutes: 40,
              }
              addBooking(b)
            }}
          >
            Book Token
          </Button>
        </div>
      </Card>
      {bookings.map((b) => (
        <Card key={b.id}>
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <p className="font-display text-lg font-bold">{b.marketName}</p>
              <p>{b.date} · {b.slot}</p>
              <p>Token {b.token} · Est. waiting {b.waitingMinutes} min</p>
            </div>
            <Badge tone={b.status === 'Cancelled' ? 'red' : b.status === 'Pending' ? 'amber' : 'green'}>{b.status}</Badge>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" onClick={() => updateBooking(b.id, 'Pending')}>Reschedule</Button>
            <Button variant="danger" onClick={() => updateBooking(b.id, 'Cancelled')}>Cancel</Button>
          </div>
          <div className="mt-4 flex gap-1 text-xs">
            {['Registered', 'Slot booked', 'Arrived', 'Quality check', 'Weighing', 'Payment'].map((s, i) => (
              <span key={s} className={`flex-1 rounded-full px-2 py-1 text-center ${i < 4 ? 'bg-leaf-200' : 'bg-slate-100'}`}>{s}</span>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}
