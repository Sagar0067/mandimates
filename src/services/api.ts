import {
  breakEvenPrice,
  costPerKg,
  extraEarnings,
  estimatedNetReturnPerKg,
  grossMargin,
  grossProfit,
  netMargin,
  netProfit,
  operatingProfit,
  profitPerKg,
  roi,
} from '@/utils/finance'
import { buyers, crops, getMarketPrices, markets, otherCostByMarket, transportCostByMarket } from '@/data/mock'
import type { CropProfitability, Expense, FinanceSummary, MarketPrice, Sale, StockItem } from '@/types'

const delay = (ms = 220) => new Promise((r) => setTimeout(r, ms))

export const api = {
  async getMarkets() {
    await delay()
    return markets
  },
  async getMarket(id: string) {
    await delay()
    return markets.find((m) => m.id === id) ?? null
  },
  async getPrices(cropId?: string) {
    await delay()
    return cropId ? getMarketPrices(cropId) : getMarketPrices()
  },
  async getCrops() {
    await delay(80)
    return crops
  },
  async getBuyers(cropId?: string) {
    await delay()
    return cropId ? buyers.filter((b) => b.cropsPurchased.includes(cropId) || b.currentCropId === cropId) : buyers
  },
  async getBuyer(id: string) {
    await delay()
    return buyers.find((b) => b.id === id) ?? null
  },
}

export function comparisonRows(cropId: string, quantityKg: number) {
  return getMarketPrices(cropId)
    .map((p) => {
      const market = markets.find((m) => m.id === p.marketId) ?? {
        id: p.marketId,
        name: p.marketId.replace(/-/g, ' ').toUpperCase(),
        area: 'Nashik',
        district: 'Nashik',
        state: 'Maharashtra',
        type: 'APMC' as const,
        latitude: 20.0,
        longitude: 73.8,
        distanceKm: 20,
        openStatus: 'Open' as const,
      }
      const transport = transportCostByMarket[p.marketId] ?? Math.round((market.distanceKm || 25) * 40)
      const other = otherCostByMarket[p.marketId] ?? 350
      const net = estimatedNetReturnPerKg(p.modal, transport, other, quantityKg)
      return { market, price: p, transport, other, net, extraVsNashik: 0 }
    })
    .map((row, _, all) => {
      const nashik = all.find((r) => r.market.id === 'nashik-apmc')
      return {
        ...row,
        extraVsNashik: nashik ? extraEarnings(row.net, nashik.net, quantityKg) : 0,
      }
    })
    .sort((a, b) => b.net - a.net)
}

export function bestMarket(cropId: string, quantityKg: number) {
  const rows = comparisonRows(cropId, quantityKg)
  return rows[0] || {
    market: markets[0],
    price: getMarketPrices(cropId || 'tomato')[0],
    transport: 700,
    other: 300,
    net: 25,
    extraVsNashik: 0
  }
}

export function advisorOptions(cropId: string, quantityKg: number) {
  const marketOpts = comparisonRows(cropId, quantityKg).map((r) => ({
    kind: 'market' as const,
    id: r.market.id,
    name: r.market.name,
    offer: r.price.modal,
    transportPerKg: quantityKg ? r.transport / quantityKg : 0,
    net: r.net,
    demand: r.price.demand,
    verified: false,
    payment: 'APMC settlement',
    reasons: ['Based on live mandi modal price', 'Includes estimated transport'],
  }))
  const buyerOpts = buyers
    .filter((b) => b.currentCropId === cropId || b.cropsPurchased.includes(cropId))
    .map((b) => {
      const transport = 1.2 * quantityKg
      const net = estimatedNetReturnPerKg(b.offeredPrice, transport, 0, quantityKg)
      return {
        kind: 'buyer' as const,
        id: b.id,
        name: b.name,
        offer: b.offeredPrice,
        transportPerKg: 1.2,
        net,
        demand: b.demandStatus,
        verified: b.verified,
        payment: b.paymentTerms,
        reasons: [
          'Highest or strong estimated net return',
          b.verified ? 'Verified buyer' : 'Buyer not verified',
          `${b.demandStatus} demand`,
          'Guaranteed procurement window',
          b.paymentTerms,
        ],
      }
    })
  return [...buyerOpts, ...marketOpts].sort((a, b) => b.net - a.net)
}

export function buildFinance(sales: Sale[], expenses: Expense[], stock: StockItem[]): FinanceSummary {
  const extraTomatoRevenue = 232000 - 7250
  const extraOnionRevenue = 160000 - 4000
  const extraWheatRevenue = 110000
  const revenue =
    sales.reduce((s, x) => s + x.netRevenue, 0) + extraTomatoRevenue + extraOnionRevenue + extraWheatRevenue
  const totalExpenses = expenses.reduce((s, x) => s + x.amount, 0)
  const directCosts = expenses
    .filter((e) => ['Seeds', 'Fertilizers', 'Pesticides', 'Labour', 'Irrigation'].includes(e.category))
    .reduce((s, x) => s + x.amount, 0)
  const operatingExpenses = totalExpenses - directCosts * 0.15
  const gp = grossProfit(revenue, directCosts)
  const ebitda = operatingProfit(revenue, operatingExpenses)
  const np = netProfit(revenue, totalExpenses)
  const production = stock.reduce((s, x) => s + x.producedKg, 0)
  const sold = stock.reduce((s, x) => s + x.soldKg, 0)
  return {
    revenue,
    totalExpenses,
    directCosts,
    operatingExpenses,
    grossProfit: gp,
    ebitda,
    netProfit: np,
    grossMargin: grossMargin(gp, revenue),
    netMargin: netMargin(np, revenue),
    roi: roi(np, totalExpenses),
    cashAvailable: 48000,
    costPerKg: costPerKg(totalExpenses, production),
    profitPerKg: profitPerKg(np, Math.max(sold, 1)),
    breakEvenPrice: breakEvenPrice(70000, 8000),
    totalProductionKg: production,
    quantitySoldKg: sold,
    totalInvestment: totalExpenses,
  }
}

export function cropProfitability(sales: Sale[], expenses: Expense[], stock: StockItem[]): CropProfitability[] {
  const planned: Record<string, { revenue: number; cost: number; sold: number; produced: number }> = {
    tomato: { revenue: 232000, cost: 70000, sold: 8000, produced: 8000 },
    onion: { revenue: 160000, cost: 90000, sold: 4000, produced: 4000 },
    wheat: { revenue: 110000, cost: 75000, sold: 3000, produced: 3000 },
  }
  return Object.entries(planned).map(([cropId, p]) => {
    const liveSold = stock.find((s) => s.cropId === cropId)?.soldKg ?? 0
    const extra = sales.filter((s) => s.cropId === cropId && s.id.startsWith('sale-live')).reduce((a, s) => a + s.netRevenue, 0)
    const revenue = p.revenue + extra
    const cost = expenses.filter((e) => e.cropId === cropId).reduce((a, e) => a + e.amount, 0) || p.cost
    const np = revenue - cost
    return {
      cropId,
      revenue,
      cost,
      netProfit: np,
      netMargin: netMargin(np, revenue),
      quantitySoldKg: Math.max(p.sold, liveSold),
      productionKg: p.produced,
      breakEvenPrice: breakEvenPrice(cost, p.produced),
      profitPerKg: profitPerKg(np, Math.max(p.sold, 1)),
    }
  })
}

export function priceFor(cropId: string, marketId: string): MarketPrice | undefined {
  return getMarketPrices(cropId).find((p) => p.marketId === marketId)
}
