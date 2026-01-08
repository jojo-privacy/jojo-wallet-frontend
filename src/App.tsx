import "@fontsource/space-grotesk/300.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

// Public pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";
import Support from "./pages/Support";
import FAQ from "./pages/FAQ";

// Protected pages
import Dashboard from "./pages/Dashboard";
import Wallets from "./pages/Wallets";
import Transactions from "./pages/Transactions";
import NFTs from "./pages/NFTs";
import Activity from "./pages/Activity";
import Security from "./pages/Security";
import Help from "./pages/Help";
import Discover from "./pages/Discover";
import DiscoverSection from "./pages/DiscoverSection";
import MoveCryptoPage from "./pages/MoveCryptoPage";

// Settings pages
import SettingsLayout from "./pages/settings/SettingsLayout";
import GeneralSettings from "./pages/settings/GeneralSettings";
import NetworkSettings from "./pages/settings/NetworkSettings";
import AccountsSettings from "./pages/settings/AccountsSettings";
import NotificationSettings from "./pages/settings/NotificationSettings";
import AboutSettings from "./pages/settings/AboutSettings";

// Terms page
const Terms = () => (
  <div className="space-y-8">
    <h1 className="text-3xl font-bold">Terms of Use</h1>
    <div className="glass-card p-8 prose prose-invert max-w-none">
      <h2>1. Acceptance of Terms</h2>
      <p>By using Jojo Wallet, you agree to these terms of service.</p>
      <h2>2. Use of Service</h2>
      <p>You are responsible for maintaining the security of your wallet and recovery phrase.</p>
      <h2>3. Privacy</h2>
      <p>We respect your privacy. See our Privacy Policy for details.</p>
    </div>
  </div>
);

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/blog" element={<Blog />} />
              
              {/* Protected routes with dashboard layout */}
              <Route path="/" element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="wallets" element={<Wallets />} />
                <Route path="transactions" element={<Transactions />} />
                <Route path="nfts" element={<NFTs />} />
                <Route path="activity" element={<Activity />} />
                <Route path="discover" element={<Discover />} />
                <Route path="discover/:section" element={<DiscoverSection />} />
                <Route path="security" element={<Security />} />
                <Route path="help" element={<Help />} />
                <Route path="terms" element={<Terms />} />
                
                {/* Support & FAQ with dashboard layout */}
                <Route path="support" element={<Support />} />
                <Route path="faq" element={<FAQ />} />
                
                {/* Settings with nested routes */}
                <Route path="settings" element={<SettingsLayout />}>
                  <Route index element={<GeneralSettings />} />
                  <Route path="network" element={<NetworkSettings />} />
                  <Route path="accounts" element={<AccountsSettings />} />
                  <Route path="notifications" element={<NotificationSettings />} />
                  <Route path="about" element={<AboutSettings />} />
                </Route>
                
                {/* Move Crypto routes */}
                <Route path="buy" element={<MoveCryptoPage type="buy" />} />
                <Route path="sell" element={<MoveCryptoPage type="sell" />} />
                <Route path="swap" element={<MoveCryptoPage type="swap" />} />
                <Route path="bridge" element={<MoveCryptoPage type="bridge" />} />
                <Route path="send" element={<MoveCryptoPage type="send" />} />
                <Route path="receive" element={<MoveCryptoPage type="receive" />} />
                <Route path="stake" element={<MoveCryptoPage type="stake" />} />
              </Route>
              
              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
