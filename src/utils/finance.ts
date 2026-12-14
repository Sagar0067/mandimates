export function totalRevenue(quantitySold: number, sellingPrice: number) {
  return quantitySold * sellingPrice
}

export function grossProfit(revenue: number, directProductionCosts: number) {
  return revenue - directProductionCosts
}

export function operatingProfit(operatingRevenue: number, operatingExpenses: number) {
  return operatingRevenue - operatingExpenses
}

export function netProfit(revenue: number, totalExpenses: number) {
  return revenue - totalExpenses
}

export function grossMargin(gross: number, revenue: number) {
  if (revenue === 0) return 0
  return (gross / revenue) * 100
}

export function netMargin(profit: number, revenue: number) {
  if (revenue === 0) return 0
  return (profit / revenue) * 100
}

export function costPerKg(totalCost: number, totalProduction: number) {
  if (totalProduction === 0) return 0
  return totalCost / totalProduction
}

export function profitPerKg(profit: number, quantitySold: number) {
  if (quantitySold === 0) return 0
  return profit / quantitySold
}

export function breakEvenPrice(totalCost: number, expectedProduction: number) {
  if (expectedProduction === 0) return 0
  return totalCost / expectedProduction
}

export function roi(profit: number, totalInvestment: number) {
  if (totalInvestment === 0) return 0
  return (profit / totalInvestment) * 100
}

export function estimatedNetReturnPerKg(
  sellingPrice: number,
  transportCost: number,
  otherCosts: number,
  quantityKg: number,
) {
  const perKgCosts = quantityKg === 0 ? 0 : (transportCost + otherCosts) / quantityKg
  return sellingPrice - perKgCosts
}

export function extraEarnings(
  betterNetPerKg: number,
  baselineNetPerKg: number,
  quantityKg: number,
) {
  return (betterNetPerKg - baselineNetPerKg) * quantityKg
}
