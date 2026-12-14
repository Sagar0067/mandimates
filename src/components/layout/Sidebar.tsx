import { NavLink } from 'react-router-dom'
import { useAppModule } from '@/context/AppModuleContext'
import { useI18n } from '@/context/LanguageContext'
import {
  Bell,
  CircleHelp,
  Home,
  Landmark,
  LayoutGrid,
  MessageCircle,
  Package,
  ShoppingBag,
  Store,
  Tractor,
  UserRound,
  Wallet,
} from 'lucide-react'
import { Logo } from '@/components/Logo'
import { cn } from '@/lib/cn'

export function Sidebar() {
  const { tr } = useI18n()
  const { module } = useAppModule()
  const businessItems = [
    { to: '/app/home', label: tr('home'), icon: Home },
    { to: '/app/sell', label: tr('sellProduce'), icon: ShoppingBag },
    { to: '/app/stock', label: tr('stockManagement'), icon: Package },
    { to: '/app/finance', label: tr('financeShort'), icon: Wallet },
    { to: '/app/buyers', label: tr('findBuyers'), icon: Landmark },
    { to: '/app/procurement', label: tr('procurement'), icon: Tractor },
  ]
  const pricesItems = [
    { to: '/app/markets', label: tr('markets'), icon: Store },
    { to: '/app/advisor', label: tr('advisor'), icon: LayoutGrid },
  ]
  const shared = [
    { to: '/app/alerts', label: tr('alerts'), icon: Bell },
    { to: '/app/mandimitra', label: tr('mandimitra'), icon: MessageCircle },
    { to: '/app/support', label: tr('support'), icon: CircleHelp },
    { to: '/app/profile', label: tr('profile'), icon: UserRound },
  ]
  const items = [...(module === 'business' ? businessItems : pricesItems), ...shared]
  return (
    <aside className="hidden lg:flex w-[260px] shrink-0 flex-col border-r border-leaf-100 bg-white">
      <div className="px-4 py-4">
        <NavLink to="/welcome"><Logo /></NavLink>
      </div>
      <p className="px-6 pb-2 text-[11px] font-bold uppercase tracking-wide text-leaf-700">
        {module === 'business' ? tr('businessModule') : tr('pricesModule')}
      </p>
      <nav className="flex-1 space-y-1 px-3 pb-4">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold',
                isActive ? 'bg-leaf-600 text-white' : 'text-leaf-900 hover:bg-leaf-50',
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </NavLink>
        ))}
        <NavLink
          to="/welcome"
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-leaf-800 hover:bg-leaf-50"
        >
          <LayoutGrid className="h-5 w-5" />
          {tr('switchModule')}
        </NavLink>
      </nav>
      <div className="m-3 rounded-2xl bg-leaf-50 p-4">
        <p className="font-display font-semibold text-leaf-800">{tr('needHelp')}</p>
        <p className="mt-1 text-sm text-leaf-800/80">1800-121-6263</p>
        <img alt="" src="https://images.unsplash.com/photo-1625246333191-222f041f32a4?auto=format&fit=crop&w=240&q=60" className="mt-3 h-20 w-full rounded-xl object-cover" />
      </div>
    </aside>
  )
}
