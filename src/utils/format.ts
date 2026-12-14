import type { LanguageCode } from '@/types'

export function formatInr(amount: number, compact = false) {
  if (compact && Math.abs(amount) >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`
  }
  if (compact && Math.abs(amount) >= 1000) {
    return `₹${Math.round(amount / 1000)}K`
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatInrExact(amount: number, digits = 2) {
  return `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
}

export function formatKg(kg: number) {
  return `${kg.toLocaleString('en-IN')} kg`
}

export function cropLabel(crop: { name: string; nameLocal?: Partial<Record<LanguageCode, string>> } | undefined, lang: LanguageCode) {
  if (!crop) return ''
  return crop.nameLocal?.[lang] || crop.name
}

export function formatPct(value: number, digits = 1) {
  const sign = value > 0 ? '+' : ''
  return `${sign}${value.toFixed(digits)}%`
}

export function haversineKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
) {
  const R = 6371
  const dLat = ((lat2 - lat1) * Math.PI) / 180
  const dLon = ((lon2 - lon1) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}
