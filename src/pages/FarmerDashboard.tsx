import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAppModule } from '@/context/AppModuleContext'
import { useAuth } from '@/context/AuthContext'
import { useFarm } from '@/context/FarmContext'
import { useI18n } from '@/context/LanguageContext'
import { crops, markets } from '@/data/mock'
import { cropLabel, formatInr, formatInrExact, formatKg, formatPct } from '@/utils/format'
import { priceFor } from '@/services/api'
import { ArrowUpRight, Bell, Package, Truck, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export function FarmerDashboard() {
  const { user } = useAuth()
  const { listings, stock, payments, bookings, alerts } = useFarm()
  const { tr, lang } = useI18n()
  const { setModule } = useAppModule()
  const cropId = user?.primaryCrops[0] ?? stock[0]?.cropId ?? 'tomato'
  const crop = crops.find((c) => c.id === cropId)
  const quote = priceFor(cropId, 'nashik-apmc') ?? priceFor(cropId, markets[0]?.id)
  const paid = payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0)
  const first = user?.name.split(' ')[0] ?? 'Ramesh'
  const hist = quote?.history.slice(-14).map((h) => ({ d: h.date.slice(5), p: h.modal })) ?? []

  return (
    <div className="space-y-4">
      <div className="grid gap-4 xl:grid-cols-[1.6fr_0.9fr]">
        <div className="overflow-hidden rounded-3xl bg-leaf-800 text-white">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 md:p-8">
              <h1 className="font-display text-3xl font-bold">{tr('welcomeBack', { name: first })} 👋</h1>
              <p className="mt-2 max-w-md text-leaf-100">{tr('dashboardSub')}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/app/markets" onClick={() => setModule('prices')}><Button className="bg-white text-leaf-800 hover:bg-leaf-50">{tr('checkMarketPrices')}</Button></Link>
                <Link to="/app/advisor"><Button variant="orange">{tr('advisor')}</Button></Link>
              </div>
            </div>
            <img
              src="/images/farmer-india.jpg"
              alt="Farmer with harvested produce"
              className="dash-farmer h-48 w-full md:h-full"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Package, t: tr('myProduce'), v: String(listings.filter((l) => l.status === 'Active').length), s: tr('activeListings'), to: '/app/stock' },
            { icon: Bell, t: tr('buyerOffers'), v: '5', s: tr('newOffers'), to: '/app/buyers' },
            { icon: Truck, t: tr('procurement'), v: String(bookings.length), s: tr('upcoming'), to: '/app/procurement' },
            { icon: Wallet, t: tr('payments'), v: formatInr(Math.max(paid, 48250)), s: tr('received'), to: '/app/payments' },
          ].map((x) => (
            <Link key={x.t} to={x.to}>
              <Card className="p-4 h-full hover:border-leaf-300">
                <x.icon className="h-5 w-5 text-leaf-600" />
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-leaf-800/60">{x.t}</p>
                <p className="font-display text-2xl font-bold">{x.v}</p>
                <p className="text-sm text-leaf-800/70">{x.s}</p>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase text-leaf-700">{tr('marketSummary')}</p>
          <div className="mt-2 flex items-start justify-between">
            <div>
              <p className="font-display text-xl font-bold">{cropLabel(crop, lang)} · Nashik APMC</p>
              <p className="text-sm text-leaf-800/70">{tr('lastUpdated')}: 08:30 AM</p>
            </div>
            <p className="inline-flex items-center font-semibold text-leaf-600"><ArrowUpRight className="h-4 w-4" /> {formatPct(quote?.changePct ?? 4)}</p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-leaf-50 p-3"><p className="text-xs">{tr('min')}</p><p className="font-display text-xl font-bold">₹{quote?.min ?? 24}</p></div>
            <div className="rounded-xl bg-leaf-100 p-3"><p className="text-xs">{tr('modal')}</p><p className="font-display text-xl font-bold">₹{quote?.modal ?? 28}</p></div>
            <div className="rounded-xl bg-leaf-50 p-3"><p className="text-xs">{tr('max')}</p><p className="font-display text-xl font-bold">₹{quote?.max ?? 32}</p></div>
          </div>
          <Link to="/app/markets/compare"><Button className="mt-4 w-full">{tr('compareMarkets')}</Button></Link>
        </Card>
        <Card className="bg-leaf-50">
          <p className="text-xs font-semibold uppercase text-leaf-700">{tr('smartRec')}</p>
          <p className="mt-2 font-display text-lg font-semibold">{tr('bestNetHint', { market: 'Lasalgaon', crop: cropLabel(crop, lang) })}</p>
          <p className="mt-2 text-sm text-leaf-800/70">{tr('estimated')} net · {tr('basedOnData')}</p>
          <Link to="/app/advisor"><Button className="mt-4">{tr('viewRec')}</Button></Link>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <p className="font-display font-semibold">{tr('currentStock')}</p>
          <ul className="mt-3 space-y-2">
            {stock.map((s) => (
              <li key={s.cropId} className="flex justify-between rounded-xl bg-leaf-50 px-3 py-2">
                <span>{cropLabel(crops.find((c) => c.id === s.cropId), lang)}</span>
                <strong>{formatKg(s.availableKg)}</strong>
              </li>
            ))}
          </ul>
          <Link to="/app/stock"><Button variant="outline" className="mt-4 w-full">{tr('viewAllStock')}</Button></Link>
        </Card>
        <Card>
          <p className="font-display font-semibold">{tr('buyerOffers')}</p>
          <p className="mt-3 font-semibold">ABC Foods Pvt. Ltd.</p>
          <p className="text-sm">₹30/kg · 5,000 kg required</p>
          <Badge className="mt-2">{tr('verified')}</Badge>
          <Link to="/app/buyers/abc-foods"><Button className="mt-4 w-full">{tr('viewOffer')}</Button></Link>
        </Card>
        <Card>
          <p className="font-display font-semibold">{tr('procurement')}</p>
          {bookings[0] && (
            <>
              <p className="mt-3 font-semibold">{bookings[0].marketName}</p>
              <p className="text-sm">{bookings[0].date} · {bookings[0].slot}</p>
              <p className="text-sm">Token {bookings[0].token} · {bookings[0].waitingMinutes} min wait</p>
              <Badge className="mt-2">{bookings[0].status}</Badge>
              <Link to="/app/procurement"><Button variant="outline" className="mt-4 w-full">{tr('viewBooking')}</Button></Link>
            </>
          )}
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="font-display font-semibold">{tr('paymentStatus')}</p>
          <p className="mt-2 font-display text-3xl font-bold">{formatInrExact(30000, 0)}</p>
          <p>ABC Foods · {tr('processing')}</p>
          <p className="text-sm text-leaf-800/70">{tr('expected')}: 4 Sep 2026</p>
          <Link to="/app/payments"><Button variant="outline" className="mt-4">{tr('viewPayments')}</Button></Link>
        </Card>
        <Card>
          <p className="font-display font-semibold">{tr('priceTrend')} — {cropLabel(crop, lang)}</p>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={hist}>
                <XAxis dataKey="d" tick={{ fontSize: 11 }} />
                <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="p" stroke="#166534" strokeWidth={2} dot={{ r: 3 }} name="₹/kg" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card>
        <p className="font-display font-semibold">{tr('alerts')}</p>
        <ul className="mt-3 space-y-2">
          {alerts.slice(0, 3).map((a) => (
            <li key={a.id} className="rounded-xl bg-leaf-50 px-3 py-2 text-sm">{a.body}</li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
