import { Card } from '@/components/ui/card'
import { useAppModule } from '@/context/AppModuleContext'
import { useFarm } from '@/context/FarmContext'
import { useI18n } from '@/context/LanguageContext'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { TranslationKey } from '@/i18n'

export function AlertsPage() {
  const { alerts, markAlertsRead } = useFarm()
  const { tr } = useI18n()
  useEffect(() => {
    markAlertsRead()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">{tr('alerts')}</h1>
      {alerts.map((a) => (
        <Card key={a.id} className={a.unread ? 'border-leaf-400' : ''}>
          <p className="text-xs uppercase text-leaf-700">{a.time}</p>
          <p className="font-display font-semibold">🔔 {a.title}</p>
          <p className="text-sm">{a.body}</p>
        </Card>
      ))}
    </div>
  )
}

export function SupportPage() {
  const { tr } = useI18n()
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">{tr('support')}</h1>
      <Card>
        <p className="font-semibold">{tr('needHelp')}</p>
        <p className="mt-2">Call 1800-121-6263 (toll-free, 8 AM – 8 PM)</p>
        <p className="mt-1 text-sm text-leaf-800/70">{tr('assistantSub')}</p>
      </Card>
    </div>
  )
}

export function MorePage() {
  const { tr } = useI18n()
  const { module } = useAppModule()
  const businessLinks: [string, TranslationKey][] = [
    ['/app/buyers', 'findBuyers'],
    ['/app/procurement', 'procurement'],
    ['/app/stock', 'stockManagement'],
    ['/app/finance', 'financeShort'],
    ['/app/sales', 'sales'],
    ['/app/payments', 'payments'],
  ]
  const pricesLinks: [string, TranslationKey][] = [
    ['/app/markets', 'markets'],
    ['/app/advisor', 'advisor'],
  ]
  const shared: [string, TranslationKey][] = [
    ['/app/alerts', 'alerts'],
    ['/app/mandimitra', 'mandimitra'],
    ['/app/support', 'support'],
    ['/app/profile', 'profile'],
    ['/welcome', 'switchModule'],
  ]
  const links = [...(module === 'business' ? businessLinks : pricesLinks), ...shared]
  return (
    <div className="space-y-2">
      <h1 className="font-display text-3xl font-bold">{tr('more')}</h1>
      {links.map(([to, key]) => (
        <Link key={to} to={to} className="block rounded-2xl bg-white px-4 py-4 font-semibold shadow-sm">{tr(key)}</Link>
      ))}
    </div>
  )
}
