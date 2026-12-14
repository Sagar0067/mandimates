import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export type AppModule = 'prices' | 'business'

const KEY = 'mm-app-module'

type Ctx = {
  module: AppModule
  setModule: (m: AppModule) => void
}

const AppModuleContext = createContext<Ctx | null>(null)

export function AppModuleProvider({ children }: { children: ReactNode }) {
  const [module, setModuleState] = useState<AppModule>(() => {
    const raw = sessionStorage.getItem(KEY)
    return raw === 'prices' || raw === 'business' ? raw : 'business'
  })
  const setModule = (m: AppModule) => {
    setModuleState(m)
    sessionStorage.setItem(KEY, m)
  }
  const value = useMemo(() => ({ module, setModule }), [module])
  return <AppModuleContext.Provider value={value}>{children}</AppModuleContext.Provider>
}

export function useAppModule() {
  const ctx = useContext(AppModuleContext)
  if (!ctx) throw new Error('AppModuleProvider missing')
  return ctx
}
