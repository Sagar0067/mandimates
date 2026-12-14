export const UserRole = {
  Farmer: 'FARMER',
} as const
export type UserRole = (typeof UserRole)[keyof typeof UserRole]

export type LanguageCode =
  | 'en'
  | 'mr'
  | 'hi'
  | 'gu'
  | 'kn'
  | 'ta'
  | 'te'
  | 'bn'
  | 'ml'
  | 'pa'
  | 'or'
  | 'as'
  | 'ur'

export type CropCategory = 'vegetables' | 'fruits' | 'pulses' | 'grains' | 'seeds' | 'other'

export type DemandLevel = 'Low' | 'Medium' | 'High'
export type TrendDirection = 'up' | 'down' | 'stable'
export type PaymentStatus = 'Paid' | 'Processing' | 'Pending' | 'Overdue'
export type ProcurementStatus = 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled'
export type QualityGrade = 'Grade A' | 'Grade B' | 'Grade C'

export interface Farmer {
  id: string
  name: string
  mobile: string
  email: string
  village?: string
  district: string
  state: string
  pincode?: string
  locationLabel: string
  latitude: number
  longitude: number
  primaryCrops: string[]
  farmSizeAcres: number
  preferredLanguage: LanguageCode
  photoUrl: string
}

export interface Crop {
  id: string
  name: string
  nameLocal: Partial<Record<LanguageCode, string>>
  category: CropCategory
  unit: 'kg' | 'quintal'
  image: string
}

export interface Market {
  id: string
  name: string
  area: string
  district: string
  state: string
  type: 'APMC' | 'Mandi' | 'Procurement Center'
  latitude: number
  longitude: number
  distanceKm: number
  openStatus: 'Open' | 'Busy' | 'Closed'
}

export interface MarketPrice {
  id: string
  cropId: string
  marketId: string
  min: number
  modal: number
  max: number
  unit: string
  trend: TrendDirection
  changePct: number
  demand: DemandLevel
  lastUpdated: string
  history: { date: string; modal: number }[]
}

export interface Buyer {
  id: string
  name: string
  verified: boolean
  location: string
  district: string
  distanceKm: number
  cropsPurchased: string[]
  typicalQuantityKg: number
  currentCropId: string
  quantityRequiredKg: number
  offeredPrice: number
  paymentTerms: string
  paymentDays: number
  procurementDate: string
  demandStatus: DemandLevel
  reviews: { farmer: string; rating: number; text: string }[]
  about: string
}

export interface StockItem {
  cropId: string
  producedKg: number
  soldKg: number
  reservedKg: number
  availableKg: number
  quality: QualityGrade
  storage: string
  expectedHarvestKg: number
}

export interface ProduceListing {
  id: string
  cropId: string
  quantityKg: number
  quality: QualityGrade
  harvestDate: string
  expectedSellingDate: string
  location: string
  expectedPrice: number
  availableFrom: string
  status: 'Active' | 'Sold' | 'Expired'
  photo?: string
}

export interface Sale {
  id: string
  cropId: string
  quantityKg: number
  buyerId?: string
  buyerName: string
  marketId?: string
  marketName: string
  sellingPrice: number
  date: string
  transportCost: number
  commission: number
  grossRevenue: number
  netRevenue: number
  paymentStatus: PaymentStatus
}

export interface Expense {
  id: string
  cropId: string
  category: ExpenseCategory
  amount: number
  date: string
  note: string
}

export type ExpenseCategory =
  | 'Seeds'
  | 'Fertilizers'
  | 'Pesticides'
  | 'Labour'
  | 'Irrigation'
  | 'Machinery'
  | 'Fuel'
  | 'Transportation'
  | 'Storage'
  | 'Packaging'
  | 'Market / Commission Charges'
  | 'Other Expenses'

export interface Payment {
  id: string
  saleId: string
  buyerName: string
  amount: number
  status: PaymentStatus
  method: string
  date: string
  expectedDate?: string
}

export interface ProcurementBooking {
  id: string
  marketId: string
  marketName: string
  date: string
  slot: string
  token: string
  status: ProcurementStatus
  waitingMinutes: number
}

export interface AlertItem {
  id: string
  type: 'price_up' | 'price_down' | 'buyer' | 'procurement' | 'payment' | 'stock' | 'opportunity'
  title: string
  body: string
  time: string
  unread: boolean
}

export interface FinanceSummary {
  revenue: number
  totalExpenses: number
  directCosts: number
  operatingExpenses: number
  grossProfit: number
  ebitda: number
  netProfit: number
  grossMargin: number
  netMargin: number
  roi: number
  cashAvailable: number
  costPerKg: number
  profitPerKg: number
  breakEvenPrice: number
  totalProductionKg: number
  quantitySoldKg: number
  totalInvestment: number
}

export interface CropProfitability {
  cropId: string
  revenue: number
  cost: number
  netProfit: number
  netMargin: number
  quantitySoldKg: number
  productionKg: number
  breakEvenPrice: number
  profitPerKg: number
}
