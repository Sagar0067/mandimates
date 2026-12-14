import { Button } from '@/components/ui/button'
import { useAppModule } from '@/context/AppModuleContext'
import { useAuth } from '@/context/AuthContext'
import { useI18n } from '@/context/LanguageContext'
import { Sprout, Wallet } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'

export function WelcomePage() {
  const { user, onboarded } = useAuth()
  const { tr } = useI18n()
  const { setModule } = useAppModule()
  if (!user) return <Navigate to="/login" replace />
  if (!onboarded) return <Navigate to="/onboarding" replace />
  return (
    <div className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <p className="font-display text-4xl font-bold">{tr('welcomeTo')} 👋</p>
      <p className="mt-3 text-xl text-leaf-800/80">{tr('whatToday')}</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Link
          to="/app/markets"
          onClick={() => setModule('prices')}
          className="rounded-3xl border-2 border-leaf-200 bg-white p-6 shadow-sm transition hover:border-leaf-600"
        >
          <Sprout className="h-10 w-10 text-leaf-600" />
          <h2 className="mt-4 font-display text-2xl font-bold">🌾 {tr('checkMarketPrices')}</h2>
          <p className="mt-2 text-leaf-800/75">{tr('optionPricesSub')}</p>
          <Button className="mt-6 w-full">{tr('checkMarketPrices')}</Button>
        </Link>
        <Link
          to="/app/home"
          onClick={() => setModule('business')}
          className="rounded-3xl border-2 border-leaf-200 bg-white p-6 shadow-sm transition hover:border-leaf-600"
        >
          <Wallet className="h-10 w-10 text-leaf-600" />
          <h2 className="mt-4 font-display text-2xl font-bold">📊 {tr('optionFarm')}</h2>
          <p className="mt-2 text-leaf-800/75">{tr('optionFarmSub')}</p>
          <Button variant="orange" className="mt-6 w-full">{tr('manageFarm')}</Button>
        </Link>
      </div>
    </div>
  )
}
