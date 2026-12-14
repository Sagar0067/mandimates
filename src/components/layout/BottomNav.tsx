import { NavLink } from 'react-router-dom'
import { useAppModule } from '@/context/AppModuleContext'
import { useI18n } from '@/context/LanguageContext'
import { Ellipsis, Home, ShoppingBag, Store, Wallet } from 'lucide-react'
import { cn } from '@/lib/cn'

export function BottomNav() {
  const { tr } = useI18n()
  const { module } = useAppModule()
  const items = module === 'business'
    ? [
        { to: '/app/home', label: tr('home'), icon: Home },
        { to: '/app/sell', label: tr('sell'), icon: ShoppingBag },
        { to: '/app/finance', label: tr('financeShort'), icon: Wallet },
        { to: '/app/more', label: tr('more'), icon: Ellipsis },
      ]
    : [
        { to: '/app/markets', label: tr('marketsShort'), icon: Store },
        { to: '/app/advisor', label: tr('advisor'), icon: ShoppingBag },
        { to: '/app/more', label: tr('more'), icon: Ellipsis },
      ]
  return (
    <nav className={cn(
      'fixed inset-x-0 bottom-0 z-40 border-t border-leaf-100 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden',
      module === 'business' ? 'grid grid-cols-4' : 'grid grid-cols-3',
    )}
    >
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn('flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold', isActive ? 'text-leaf-700' : 'text-slate-500')
          }
        >
          <item.icon className="h-5 w-5" />
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
