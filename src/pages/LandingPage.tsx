import { LanguageSelector } from '@/components/LanguageSelector'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/context/LanguageContext'
import {
  CalendarDays,
  Check,
  ChevronDown,
  Lock,
  Mic,
  Radio,
  Shield,
  ShoppingCart,
  Ticket,
  TrendingUp,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const cropTiles = [
  { name: 'Tomato', src: '/images/crop-tomato.jpg' },
  { name: 'Onion', src: '/images/crop-onion.jpg' },
  { name: 'Wheat', src: '/images/crop-wheat.jpg' },
  { name: 'Soybean', src: '/images/crop-soy.jpg' },
  { name: 'Cotton', src: '/images/crop-cotton.jpg' },
]

export function LandingPage() {
  const { tr } = useI18n()
  const features = [
    { t: tr('f1t'), d: tr('f1d') },
    { t: tr('f2t'), d: tr('f2d') },
    { t: tr('f3t'), d: tr('f3d') },
    { t: tr('f4t'), d: tr('f4d') },
    { t: tr('f5t'), d: tr('f5d') },
    { t: tr('f6t'), d: tr('f6d') },
    { t: tr('f7t'), d: tr('f7d') },
    { t: tr('f8t'), d: tr('f8d') },
  ]
  return (
    <div className="bg-[#f3faf4] text-ink-900">
      <header className="sticky top-0 z-40 border-b border-leaf-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
          <Logo tagline={tr('tagline')} />
          <nav className="hidden items-center gap-5 text-[15px] font-semibold text-leaf-800 lg:flex">
            <a className="border-b-2 border-leaf-600 pb-0.5">{tr('navHome')}</a>
            <Link to="/login">{tr('navPrices')}</Link>
            <Link to="/login">{tr('navSell')}</Link>
            <Link to="/login">{tr('navBuyers')}</Link>
            <Link to="/login">{tr('navProcure')}</Link>
            <span>{tr('navTransport')}</span>
            <span>{tr('navAbout')}</span>
          </nav>
          <div className="flex items-center gap-2">
            <LanguageSelector compact />
            <button type="button" className="hidden h-10 w-10 place-items-center rounded-full border border-leaf-200 md:grid" aria-label="Voice">
              <Mic className="h-4 w-4" />
            </button>
            <Link to="/login">
              <Button className="rounded-full px-5">{tr('loginRegister')}</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative min-h-[88vh] overflow-hidden bg-leaf-900">
        <img
          src="/images/farmer-smile.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-[center_70%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
        <img
          src="/images/farmer-india.jpg"
          alt="Indian farmer holding a harvest of green chillies in the field"
          className="hero-farmer pointer-events-none absolute bottom-0 left-0 hidden h-[92%] w-[48%] max-w-none md:block"
        />
        <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-[0.9fr_1.1fr] md:py-16">
          <div className="md:hidden">
            <div className="mx-auto h-64 w-56 overflow-hidden rounded-[2rem] border-4 border-white/30 shadow-2xl">
              <img
                src="/images/farmer-india.jpg"
                alt="Indian farmer with harvest"
                className="h-full w-full object-cover object-[48%_10%]"
              />
            </div>
          </div>
          <div className="hidden md:block" />
          <div className="text-white md:pl-6">
            <p className="font-display text-xl font-medium text-white/90 md:text-2xl">{tr('youCome')}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] md:text-6xl">
              {tr('thenMeet')}
              <span className="mt-1 block bg-gradient-to-r from-leaf-300 to-lime-300 bg-clip-text text-transparent">
                MANDIMATES
              </span>
            </h1>
            <p className="mt-4 max-w-lg text-lg text-white/90">{tr('turnValue')}</p>
            <p className="mt-2 text-lg font-extrabold text-lime-300">{tr('tagline')}</p>
            <div className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
              {[tr('bestPrice'), tr('marketIntel'), tr('verifiedBuyers'), tr('digitalTokens'), tr('liveQueue'), tr('safePay')].map((x) => (
                <div key={x} className="rounded-xl border border-white/15 bg-black/35 px-3 py-2.5 text-sm font-semibold backdrop-blur-sm">
                  {x}
                </div>
              ))}
            </div>
            <div className="mt-6 grid max-w-xl grid-cols-2 gap-3">
              <Link to="/login">
                <Button className="h-14 w-full text-base"><TrendingUp className="h-5 w-5" /> {tr('checkPrices')}</Button>
              </Link>
              <Link to="/login">
                <Button variant="orange" className="h-14 w-full text-base"><ShoppingCart className="h-5 w-5" /> {tr('sellProduce')}</Button>
              </Link>
              <Link to="/login">
                <Button variant="blue" className="h-14 w-full text-base"><CalendarDays className="h-5 w-5" /> {tr('viewSchedule')}</Button>
              </Link>
              <Link to="/login">
                <Button variant="purple" className="h-14 w-full text-base"><Ticket className="h-5 w-5" /> {tr('bookToken')}</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{tr('whyTrust')}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-5">
            {[
              { icon: Check, t: tr('transparentPrices'), d: tr('transparentPricesSub'), bg: 'bg-leaf-100 text-leaf-700' },
              { icon: Shield, t: tr('verifiedBuyers'), d: tr('verifiedBuyersSub'), bg: 'bg-blue-100 text-blue-700' },
              { icon: Ticket, t: tr('digitalTokens'), d: tr('digitalTokensSub'), bg: 'bg-orange-100 text-orange-700' },
              { icon: Radio, t: tr('liveQueue'), d: tr('liveQueueSub'), bg: 'bg-violet-100 text-violet-700' },
              { icon: Lock, t: tr('securePay'), d: tr('securePaySub'), bg: 'bg-leaf-800 text-white' },
            ].map((x) => (
              <div key={x.t} className="text-center">
                <span className={`mx-auto grid h-16 w-16 place-items-center rounded-full ${x.bg}`}>
                  <x.icon />
                </span>
                <p className="mt-3 font-display text-[17px] font-semibold">{x.t}</p>
                <p className="mt-1 text-sm text-leaf-800/75">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-leaf-100 p-5 shadow-sm">
              <p className="font-display text-lg font-semibold">{tr('supportedCrops')}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                {cropTiles.map((c) => (
                  <span key={c.name} className="flex flex-col items-center gap-1">
                    <img src={c.src} alt={c.name} className="h-[4.5rem] w-[4.5rem] rounded-full object-cover ring-2 ring-leaf-100" />
                    <span className="text-xs font-semibold">{c.name}</span>
                  </span>
                ))}
                <span className="text-sm font-semibold text-leaf-700">{tr('viewAll')} →</span>
              </div>
            </div>
            <div className="rounded-2xl border border-leaf-100 p-5 shadow-sm">
              <div className="flex justify-between">
                <p className="font-display text-lg font-semibold">{tr('nearbyCenters')}</p>
                <span className="text-sm font-semibold text-leaf-700">{tr('viewAll')}</span>
              </div>
              {[
                ['Lasalgaon APMC', '8.2 km', 'Open'],
                ['Nashik APMC', '12.5 km', 'Open'],
                ['Pimpalgaon APMC', '18.7 km', 'Busy'],
              ].map(([n, d, s]) => (
                <div key={n} className="mt-3 flex items-center justify-between rounded-xl bg-leaf-50 px-3 py-2.5">
                  <div>
                    <p className="font-semibold">{n}</p>
                    <p className="text-sm text-leaf-800/70">{d}</p>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${s === 'Busy' ? 'bg-orange-100 text-orange-800' : 'bg-leaf-200 text-leaf-800'}`}>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{tr('featuresTitle')}</h2>
          <p className="mt-2 max-w-2xl text-lg text-leaf-800/80">{tr('heroSupport')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.t} className="rounded-2xl border border-leaf-100 bg-white p-5 shadow-sm">
                <p className="font-display text-lg font-semibold">{f.t}</p>
                <p className="mt-2 text-[15px] text-leaf-800/75">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-leaf-800 py-6 text-center text-white">
        <p className="font-semibold">{tr('scrollExplore')}</p>
        <ChevronDown className="mx-auto mt-1" />
      </div>
    </div>
  )
}
