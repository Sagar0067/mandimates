import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  initialAlerts,
  initialExpenses,
  initialListings,
  initialPayments,
  initialProcurement,
  initialSales,
  initialStock,
} from '@/data/mock'
import { buildFinance, cropProfitability } from '@/services/api'
import type { AlertItem, Expense, Payment, ProcurementBooking, ProduceListing, Sale, StockItem } from '@/types'

type FarmState = {
  stock: StockItem[]
  listings: ProduceListing[]
  sales: Sale[]
  expenses: Expense[]
  payments: Payment[]
  bookings: ProcurementBooking[]
  alerts: AlertItem[]
  toast: string | null
  setToast: (s: string | null) => void
  addListing: (listing: ProduceListing) => void
  completeSale: (sale: Sale) => void
  addExpense: (expense: Expense) => void
  markPaymentPaid: (id: string) => void
  addBooking: (b: ProcurementBooking) => void
  updateBooking: (id: string, status: ProcurementBooking['status']) => void
  markAlertsRead: () => void
}

const FarmContext = createContext<FarmState | null>(null)

export function FarmProvider({ children }: { children: ReactNode }) {
  const [stock, setStock] = useState<StockItem[]>(initialStock)
  const [listings, setListings] = useState<ProduceListing[]>(initialListings)
  const [sales, setSales] = useState<Sale[]>(initialSales)
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses)
  const [payments, setPayments] = useState<Payment[]>(initialPayments)
  const [bookings, setBookings] = useState<ProcurementBooking[]>(initialProcurement)
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts)
  const [toast, setToast] = useState<string | null>(null)

  const addListing: FarmState['addListing'] = (listing) => {
    setListings((xs) => [listing, ...xs])
    setStock((xs) => {
      const existing = xs.find((s) => s.cropId === listing.cropId)
      if (existing) {
        return xs.map((s) =>
          s.cropId === listing.cropId
            ? {
                ...s,
                producedKg: s.producedKg + listing.quantityKg,
                availableKg: s.availableKg + listing.quantityKg,
                quality: listing.quality,
                storage: listing.location,
              }
            : s,
        )
      }
      return [
        {
          cropId: listing.cropId,
          producedKg: listing.quantityKg,
          soldKg: 0,
          reservedKg: 0,
          availableKg: listing.quantityKg,
          quality: listing.quality,
          storage: listing.location,
          expectedHarvestKg: listing.quantityKg,
        },
        ...xs,
      ]
    })
    setToast('Your produce has been listed successfully. Open My Produce to see it.')
  }

  const completeSale: FarmState['completeSale'] = (sale) => {
    setSales((xs) => [sale, ...xs])
    setStock((xs) =>
      xs.map((s) =>
        s.cropId === sale.cropId
          ? {
              ...s,
              soldKg: s.soldKg + sale.quantityKg,
              availableKg: Math.max(0, s.availableKg - sale.quantityKg),
            }
          : s,
      ),
    )
    setListings((xs) =>
      xs.map((l) =>
        l.cropId === sale.cropId && l.status === 'Active'
          ? { ...l, quantityKg: Math.max(0, l.quantityKg - sale.quantityKg), status: l.quantityKg - sale.quantityKg <= 0 ? 'Sold' : l.status }
          : l,
      ),
    )
    setPayments((xs) => [
      {
        id: `pay-${sale.id}`,
        saleId: sale.id,
        buyerName: sale.buyerName,
        amount: sale.netRevenue,
        status: sale.paymentStatus,
        method: 'NEFT',
        date: sale.date,
        expectedDate: '2026-09-04',
      },
      ...xs,
    ])
    setToast('Sale recorded successfully. Stock and payment status updated.')
  }

  const addExpense: FarmState['addExpense'] = (expense) => setExpenses((xs) => [expense, ...xs])
  const markPaymentPaid: FarmState['markPaymentPaid'] = (id) => {
    setPayments((xs) => xs.map((p) => (p.id === id ? { ...p, status: 'Paid' } : p)))
    setSales((xs) =>
      xs.map((s) => {
        const p = payments.find((x) => x.id === id)
        return p && s.id === p.saleId ? { ...s, paymentStatus: 'Paid' } : s
      }),
    )
    setToast('Payment received successfully.')
  }
  const addBooking: FarmState['addBooking'] = (b) => {
    setBookings((xs) => [b, ...xs])
    setToast('Procurement booking confirmed.')
  }
  const updateBooking: FarmState['updateBooking'] = (id, status) =>
    setBookings((xs) => xs.map((b) => (b.id === id ? { ...b, status } : b)))
  const markAlertsRead = () => setAlerts((xs) => xs.map((a) => ({ ...a, unread: false })))

  const value = useMemo(
    () => ({
      stock,
      listings,
      sales,
      expenses,
      payments,
      bookings,
      alerts,
      toast,
      setToast,
      addListing,
      completeSale,
      addExpense,
      markPaymentPaid,
      addBooking,
      updateBooking,
      markAlertsRead,
    }),
    [stock, listings, sales, expenses, payments, bookings, alerts, toast],
  )
  return <FarmContext.Provider value={value}>{children}</FarmContext.Provider>
}

export function useFarm() {
  const ctx = useContext(FarmContext)
  if (!ctx) throw new Error('FarmProvider missing')
  return ctx
}

export function useFinanceSummary() {
  const { sales, expenses, stock } = useFarm()
  return buildFinance(sales, expenses, stock)
}

export function useCropProfit() {
  const { sales, expenses, stock } = useFarm()
  return cropProfitability(sales, expenses, stock)
}
