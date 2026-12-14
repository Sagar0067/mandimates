import { LanguageSelector } from '@/components/LanguageSelector'
import { Logo } from '@/components/Logo'
import { Button } from '@/components/ui/button'
import { Input, Label } from '@/components/ui/input'
import { useAuth } from '@/context/AuthContext'
import { useI18n } from '@/context/LanguageContext'
import type { FormEvent, ReactNode } from 'react'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'

export function LoginPage() {
  const { tr } = useI18n()
  const { user, onboarded, signIn } = useAuth()
  const nav = useNavigate()
  const location = useLocation()
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const signedUp = Boolean((location.state as { signedUp?: boolean } | null)?.signedUp)

  if (user && onboarded) return <Navigate to="/welcome" replace />
  if (user && !onboarded) return <Navigate to="/onboarding" replace />

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const result = signIn(mobile, password)
    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in.')
      return
    }
    nav('/welcome')
  }

  return (
    <AuthSplit>
      <form onSubmit={submit} className="mx-auto mt-10 w-full max-w-md space-y-4">
        <h1 className="font-display text-3xl font-bold">Farmer login</h1>
        <p className="text-leaf-800/70">Sign in with the mobile number and password you used at sign up.</p>
        {signedUp && (
          <p className="rounded-xl bg-leaf-50 px-3 py-2 text-sm font-semibold text-leaf-800">{tr('accountCreated')}</p>
        )}
        <div>
          <Label htmlFor="login-mobile">{tr('mobile')}</Label>
          <Input
            id="login-mobile"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="login-password">{tr('password')}</Label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        <Button type="submit" className="w-full" size="lg">{tr('login')}</Button>
        <p className="text-center text-sm">
          <Link to="/register" className="font-semibold text-leaf-700 underline-offset-2 hover:underline">
            {tr('noAccount')}
          </Link>
        </p>
      </form>
    </AuthSplit>
  )
}

export function SignupPage() {
  const { tr } = useI18n()
  const { user, onboarded, signUp } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  if (user && onboarded) return <Navigate to="/welcome" replace />
  if (user && !onboarded) return <Navigate to="/onboarding" replace />

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (password !== confirm) {
      setError('Password and confirm password do not match.')
      return
    }
    const result = signUp({ name, mobile, password })
    if (!result.ok) {
      setError(result.error ?? 'Unable to create account.')
      return
    }
    nav('/login', { state: { signedUp: true } })
  }

  return (
    <AuthSplit>
      <form onSubmit={submit} className="mx-auto mt-10 w-full max-w-md space-y-4">
        <h1 className="font-display text-3xl font-bold">{tr('signUp')}</h1>
        <p className="text-leaf-800/70">Create your farm account, then sign in with mobile number and password.</p>
        <div>
          <Label htmlFor="signup-name">{tr('farmerName')}</Label>
          <Input id="signup-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label htmlFor="signup-mobile">{tr('mobile')}</Label>
          <Input
            id="signup-mobile"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="signup-password">{tr('password')}</Label>
          <Input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <div>
          <Label htmlFor="signup-confirm">{tr('confirmPassword')}</Label>
          <Input
            id="signup-confirm"
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </div>
        {error && <p className="text-sm font-semibold text-red-700">{error}</p>}
        <Button type="submit" className="w-full" size="lg">{tr('signUp')}</Button>
        <p className="text-center text-sm">
          <Link to="/login" className="font-semibold text-leaf-700 underline-offset-2 hover:underline">
            {tr('alreadyHaveAccount')}
          </Link>
        </p>
      </form>
    </AuthSplit>
  )
}

function AuthSplit({ children }: { children: ReactNode }) {
  const { tr } = useI18n()
  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <div className="relative hidden md:block">
        <img
          src="/images/farmer-india.jpg"
          alt=""
          className="h-full w-full object-cover object-[48%_12%]"
        />
        <div className="absolute inset-0 bg-leaf-900/40" />
        <div className="absolute bottom-10 left-10 text-white">
          <p className="font-display text-3xl font-bold">MANDIMATES</p>
          <p className="mt-2 max-w-sm">{tr('tagline')}</p>
        </div>
      </div>
      <div className="flex flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <Logo />
          <LanguageSelector compact />
        </div>
        {children}
      </div>
    </div>
  )
}
