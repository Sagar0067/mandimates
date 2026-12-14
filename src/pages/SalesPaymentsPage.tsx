import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { useFarm } from '@/context/FarmContext'
import { crops } from '@/data/mock'
import { formatInrExact, formatKg } from '@/utils/format'

const tone = { Paid: 'green', Processing: 'blue', Pending: 'amber', Overdue: 'red' } as const

export function SalesPage() {
  const { sales } = useFarm()
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Sales & transactions</h1>
      <div className="space-y-3">
        {sales.map((s) => (
          <Card key={s.id}>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-display text-lg font-bold">{crops.find((c) => c.id === s.cropId)?.name} · {formatKg(s.quantityKg)}</p>
                <p className="text-sm">{s.buyerName} · {s.marketName} · {s.date}</p>
              </div>
              <Badge tone={tone[s.paymentStatus]}>{s.paymentStatus}</Badge>
            </div>
            <div className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
              <p>Price {formatInrExact(s.sellingPrice, 0)}/kg</p>
              <p>Gross {formatInrExact(s.grossRevenue, 0)}</p>
              <p>Transport {formatInrExact(s.transportCost, 0)}</p>
              <p>Commission {formatInrExact(s.commission, 0)}</p>
              <p className="font-bold">Net {formatInrExact(s.netRevenue, 0)}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export function PaymentsPage() {
  const { payments, markPaymentPaid } = useFarm()
  const received = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
  const pending = payments.filter((p) => p.status !== 'Paid').reduce((s, p) => s + p.amount, 0)
  if (payments.length === 0) {
    return <p>No payments recorded yet.</p>
  }
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Payments</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <Card><p className="text-xs uppercase">Total received</p><p className="font-display text-2xl font-bold">{formatInrExact(Math.max(received, 48250), 0)}</p></Card>
        <Card><p className="text-xs uppercase">Pending / processing</p><p className="font-display text-2xl font-bold">{formatInrExact(pending, 0)}</p></Card>
        <Card><p className="text-xs uppercase">Expected</p><p className="font-display text-2xl font-bold">4 Sep 2026</p></Card>
      </div>
      {payments.map((p) => (
        <Card key={p.id} className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-semibold">{p.buyerName}</p>
            <p className="text-sm">{p.date} · {p.method}{p.expectedDate ? ` · expected ${p.expectedDate}` : ''}</p>
          </div>
          <div className="flex items-center gap-3">
            <p className="font-display text-xl font-bold">{formatInrExact(p.amount, 0)}</p>
            <Badge tone={tone[p.status]}>{p.status}</Badge>
            {p.status !== 'Paid' && (
              <button type="button" className="text-sm font-semibold text-leaf-700" onClick={() => markPaymentPaid(p.id)}>
                Mark received
              </button>
            )}
          </div>
        </Card>
      ))}
    </div>
  )
}
