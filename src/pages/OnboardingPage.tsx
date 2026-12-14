import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Input, Label, Select } from '@/components/ui/input'
import { LanguageSelector } from '@/components/LanguageSelector'
import { useAuth } from '@/context/AuthContext'
import { useI18n } from '@/context/LanguageContext'
import { languages } from '@/i18n'
import type { LanguageCode } from '@/types'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function OnboardingPage() {
  const { tr, setLang } = useI18n()
  const { completeOnboarding, user, login } = useAuth()
  const nav = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    name: user?.name ?? '',
    mobile: user?.mobile ?? '',
    locationLabel: 'Nashik, Maharashtra',
    district: 'Nashik',
    state: 'Maharashtra',
    primaryCrops: 'Tomato, Onion, Wheat',
    farmSizeAcres: 4.5,
    preferredLanguage: 'en' as LanguageCode,
    village: 'Dindori',
    pincode: '422202',
  })

  const next = () => {
    if (step < 3) setStep(step + 1)
    else {
      if (!user) login({ name: form.name, mobile: form.mobile })
      completeOnboarding({
        name: form.name,
        mobile: form.mobile,
        locationLabel: form.locationLabel,
        district: form.district,
        state: form.state,
        primaryCrops: form.primaryCrops.split(',').map((s) => s.trim().toLowerCase()),
        farmSizeAcres: Number(form.farmSizeAcres),
        preferredLanguage: form.preferredLanguage,
        village: form.village,
        pincode: form.pincode,
      })
      setLang(form.preferredLanguage)
      nav('/welcome')
    }
  }

  return (
    <div className="mx-auto min-h-screen max-w-lg px-4 py-8">
      <div className="flex items-center justify-between">
        <Logo compact />
        <LanguageSelector compact />
      </div>
      <p className="mt-8 text-sm font-semibold text-leaf-700">{tr('stepOf', { n: step })}</p>
      <div className="mt-2 h-2 rounded-full bg-leaf-100">
        <div className="h-2 rounded-full bg-leaf-600" style={{ width: `${(step / 3) * 100}%` }} />
      </div>
      {step === 1 && (
        <div className="mt-6 space-y-4">
          <h1 className="font-display text-2xl font-bold">About you</h1>
          <div><Label>{tr('farmerName')}</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
          <div><Label>{tr('mobile')}</Label><Input value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })} /></div>
        </div>
      )}
      {step === 2 && (
        <div className="mt-6 space-y-4">
          <h1 className="font-display text-2xl font-bold">Where do you farm?</h1>
          <div><Label>{tr('location')}</Label><Input value={form.locationLabel} onChange={(e) => setForm({ ...form, locationLabel: e.target.value })} /></div>
          <div><Label>{tr('district')}</Label><Input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} /></div>
          <div><Label>{tr('state')}</Label><Input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} /></div>
          <div><Label>{tr('village')}</Label><Input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} /></div>
          <div><Label>{tr('pincode')}</Label><Input value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} /></div>
        </div>
      )}
      {step === 3 && (
        <div className="mt-6 space-y-4">
          <h1 className="font-display text-2xl font-bold">Your crops</h1>
          <div><Label>{tr('primaryCrops')}</Label><Input value={form.primaryCrops} onChange={(e) => setForm({ ...form, primaryCrops: e.target.value })} /></div>
          <div><Label>{tr('farmSize')}</Label><Input type="number" step="0.1" value={form.farmSizeAcres} onChange={(e) => setForm({ ...form, farmSizeAcres: Number(e.target.value) })} /></div>
          <div>
            <Label>{tr('preferredLang')}</Label>
            <Select value={form.preferredLanguage} onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value as LanguageCode })}>
              {languages.map((l) => <option key={l.code} value={l.code}>{l.native}</option>)}
            </Select>
          </div>
        </div>
      )}
      <div className="mt-8 flex gap-3">
        {step > 1 && <Button variant="outline" className="flex-1" onClick={() => setStep(step - 1)}>{tr('back')}</Button>}
        <Button className="flex-1" onClick={next}>{step === 3 ? tr('finish') : tr('next')}</Button>
      </div>
    </div>
  )
}
