import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, Bell, Sun, Moon, Search, LogOut, Wallet, ChevronDown, X,
  Settings, Shield, HelpCircle, MessageCircle, Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/contexts/ThemeContext';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onMenuClick: () => void;
  showTitle?: boolean;
}

const searchablePages = [
  { path: '/dashboard', label: 'Dashboard', keywords: ['home', 'overview', 'portfolio'] },
  { path: '/wallets', label: 'Wallets', keywords: ['wallet', 'address', 'account'] },
  { path: '/transactions', label: 'Transactions', keywords: ['history', 'transfer', 'send', 'receive'] },
  { path: '/discover/nfts', label: 'NFTs', keywords: ['nft', 'collectible', 'art'] },
  { path: '/activity', label: 'Activity', keywords: ['gas', 'log', 'recent'] },
  { path: '/discover', label: 'Discover', keywords: ['explore', 'dapps', 'defi'] },
  { path: '/discover/tokens', label: 'Tokens', keywords: ['token', 'crypto', 'coin'] },
  { path: '/discover/games', label: 'Games', keywords: ['game', 'play', 'gaming'] },
  { path: '/security', label: 'Security', keywords: ['password', '2fa', 'backup'] },
  { path: '/settings', label: 'Settings', keywords: ['preferences', 'theme', 'network'] },
  { path: '/buy', label: 'Buy Crypto', keywords: ['purchase', 'fiat'] },
  { path: '/sell', label: 'Sell Crypto', keywords: ['convert', 'cash'] },
  { path: '/swap', label: 'Swap Tokens', keywords: ['exchange', 'trade'] },
  { path: '/bridge', label: 'Bridge Assets', keywords: ['cross-chain', 'transfer'] },
  { path: '/send', label: 'Send Crypto', keywords: ['transfer', 'pay'] },
  { path: '/receive', label: 'Receive Crypto', keywords: ['deposit', 'qr'] },
  { path: '/stake', label: 'Stake Assets', keywords: ['earn', 'rewards', 'apy'] },
];

export const DashboardNavbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const searchResults = searchQuery.trim()
    ? searchablePages.filter(page =>
        page.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setSearchQuery('');
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSelect = (path: string) => {
    navigate(path);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setUserMenuOpen(false);
  };

  const handleThemeChange = (newTheme: 'light' | 'dark') => {
    setTheme(newTheme);
    setThemeMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-background/80 backdrop-blur-xl border-b border-border flex items-center justify-between px-4 lg:px-8">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Search */}
        <div ref={searchRef} className="relative">
          {!searchOpen ? (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSearchOpen(true)}
              className="text-muted-foreground hover:text-foreground"
            >
              <Search className="h-5 w-5" />
            </Button>
          ) : (
            <motion.div
              initial={{ width: 40, opacity: 0 }}
              animate={{ width: 280, opacity: 1 }}
              className="relative"
            >
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search pages, tokens..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-8 h-10"
                autoFocus
              />
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
              >
                <X className="h-4 w-4" />
              </Button>
              
              <AnimatePresence>
                {searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50"
                  >
                    {searchResults.slice(0, 6).map((result) => (
                      <button
                        key={result.path}
                        onClick={() => handleSearchSelect(result.path)}
                        className="w-full px-4 py-3 text-left hover:bg-muted transition-colors flex items-center gap-3"
                      >
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <span>{result.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>

        {/* Notifications - routes to notifications page */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="relative text-muted-foreground hover:text-foreground"
          onClick={() => navigate('/settings/notifications')}
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
        </Button>

        {/* User Avatar Only - No welcome text */}
        <div ref={userMenuRef} className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-1 ml-2 p-1 rounded-lg hover:bg-muted transition-colors"
          >
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_15px_hsl(var(--neon-cyan)/0.3)]">
              <span className="text-sm font-bold text-primary-foreground">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <ChevronDown className={cn(
              "h-4 w-4 text-muted-foreground transition-transform duration-200",
              userMenuOpen && "rotate-180"
            )} />
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-72 bg-card border border-border rounded-xl shadow-lg overflow-hidden z-50"
              >
                {/* User Info */}
                <div className="p-4 border-b border-border bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <span className="text-lg font-bold text-primary-foreground">
                        {user?.email?.charAt(0).toUpperCase() || 'U'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{user?.email || 'User'}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Wallet className="h-3 w-3" />
                        <span className="font-mono truncate">
                          {user?.walletAddress?.slice(0, 8)}...{user?.walletAddress?.slice(-6)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="p-2">
                  <Link
                    to="/settings/accounts"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>Accounts</span>
                  </Link>
                  
                  <Link
                    to="/settings"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Settings className="h-4 w-4 text-muted-foreground" />
                    <span>Settings</span>
                  </Link>

                  <Link
                    to="/security"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    <span>Security</span>
                  </Link>

                  {/* Theme Submenu */}
                  <div className="relative">
                    <button
                      onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        {theme === 'dark' ? (
                          <Moon className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Sun className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span>Theme</span>
                      </div>
                      <span className="text-xs text-muted-foreground capitalize">{theme}</span>
                    </button>
                    
                    <AnimatePresence>
                      {themeMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="ml-4 overflow-hidden"
                        >
                          {[
                            { id: 'light', label: 'Light', icon: Sun },
                            { id: 'dark', label: 'Dark', icon: Moon },
                          ].map((option) => (
                            <button
                              key={option.id}
                              onClick={() => handleThemeChange(option.id as 'light' | 'dark')}
                              className={cn(
                                "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors",
                                theme === option.id ? "bg-primary/10 text-primary" : "hover:bg-muted"
                              )}
                            >
                              <option.icon className="h-4 w-4" />
                              <span className="text-sm">{option.label}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="border-t border-border my-2" />

                  <Link
                    to="/support"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <HelpCircle className="h-4 w-4 text-muted-foreground" />
                    <span>Support</span>
                  </Link>

                  <Link
                    to="/faq"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-muted transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <span>FAQs</span>
                  </Link>

                  <div className="border-t border-border my-2" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
