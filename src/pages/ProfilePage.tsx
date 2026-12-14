import { LanguageSelector } from '@/components/LanguageSelector'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useAuth } from '@/context/AuthContext'
import { useNavigate } from 'react-router-dom'

export function ProfilePage() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  if (!user) return null
  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl font-bold">Profile</h1>
      <Card className="flex items-center gap-4">
        <img src={user.photoUrl} alt="" className="h-16 w-16 rounded-full object-cover" />
        <div>
          <p className="font-display text-xl font-bold">{user.name}</p>
          <p className="text-sm">{user.mobile} · {user.locationLabel}</p>
          <p className="text-sm">Farm {user.farmSizeAcres} acres · Crops {user.primaryCrops.join(', ')}</p>
        </div>
      </Card>
      <Card>
        <p className="font-semibold">Language / भाषा</p>
        <div className="mt-2"><LanguageSelector /></div>
      </Card>
      <Button
        variant="outline"
        onClick={() => {
          logout()
          nav('/')
        }}
      >
        Log out
      </Button>
    </div>
  )
}

export function MandiMitraPage() {
  return (
    <div className="space-y-3">
      <h1 className="font-display text-3xl font-bold">MandiMitra 🌾</h1>
      <p className="text-leaf-800/70">Your farming assistant — text or voice, in your language.</p>
      <EmbeddedChat />
    </div>
  )
}

import { ChatbotPanel } from '@/components/chatbot/ChatbotPanel'
function EmbeddedChat() {
  return <div className="overflow-hidden rounded-2xl border border-leaf-100 bg-white"><ChatbotPanel embedded /></div>
}
