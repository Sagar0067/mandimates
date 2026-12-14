import { BottomNav } from '@/components/layout/BottomNav'
import { Header } from '@/components/layout/Header'
import { Sidebar } from '@/components/layout/Sidebar'
import { ChatbotPanel } from '@/components/chatbot/ChatbotPanel'
import { Toast } from '@/components/ui/states'
import { useAuth } from '@/context/AuthContext'
import { useFarm } from '@/context/FarmContext'
import { Navigate, Outlet, useLocation } from 'react-router-dom'

export function AppLayout() {
  const { user, onboarded } = useAuth()
  const { toast, setToast } = useFarm()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!onboarded) return <Navigate to="/onboarding" replace />
  return (
    <div className="flex min-h-screen bg-[#f4f7f2]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="flex-1 px-4 py-4 pb-24 lg:px-6 lg:pb-8">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <ChatbotPanel />
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  )
}
