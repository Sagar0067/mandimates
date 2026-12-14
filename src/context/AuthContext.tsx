import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { farmer as seedFarmer } from '@/data/mock'
import type { Farmer } from '@/types'

export type FarmerAccount = {
  name: string
  mobile: string
  password: string
}

const ACCOUNTS_KEY = 'mm-accounts'

export function normalizeMobile(value: string) {
  return value.replace(/\D/g, '')
}

function loadAccounts(): FarmerAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    return raw ? (JSON.parse(raw) as FarmerAccount[]) : []
  } catch {
    return []
  }
}

function saveAccounts(accounts: FarmerAccount[]) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
}

type AuthState = {
  user: Farmer | null
  onboarded: boolean
  login: (partial?: Partial<Farmer>) => void
  signIn: (mobile: string, password: string) => { ok: boolean; error?: string }
  signUp: (input: { name: string; mobile: string; password: string }) => { ok: boolean; error?: string }
  register: (partial?: Partial<Farmer>) => void
  completeOnboarding: (data: Partial<Farmer>) => void
  updateUser: (data: Partial<Farmer>) => void
  logout: () => void
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Farmer | null>(() => {
    const raw = localStorage.getItem('mm-user')
    return raw ? (JSON.parse(raw) as Farmer) : null
  })
  const [onboarded, setOnboarded] = useState(() => localStorage.getItem('mm-onboarded') === '1')

  const login: AuthState['login'] = (partial) => {
    const next = { ...seedFarmer, ...partial }
    setUser(next)
    setOnboarded(true)
    localStorage.setItem('mm-user', JSON.stringify(next))
    localStorage.setItem('mm-onboarded', '1')
  }
  const signIn: AuthState['signIn'] = (mobile, password) => {
    const normalized = normalizeMobile(mobile)
    if (normalized.length < 10) return { ok: false, error: 'Enter a valid 10-digit mobile number.' }
    const account = loadAccounts().find((a) => a.mobile === normalized)
    if (!account) return { ok: false, error: 'No account found for this mobile number. Please sign up first.' }
    if (account.password !== password) return { ok: false, error: 'Incorrect password. Try again.' }
    login({ name: account.name, mobile: account.mobile })
    return { ok: true }
  }
  const signUp: AuthState['signUp'] = ({ name, mobile, password }) => {
    const trimmedName = name.trim()
    const normalized = normalizeMobile(mobile)
    if (!trimmedName) return { ok: false, error: 'Enter your name.' }
    if (normalized.length < 10) return { ok: false, error: 'Enter a valid 10-digit mobile number.' }
    if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' }
    const accounts = loadAccounts()
    if (accounts.some((a) => a.mobile === normalized)) {
      return { ok: false, error: 'This mobile number is already registered. Please sign in.' }
    }
    saveAccounts([...accounts, { name: trimmedName, mobile: normalized, password }])
    return { ok: true }
  }
  const register: AuthState['register'] = (partial) => {
    const next = { ...seedFarmer, ...partial }
    setUser(next)
    setOnboarded(false)
    localStorage.setItem('mm-user', JSON.stringify(next))
    localStorage.removeItem('mm-onboarded')
  }
  const completeOnboarding: AuthState['completeOnboarding'] = (data) => {
    setUser((u) => {
      const next = { ...(u ?? seedFarmer), ...data }
      localStorage.setItem('mm-user', JSON.stringify(next))
      return next
    })
    setOnboarded(true)
    localStorage.setItem('mm-onboarded', '1')
  }
  const updateUser: AuthState['updateUser'] = (data) => {
    setUser((u) => {
      if (!u) return u
      const next = { ...u, ...data }
      localStorage.setItem('mm-user', JSON.stringify(next))
      return next
    })
  }

  const logout = () => {
    setUser(null)
    setOnboarded(false)
    localStorage.removeItem('mm-user')
    localStorage.removeItem('mm-onboarded')
  }

  const value = useMemo(
    () => ({ user, onboarded, login, signIn, signUp, register, completeOnboarding, updateUser, logout }),
    [user, onboarded],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('AuthProvider missing')
  return ctx
}
