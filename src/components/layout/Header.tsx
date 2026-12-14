import { LanguageSelector } from '@/components/LanguageSelector'
import { GlobalSearch } from '@/components/layout/GlobalSearch'
import { LocationPicker } from '@/components/layout/LocationPicker'
import { useAuth } from '@/context/AuthContext'
import { useFarm } from '@/context/FarmContext'
import { useI18n } from '@/context/LanguageContext'
import { Bell } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Header() {
  const { user } = useAuth()
  const { alerts } = useFarm()
  const { tr } = useI18n()
  const unread = alerts.filter((a) => a.unread).length
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-leaf-100 bg-white/95 px-4 py-3 backdrop-blur">
      <div className="min-w-0 flex-1">
        <GlobalSearch placeholder={tr('searchCrops')} />
      </div>
      <LocationPicker />
      <LanguageSelector compact />
      <Link to="/app/alerts" className="relative grid h-11 w-11 place-items-center rounded-full border border-leaf-200" aria-label={tr('alerts')}>
        <Bell className="h-5 w-5 text-leaf-800" />
        {unread > 0 && (
          <span className="absolute right-1 top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </Link>
      <Link to="/app/profile" className="flex items-center gap-2">
        <img src={user?.photoUrl} alt="" className="h-10 w-10 rounded-full object-cover" />
        <span className="hidden font-semibold lg:inline">{user?.name}</span>
      </Link>
    </header>
  )
}
