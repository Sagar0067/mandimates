import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input, Label, Select } from '@/components/ui/input'
import { useCropProfit, useFarm, useFinanceSummary } from '@/context/FarmContext'
import { crops } from '@/data/mock'
import { breakEvenPrice } from '@/utils/finance'
import { formatInr, formatInrExact } from '@/utils/format'
import type { Expense, ExpenseCategory } from '@/types'
import { Info } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const cats: ExpenseCategory[] = ['Seeds', 'Fertilizers', 'Pesticides', 'Labour', 'Irrigation', 'Machinery', 'Fuel', 'Transportation', 'Storage', 'Packaging', 'Market / Commission Charges', 'Other Expenses']

function Tip({ text }: { text: string }) {
  return (
    <span className="group relative ml-1 inline-flex">
      <Info className="h-4 w-4 text-leaf-700" />
      <span className="pointer-events-none absolute bottom-6 left-0 z-10 hidden w-56 rounded-lg bg-ink-900 px-2 py-1 text-xs text-white group-hover:block">{text}</span>
    </span>
  )
}

export function FinancePage() {
  const summary = useFinanceSummary()
  const profits = useCropProfit()
  const { expenses, addExpense } = useFarm()
  const [prod, setProd] = useState(8000)
  const [cost, setCost] = useState(70000)
  const [price, setPrice] = useState(29)
  const be = breakEvenPrice(cost, prod)
  const expRev = prod * price
  const expProfit = expRev - cost
  const top = [...profits].sort((a, b) => b.netProfit - a.netProfit)[0]
  const [expForm, setExpForm] = useState({ cropId: 'tomato', category: 'Labour' as ExpenseCategory, amount: 1000, note: '' })

  const pie = useMemo(() => {
    const map = new Map<string, number>()
    expenses.filter((e) => e.cropId === 'tomato').forEach((e) => map.set(e.category, (map.get(e.category) ?? 0) + e.amount))
    return [...map.entries()].map(([name, value]) => ({ name, value }))
  }, [expenses])

  const colors = ['#166534', '#22c55e', '#f59e0b', '#2563eb', '#7c3aed', '#ef4444', '#0ea5e9']

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Farm business & finance</h1>
      <p className="text-leaf-800/70">Simple numbers first: what you earned, what you spent, what you kept. Advanced terms have short explanations.</p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric title="Revenue" value={formatInr(summary.revenue)} />
        <Metric title="Total cost" value={formatInr(summary.totalExpenses)} />
        <Metric title="Net profit" value={formatInr(summary.netProfit)} highlight />
        <Metric title="Net margin" value={`${summary.netMargin.toFixed(1)}%`} tip="How much of sales remains after all costs." />
        <Metric title="Gross profit" value={formatInr(summary.grossProfit)} tip="Sales minus direct growing costs like seed, fertiliser and labour." />
        <Metric title="EBITDA / operating profit" value={formatInr(summary.ebitda)} tip="Profit from farm operations before interest, tax, depreciation and amortisation. Useful, but not the main number for most farmers." />
        <Metric title="Gross margin" value={`${summary.grossMargin.toFixed(1)}%`} />
        <Metric title="ROI" value={`${summary.roi.toFixed(0)}%`} tip="Profit compared with money you invested in this season." />
        <Metric title="Cash available" value={formatInr(summary.cashAvailable)} />
        <Metric title="Cost per kg" value={formatInrExact(summary.costPerKg, 2)} />
        <Metric title="Profit per kg" value={formatInrExact(summary.profitPerKg, 2)} />
        <Metric title="Break-even price" value={formatInrExact(summary.breakEvenPrice, 2) + '/kg'} highlight />
      </div>

      <Card>
        <p className="font-display font-semibold">Insights</p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          <li>{top ? `${crops.find((c) => c.id === top.cropId)?.name} generated your highest profit this season.` : null}</li>
          <li>Lasalgaon currently offers ₹1/kg more than Nashik APMC (live market data).</li>
          <li>Your transportation cost increased by 12% this month (farmer record).</li>
          <li>Your break-even price for Tomato is ₹8.75/kg (calculated estimate).</li>
          <li>You could earn approximately ₹5,000 more by selling your current Tomato stock to ABC Foods (estimated).</li>
        </ul>
      </Card>

      <Card>
        <p className="font-display font-semibold">Crop profitability</p>
        <div className="mt-3 grid gap-3 md:grid-cols-3">
          {profits.map((p) => (
            <div key={p.cropId} className="rounded-xl bg-leaf-50 p-4">
              <p className="font-display text-lg font-bold">{crops.find((c) => c.id === p.cropId)?.name}</p>
              <p>Revenue {formatInr(p.revenue, true)}</p>
              <p>Cost {formatInr(p.cost, true)}</p>
              <p>Net profit {formatInr(p.netProfit, true)}</p>
              <p>Net margin {p.netMargin.toFixed(1)}%</p>
            </div>
          ))}
        </div>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={profits.map((p) => ({ name: p.cropId, Revenue: p.revenue, Cost: p.cost, Profit: p.netProfit }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="Revenue" fill="#166534" />
              <Bar dataKey="Cost" fill="#f59e0b" />
              <Bar dataKey="Profit" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <p className="font-display font-semibold">Tomato expense breakdown</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" outerRadius={90} label>
                  {pie.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <p className="font-display font-semibold">Break-even calculator</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div><Label>Production kg</Label><Input type="number" value={prod} onChange={(e) => setProd(Number(e.target.value))} /></div>
            <div><Label>Total cost</Label><Input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value))} /></div>
            <div><Label>Current market ₹/kg</Label><Input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} /></div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-xl bg-amber-50 p-3"><p className="text-xs">Break-even</p><p className="font-display text-xl font-bold">{formatInrExact(be, 2)}</p></div>
            <div className="rounded-xl bg-leaf-50 p-3"><p className="text-xs">Market</p><p className="font-display text-xl font-bold">{formatInrExact(price, 0)}</p></div>
            <div className="rounded-xl bg-blue-50 p-3"><p className="text-xs">Est. profit</p><p className="font-display text-xl font-bold">{formatInr(expProfit, true)}</p></div>
          </div>
          <p className="mt-2 text-sm">Expected revenue {formatInr(expRev)} · Estimated, based on the numbers you entered.</p>
        </Card>
      </div>

      <Card>
        <p className="font-display font-semibold">Record an expense</p>
        <form
          className="mt-3 grid gap-3 md:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault()
            const row: Expense = {
              id: `e-${Date.now()}`,
              cropId: expForm.cropId,
              category: expForm.category,
              amount: expForm.amount,
              date: '2026-08-31',
              note: expForm.note,
            }
            addExpense(row)
          }}
        >
          <Select value={expForm.cropId} onChange={(e) => setExpForm({ ...expForm, cropId: e.target.value })}>
            {crops.slice(0, 3).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
          <Select value={expForm.category} onChange={(e) => setExpForm({ ...expForm, category: e.target.value as ExpenseCategory })}>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </Select>
          <Input type="number" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: Number(e.target.value) })} />
          <Button type="submit">Add expense</Button>
        </form>
        <ul className="mt-4 max-h-56 space-y-2 overflow-auto text-sm">
          {expenses.slice(0, 12).map((e) => (
            <li key={e.id} className="flex justify-between border-b border-leaf-50 py-1">
              <span>{e.category} · {e.cropId}</span>
              <strong>{formatInr(e.amount)}</strong>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}

function Metric({ title, value, tip, highlight }: { title: string; value: string; tip?: string; highlight?: boolean }) {
  return (
    <Card className={highlight ? 'border-leaf-400 bg-leaf-50' : ''}>
      <p className="text-xs font-semibold uppercase tracking-wide text-leaf-800/70">
        {title}
        {tip && <Tip text={tip} />}
      </p>
      <p className="mt-1 font-display text-2xl font-bold">{value}</p>
    </Card>
  )
}
