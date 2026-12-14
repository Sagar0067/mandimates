import type {
  AlertItem,
  Buyer,
  Crop,
  Expense,
  Farmer,
  Market,
  MarketPrice,
  Payment,
  ProcurementBooking,
  ProduceListing,
  Sale,
  StockItem,
} from '@/types'
import { AGMARKNET_COMMODITIES } from './agmarknetData'
import { INDIA_PLACES } from './indiaLocations'

function daysAgo(n: number) {
  const d = new Date('2026-08-31T08:30:00+05:30')
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

function history(base: number, days: number, seed: number) {
  return Array.from({ length: days }, (_, i) => {
    const age = days - 1 - i
    const wave = Math.sin((i + seed) / 4) * (base > 50 ? 4.5 : 1.6)
    const drift = (i / days) * (base > 50 ? 6.2 : 3.2)
    return {
      date: daysAgo(age).slice(0, 10),
      modal: Math.max(1, Math.round((base - 4 + drift + wave) * 10) / 10),
    }
  })
}

export const farmer: Farmer = {
  id: 'farmer-1',
  name: 'Ramesh Patil',
  mobile: '9876543210',
  email: 'ramesh.patil@example.com',
  village: 'Dindori',
  district: 'Nashik',
  state: 'Maharashtra',
  pincode: '422202',
  locationLabel: 'Nashik, Maharashtra',
  latitude: 20.0059,
  longitude: 73.791,
  primaryCrops: ['tomato', 'onion', 'wheat', 'soybean', 'apple'],
  farmSizeAcres: 4.5,
  preferredLanguage: 'en',
  photoUrl:
    'https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=200&q=80',
}

// Full list of agricultural crops categorized into Vegetables, Fruits, Pulses, Grains, Seeds & Commercial
export const crops: Crop[] = AGMARKNET_COMMODITIES.map((c) => ({
  id: c.id,
  name: c.name,
  nameLocal: c.nameLocal,
  category: c.category,
  unit: 'kg',
  image: c.image,
}))

const coreMarkets: Market[] = [
  { id: 'nashik-apmc', name: 'Nashik APMC', area: 'Nashik', district: 'Nashik', state: 'Maharashtra', type: 'APMC', latitude: 19.9975, longitude: 73.7898, distanceKm: 12, openStatus: 'Open' },
  { id: 'lasalgaon-apmc', name: 'Lasalgaon APMC', area: 'Lasalgaon', district: 'Nashik', state: 'Maharashtra', type: 'APMC', latitude: 20.147, longitude: 74.239, distanceKm: 18, openStatus: 'Open' },
  { id: 'pune-moshi-apmc', name: 'Pune (Moshi) APMC', area: 'Moshi, Pune', district: 'Pune', state: 'Maharashtra', type: 'APMC', latitude: 18.6675, longitude: 73.8475, distanceKm: 180, openStatus: 'Open' },
  { id: 'pimpalgaon-apmc', name: 'Pimpalgaon APMC', area: 'Pimpalgaon', district: 'Nashik', state: 'Maharashtra', type: 'APMC', latitude: 20.164, longitude: 73.992, distanceKm: 25, openStatus: 'Busy' },
  { id: 'ratnagiri-apmc', name: 'Ratnagiri (Nachane) APMC', area: 'Nachane', district: 'Ratnagiri', state: 'Maharashtra', type: 'APMC', latitude: 16.9902, longitude: 73.312, distanceKm: 420, openStatus: 'Open' },
  { id: 'palghar-vasai-apmc', name: 'APMC VASAI', area: 'Vasai', district: 'Palghar', state: 'Maharashtra', type: 'APMC', latitude: 19.3919, longitude: 72.8397, distanceKm: 160, openStatus: 'Open' },
  { id: 'yeola-mandi', name: 'Yeola Mandi', area: 'Yeola', district: 'Nashik', state: 'Maharashtra', type: 'Mandi', latitude: 20.042, longitude: 74.489, distanceKm: 38, openStatus: 'Open' },
  { id: 'sinnar-market', name: 'Sinnar Market', area: 'Sinnar', district: 'Nashik', state: 'Maharashtra', type: 'Mandi', latitude: 19.85, longitude: 74.0, distanceKm: 32, openStatus: 'Open' },
  { id: 'salem-uzhavar-sandhai', name: 'Salem Hasthampatti (Uzhavar Sandhai)', area: 'Salem', district: 'Salem', state: 'Tamil Nadu', type: 'Mandi', latitude: 11.6643, longitude: 78.146, distanceKm: 1100, openStatus: 'Open' },
  { id: 'coimbatore-vadavalli', name: 'Coimbatore Vadavalli', area: 'Vadavalli', district: 'Coimbatore', state: 'Tamil Nadu', type: 'Mandi', latitude: 11.0168, longitude: 76.9558, distanceKm: 1250, openStatus: 'Open' },
  { id: 'madurai-uzhavar-sandhai', name: 'Madurai Palanganatham', area: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', type: 'Mandi', latitude: 9.9252, longitude: 78.1198, distanceKm: 1350, openStatus: 'Open' },
  { id: 'amreli-apmc', name: 'Amreli APMC', area: 'Amreli', district: 'Amreli', state: 'Gujarat', type: 'APMC', latitude: 21.6032, longitude: 71.2221, distanceKm: 650, openStatus: 'Open' },
  { id: 'bassi-jaipur-apmc', name: 'Bassi APMC, Jaipur', area: 'Bassi', district: 'Jaipur', state: 'Rajasthan', type: 'APMC', latitude: 26.833, longitude: 76.042, distanceKm: 950, openStatus: 'Open' },
]

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const extraMarkets: Market[] = INDIA_PLACES.filter(
  (p) => !coreMarkets.some((m) => m.district === p.district && m.state === p.state),
).map((p) => ({
  id: `${slug(p.district)}-${slug(p.state)}-apmc`,
  name: `${p.district} APMC`,
  area: p.district,
  district: p.district,
  state: p.state,
  type: 'APMC' as const,
  latitude: p.lat,
  longitude: p.lng,
  distanceKm: Math.max(8, Math.round(Math.abs(p.lat - 19.9975) * 110 + Math.abs(p.lng - 73.7898) * 90)),
  openStatus: 'Open' as const,
}))

export const markets: Market[] = [...coreMarkets, ...extraMarkets]

export type LocationChoice = { key: string; district: string; state: string; label: string }

export const locationChoices: LocationChoice[] = Array.from(
  new Map(
    [
      ...INDIA_PLACES.map((p) => ({
        key: `${p.district}|${p.state}`,
        district: p.district,
        state: p.state,
        label: `${p.district}, ${p.state}`,
      })),
      ...markets.map((m) => ({
        key: `${m.district}|${m.state}`,
        district: m.district,
        state: m.state,
        label: `${m.district}, ${m.state}`,
      })),
    ].map((l) => [l.key, l]),
  ).values(),
).sort((a, b) => a.state.localeCompare(b.state) || a.district.localeCompare(b.district))

export function marketsForLocation(district: string, state: string) {
  const exact = markets.filter((m) => m.district === district && m.state === state)
  if (exact.length) return exact
  const sameState = markets.filter((m) => m.state === state)
  return sameState.length ? sameState : markets.slice(0, 3)
}

export function recordInLocation(
  r: { state: string; district: string; market: string },
  district: string,
  state: string,
) {
  const local = marketsForLocation(district, state)
  const areas = local.map((m) => m.area.toLowerCase())
  const names = local.map((m) => m.name.toLowerCase())
  const d = r.district.toLowerCase()
  const s = r.state.toLowerCase()
  const mk = r.market.toLowerCase()
  if (s !== state.toLowerCase()) return false
  if (d === district.toLowerCase() || d.includes(district.toLowerCase()) || district.toLowerCase().includes(d.split('-')[0])) {
    return true
  }
  return areas.some((a) => d.includes(a) || mk.includes(a.split(',')[0].trim())) || names.some((n) => mk.includes(n.replace(' apmc', '')))
}

// Generate realistic market prices for all commodities from the dataset
const priceCache = new Map<string, MarketPrice[]>()

function buildPricesForCrop(cropId: string): MarketPrice[] {
  const comm = AGMARKNET_COMMODITIES.find((c) => c.id === cropId)
  if (!comm) return []
  const idx = Math.max(0, AGMARKNET_COMMODITIES.findIndex((c) => c.id === cropId))
  const baseModal = comm.avgModalPerKg
  const minP = comm.minPerKg
  const maxP = comm.maxPerKg
  const cropWave = 1 + ((idx % 9) - 4) * 0.035
  return markets.map((market, mIdx) => {
    const tilt = (0.9 + ((mIdx * 17 + idx * 13) % 23) / 100) * cropWave
    const modal = Math.max(1, Math.round(baseModal * tilt * 10) / 10)
    const change = Math.round((tilt - 1) * 1000) / 10
    return {
      id: `p-${comm.id}-${market.id}`,
      cropId: comm.id,
      marketId: market.id,
      min: Math.max(1, Math.round(minP * Math.min(tilt, 1) * 10) / 10),
      modal,
      max: Math.round(maxP * Math.max(tilt, 0.9) * 10) / 10,
      unit: 'kg',
      trend: change > 1 ? 'up' as const : change < -1 ? 'down' as const : 'stable' as const,
      changePct: change,
      demand: tilt >= 1.02 ? 'High' as const : tilt >= 0.96 ? 'Medium' as const : 'Low' as const,
      lastUpdated: '2026-08-31T08:30:00+05:30',
      history: history(baseModal * tilt, 90, idx * 31 + mIdx + 7),
    }
  })
}

export function getMarketPrices(cropId?: string): MarketPrice[] {
  if (!cropId) return AGMARKNET_COMMODITIES.flatMap((c) => getMarketPrices(c.id))
  const cached = priceCache.get(cropId)
  if (cached) return cached
  const list = buildPricesForCrop(cropId)
  priceCache.set(cropId, list)
  return list
}

export const transportCostByMarket: Record<string, number> = {
  'nashik-apmc': 700,
  'lasalgaon-apmc': 1200,
  'pimpalgaon-apmc': 1500,
  'yeola-mandi': 2100,
  'sinnar-market': 1800,
  'pune-moshi-apmc': 3500,
  'ratnagiri-apmc': 5500,
  'palghar-vasai-apmc': 3200,
  'salem-uzhavar-sandhai': 8000,
  'coimbatore-vadavalli': 8500,
  'madurai-uzhavar-sandhai': 9000,
  'amreli-apmc': 6000,
  'bassi-jaipur-apmc': 7500,
}

export const otherCostByMarket: Record<string, number> = {
  'nashik-apmc': 300,
  'lasalgaon-apmc': 350,
  'pimpalgaon-apmc': 400,
  'yeola-mandi': 450,
  'sinnar-market': 400,
  'pune-moshi-apmc': 600,
  'ratnagiri-apmc': 800,
  'palghar-vasai-apmc': 600,
  'salem-uzhavar-sandhai': 900,
  'coimbatore-vadavalli': 900,
  'madurai-uzhavar-sandhai': 1000,
  'amreli-apmc': 700,
  'bassi-jaipur-apmc': 800,
}

export const buyers: Buyer[] = [
  {
    id: 'abc-foods',
    name: 'ABC Foods Pvt. Ltd.',
    verified: true,
    location: 'Sinnar MIDC, Nashik',
    district: 'Nashik',
    distanceKm: 32,
    cropsPurchased: ['tomato', 'onion', 'apple', 'garlic', 'ginger', 'green_chilli', 'potato'],
    typicalQuantityKg: 8000,
    currentCropId: 'tomato',
    quantityRequiredKg: 5000,
    offeredPrice: 30,
    paymentTerms: 'Within 3 days',
    paymentDays: 3,
    procurementDate: '2026-09-02',
    demandStatus: 'High',
    reviews: [
      { farmer: 'Suresh Kale', rating: 5, text: 'Paid on time. Fair weighing.' },
      { farmer: 'Meena Jadhav', rating: 4, text: 'Good rates for Grade A tomato and garlic.' },
    ],
    about: 'Food processor buying Grade A produce for puree, pulp, and direct retail. Guaranteed pickup from farm or APMC.',
  },
  {
    id: 'green-valley',
    name: 'Green Valley Retail',
    verified: true,
    location: 'Nashik City',
    district: 'Nashik',
    distanceKm: 14,
    cropsPurchased: ['tomato', 'grape', 'onion', 'banana', 'pomegranate', 'orange', 'apple'],
    typicalQuantityKg: 2000,
    currentCropId: 'tomato',
    quantityRequiredKg: 1200,
    offeredPrice: 29,
    paymentTerms: 'Same day UPI',
    paymentDays: 0,
    procurementDate: '2026-09-01',
    demandStatus: 'Medium',
    reviews: [{ farmer: 'Anita Shinde', rating: 5, text: 'Quick payment on UPI.' }],
    about: 'Retail chain sourcing fresh fruits and vegetables for Nashik & Mumbai supermarket stores.',
  },
  {
    id: 'nashik-fresh',
    name: 'Nashik Fresh Exports',
    verified: true,
    location: 'Pimpalgaon',
    district: 'Nashik',
    distanceKm: 22,
    cropsPurchased: ['grape', 'onion', 'pomegranate', 'soybean', 'cotton'],
    typicalQuantityKg: 10000,
    currentCropId: 'onion',
    quantityRequiredKg: 4000,
    offeredPrice: 22,
    paymentTerms: 'Within 7 days',
    paymentDays: 7,
    procurementDate: '2026-09-04',
    demandStatus: 'High',
    reviews: [{ farmer: 'Ravi Pawar', rating: 4, text: 'Strict on quality, pays top market price.' }],
    about: 'Exporter of premium onion, grapes, and pulses from Nashik agro-belt.',
  },
  {
    id: 'sahyadri-farms',
    name: 'Sahyadri Farmer Link',
    verified: true,
    location: 'Mohadi, Nashik',
    district: 'Nashik',
    distanceKm: 19,
    cropsPurchased: ['tomato', 'grape', 'wheat', 'soybean', 'turmeric', 'mustard'],
    typicalQuantityKg: 6000,
    currentCropId: 'tomato',
    quantityRequiredKg: 2500,
    offeredPrice: 28.5,
    paymentTerms: 'Within 5 days',
    paymentDays: 5,
    procurementDate: '2026-09-03',
    demandStatus: 'Medium',
    reviews: [],
    about: 'FPO-linked buyer offering transparent lot-wise rates and zero deduction weighing.',
  },
]

export const initialStock: StockItem[] = [
  { cropId: 'tomato', producedKg: 1500, soldKg: 250, reservedKg: 0, availableKg: 1250, quality: 'Grade A', storage: 'Shade net, farm store', expectedHarvestKg: 0 },
  { cropId: 'onion', producedKg: 1000, soldKg: 200, reservedKg: 0, availableKg: 800, quality: 'Grade A', storage: 'Ventilated shed', expectedHarvestKg: 0 },
  { cropId: 'wheat', producedKg: 500, soldKg: 0, reservedKg: 0, availableKg: 500, quality: 'Grade B', storage: 'Gunny bags', expectedHarvestKg: 0 },
  { cropId: 'apple', producedKg: 800, soldKg: 150, reservedKg: 0, availableKg: 650, quality: 'Grade A', storage: 'Cold crates', expectedHarvestKg: 0 },
  { cropId: 'garlic', producedKg: 300, soldKg: 50, reservedKg: 0, availableKg: 250, quality: 'Grade A', storage: 'Dry rack', expectedHarvestKg: 0 },
]

export const initialListings: ProduceListing[] = [
  { id: 'list-1', cropId: 'tomato', quantityKg: 1000, quality: 'Grade A', harvestDate: '2026-08-28', expectedSellingDate: '2026-09-02', location: 'Nashik', expectedPrice: 30, availableFrom: '2026-08-31', status: 'Active' },
  { id: 'list-2', cropId: 'onion', quantityKg: 500, quality: 'Grade A', harvestDate: '2026-08-20', expectedSellingDate: '2026-09-05', location: 'Nashik', expectedPrice: 21, availableFrom: '2026-08-31', status: 'Active' },
  { id: 'list-3', cropId: 'wheat', quantityKg: 400, quality: 'Grade B', harvestDate: '2026-04-15', expectedSellingDate: '2026-09-10', location: 'Nashik', expectedPrice: 25, availableFrom: '2026-08-31', status: 'Active' },
]

export const initialSales: Sale[] = [
  {
    id: 'sale-1',
    cropId: 'tomato',
    quantityKg: 250,
    buyerId: 'green-valley',
    buyerName: 'Green Valley Retail',
    marketName: 'Farm pickup',
    sellingPrice: 29,
    date: '2026-08-20',
    transportCost: 400,
    commission: 0,
    grossRevenue: 7250,
    netRevenue: 6850,
    paymentStatus: 'Paid',
  },
  {
    id: 'sale-2',
    cropId: 'onion',
    quantityKg: 200,
    buyerName: 'Lasalgaon APMC',
    marketId: 'lasalgaon-apmc',
    marketName: 'Lasalgaon APMC',
    sellingPrice: 20,
    date: '2026-08-18',
    transportCost: 600,
    commission: 150,
    grossRevenue: 4000,
    netRevenue: 3250,
    paymentStatus: 'Paid',
  },
]

export const initialExpenses: Expense[] = [
  { id: 'e1', cropId: 'tomato', category: 'Seeds', amount: 5000, date: '2026-06-01', note: 'Hybrid tomato seed' },
  { id: 'e2', cropId: 'tomato', category: 'Fertilizers', amount: 12000, date: '2026-06-10', note: 'NPK + compost' },
  { id: 'e3', cropId: 'tomato', category: 'Pesticides', amount: 7000, date: '2026-07-02', note: 'Spray rounds' },
  { id: 'e4', cropId: 'tomato', category: 'Labour', amount: 25000, date: '2026-08-01', note: 'Harvest and staking' },
  { id: 'e5', cropId: 'tomato', category: 'Irrigation', amount: 8000, date: '2026-07-15', note: 'Drip + electricity' },
  { id: 'e6', cropId: 'tomato', category: 'Transportation', amount: 10000, date: '2026-08-20', note: 'To market / buyer' },
  { id: 'e7', cropId: 'tomato', category: 'Other Expenses', amount: 3000, date: '2026-07-20', note: 'Crates and twine' },
  { id: 'e8', cropId: 'onion', category: 'Seeds', amount: 8000, date: '2026-04-01', note: 'Onion sets' },
  { id: 'e9', cropId: 'onion', category: 'Fertilizers', amount: 18000, date: '2026-04-20', note: '' },
  { id: 'e10', cropId: 'onion', category: 'Labour', amount: 32000, date: '2026-07-01', note: '' },
  { id: 'e11', cropId: 'onion', category: 'Irrigation', amount: 14000, date: '2026-06-01', note: '' },
  { id: 'e12', cropId: 'onion', category: 'Transportation', amount: 10000, date: '2026-08-18', note: '' },
  { id: 'e13', cropId: 'onion', category: 'Storage', amount: 8000, date: '2026-08-01', note: '' },
  { id: 'e14', cropId: 'wheat', category: 'Seeds', amount: 9000, date: '2025-11-10', note: '' },
  { id: 'e15', cropId: 'wheat', category: 'Fertilizers', amount: 22000, date: '2025-12-01', note: '' },
  { id: 'e16', cropId: 'wheat', category: 'Labour', amount: 18000, date: '2026-03-20', note: '' },
  { id: 'e17', cropId: 'wheat', category: 'Machinery', amount: 16000, date: '2026-03-22', note: 'Harvester hire' },
  { id: 'e18', cropId: 'wheat', category: 'Fuel', amount: 10000, date: '2026-03-22', note: '' },
]

export const initialPayments: Payment[] = [
  { id: 'pay-1', saleId: 'sale-1', buyerName: 'Green Valley Retail', amount: 6850, status: 'Paid', method: 'UPI', date: '2026-08-20' },
  { id: 'pay-2', saleId: 'sale-2', buyerName: 'Lasalgaon APMC', amount: 3250, status: 'Paid', method: 'Bank transfer', date: '2026-08-21' },
  { id: 'pay-3', saleId: 'sale-open', buyerName: 'ABC Foods Pvt. Ltd.', amount: 30000, status: 'Processing', method: 'NEFT', date: '2026-08-31', expectedDate: '2026-09-04' },
]

export const initialProcurement: ProcurementBooking[] = [
  { id: 'bk-1', marketId: 'lasalgaon-apmc', marketName: 'Lasalgaon APMC', date: '2026-09-02', slot: '11:00 AM – 12:00 PM', token: 'A127', status: 'Confirmed', waitingMinutes: 35 },
  { id: 'bk-2', marketId: 'nashik-apmc', marketName: 'Nashik APMC', date: '2026-09-06', slot: '09:00 AM – 10:00 AM', token: 'B044', status: 'Pending', waitingMinutes: 50 },
]

export const initialAlerts: AlertItem[] = [
  { id: 'a1', type: 'price_up', title: 'Tomato up in Lasalgaon', body: 'Tomato modal rate in Lasalgaon Mandi is ₹29/kg (₹2,900/Qtl) with high buyer demand.', time: '08:20 AM', unread: true },
  { id: 'a2', type: 'buyer', title: 'ABC Foods needs produce', body: 'ABC Foods Pvt. Ltd. is looking for 5,000 kg of Tomato at ₹30/kg.', time: '07:45 AM', unread: true },
  { id: 'a3', type: 'opportunity', title: 'Government MSP Updates', body: 'Check official Agmarknet MSP benchmarks: Cotton ₹7,710/Qtl, Moong ₹8,768/Qtl, Wheat ₹2,585/Qtl.', time: '08:30 AM', unread: true },
  { id: 'a4', type: 'procurement', title: 'Booking tomorrow', body: 'Your procurement booking is tomorrow at 11 AM at Lasalgaon APMC.', time: 'Yesterday', unread: false },
  { id: 'a5', type: 'payment', title: 'Payment processing', body: '₹30,000 from ABC Foods is processing. Expected 4 Sep 2026.', time: 'Yesterday', unread: false },
]

export const cropPhotos: Record<string, string> = {
  tomato: 'https://images.unsplash.com/photo-1546470427-e26264be0a10?auto=format&fit=crop&w=200&q=80',
  onion: 'https://images.unsplash.com/photo-1508747703725-71977763739a?auto=format&fit=crop&w=200&q=80',
  wheat: 'https://images.unsplash.com/photo-1536054250592-1d1d3b4b3a5f?auto=format&fit=crop&w=200&q=80',
  soybean: 'https://images.unsplash.com/photo-1599599810694-b5b37304c041?auto=format&fit=crop&w=200&q=80',
  cotton: 'https://images.unsplash.com/photo-1611735341450-3460c31b162b?auto=format&fit=crop&w=200&q=80',
  apple: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=200&q=80',
  banana: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=200&q=80',
  garlic: 'https://images.unsplash.com/photo-1588615419957-ed6994191d9b?auto=format&fit=crop&w=200&q=80',
}

export const DEMO_PASSWORD = 'farmer123'
export const DEMO_OTP = '123456'
