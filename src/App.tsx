import { AppLayout } from '@/components/layout/AppLayout'
import { AppModuleProvider } from '@/context/AppModuleContext'
import { AuthProvider } from '@/context/AuthContext'
import { FarmProvider } from '@/context/FarmContext'
import { LanguageProvider } from '@/context/LanguageContext'
import { BuyersPage, BuyerDetailsPage } from '@/pages/BuyersPage'
import { FarmerDashboard } from '@/pages/FarmerDashboard'
import { FinancePage } from '@/pages/FinancePage'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage, SignupPage } from '@/pages/LoginPage'
import { MarketComparisonPage } from '@/pages/MarketComparisonPage'
import { MarketDetailsPage, MarketPricesPage } from '@/pages/MarketPricesPage'
import { AlertsPage, MorePage, SupportPage } from '@/pages/MiscPages'
import { OnboardingPage } from '@/pages/OnboardingPage'
import { ProcurementPage } from '@/pages/ProcurementPage'
import { MandiMitraPage, ProfilePage } from '@/pages/ProfilePage'
import { PaymentsPage, SalesPage } from '@/pages/SalesPaymentsPage'
import { SellProducePage } from '@/pages/SellProducePage'
import { SmartSellAdvisorPage } from '@/pages/SmartSellAdvisorPage'
import { StockPage } from '@/pages/StockPage'
import { WelcomePage } from '@/pages/WelcomePage'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <FarmProvider>
          <AppModuleProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<SignupPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />
              <Route path="/welcome" element={<WelcomePage />} />
              <Route path="/app" element={<AppLayout />}>
                <Route index element={<Navigate to="home" replace />} />
                <Route path="home" element={<FarmerDashboard />} />
                <Route path="markets" element={<MarketPricesPage />} />
                <Route path="markets/compare" element={<MarketComparisonPage />} />
                <Route path="markets/:id" element={<MarketDetailsPage />} />
                <Route path="buyers" element={<BuyersPage />} />
                <Route path="buyers/:id" element={<BuyerDetailsPage />} />
                <Route path="sell" element={<SellProducePage />} />
                <Route path="advisor" element={<SmartSellAdvisorPage />} />
                <Route path="stock" element={<StockPage />} />
                <Route path="finance" element={<FinancePage />} />
                <Route path="sales" element={<SalesPage />} />
                <Route path="payments" element={<PaymentsPage />} />
                <Route path="procurement" element={<ProcurementPage />} />
                <Route path="alerts" element={<AlertsPage />} />
                <Route path="support" element={<SupportPage />} />
                <Route path="profile" element={<ProfilePage />} />
                <Route path="more" element={<MorePage />} />
                <Route path="mandimitra" element={<MandiMitraPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
          </AppModuleProvider>
        </FarmProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}
