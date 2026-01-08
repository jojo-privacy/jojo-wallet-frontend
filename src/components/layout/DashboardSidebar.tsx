import React, { useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Wallet,
  ArrowLeftRight,
  Activity,
  ChevronRight,
  ChevronLeft,
  Send,
  Download,
  CreditCard,
  RefreshCw,
  Landmark,
  Coins,
  X,
  Compass,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useSidebar } from '@/contexts/SidebarContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const mainNavItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/wallets', label: 'Wallets', icon: Wallet },
  { path: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { path: '/activity', label: 'Activity', icon: Activity },
  { path: '/discover', label: 'Discover', icon: Compass },
];

const moveCryptoItems = [
  { path: '/buy', label: 'Buy', icon: CreditCard },
  { path: '/sell', label: 'Sell', icon: Landmark },
  { path: '/swap', label: 'Swap', icon: RefreshCw },
  { path: '/bridge', label: 'Bridge', icon: ArrowLeftRight },
  { path: '/send', label: 'Send', icon: Send },
  { path: '/receive', label: 'Receive', icon: Download },
  { path: '/stake', label: 'Stake', icon: Coins },
];

export const DashboardSidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isCollapsed, toggleCollapsed, moveCryptoOpen, setMoveCryptoOpen } = useSidebar();

  const isActive = (path: string) => location.pathname === path;
  const isMoveCryptoActive = moveCryptoItems.some(item => location.pathname === item.path);

  // Auto-close Move Crypto panel when navigating away from Move Crypto pages
  useEffect(() => {
    if (!isMoveCryptoActive && moveCryptoOpen) {
      setMoveCryptoOpen(false);
    }
  }, [location.pathname, isMoveCryptoActive]);

  // Auto-close sidebar on mobile when navigating
  useEffect(() => {
    onClose();
  }, [location.pathname]);

  const handleNavClick = () => {
    onClose();
  };

  const handleMoveCryptoClick = () => {
    if (!moveCryptoOpen) {
      setMoveCryptoOpen(true);
      // Navigate to Buy by default when opening
      navigate('/buy');
    } else {
      setMoveCryptoOpen(false);
    }
  };

  const handleMoveCryptoItemClick = (path: string) => {
    navigate(path);
    onClose();
    // Keep the Move Crypto panel open
  };

  const NavItem: React.FC<{ item: typeof mainNavItems[0] }> = ({ item }) => (
    <NavLink to={item.path} onClick={handleNavClick}>
      <motion.div
        className={cn(
          'sidebar-item',
          isActive(item.path) && 'sidebar-item-active',
          isCollapsed && 'justify-center px-2'
        )}
        whileHover={{ x: isCollapsed ? 0 : 4 }}
        whileTap={{ scale: 0.98 }}
        title={isCollapsed ? item.label : undefined}
      >
        <item.icon className="h-5 w-5 flex-shrink-0" />
        {!isCollapsed && <span>{item.label}</span>}
      </motion.div>
    </NavLink>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Main Sidebar - Fixed position */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-screen',
          'bg-card/95 dark:bg-sidebar backdrop-blur-xl',
          'border-r border-border dark:border-sidebar-border',
          'flex flex-col transition-all duration-300 ease-in-out',
          'lg:translate-x-0',
          isOpen ? 'translate-x-0' : '-translate-x-full',
          isCollapsed ? 'w-[70px]' : 'w-[260px]'
        )}
      >
        {/* Logo & Mobile Close - h-16 to match navbar */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-border dark:border-sidebar-border">
          <NavLink 
            to="/" 
            className={cn(
              "flex items-center gap-3 group",
              isCollapsed && "justify-center"
            )} 
            onClick={handleNavClick}
          >
            <motion.div 
              className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)]"
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px hsl(var(--neon-cyan)/0.6)' }}
              transition={{ duration: 0.2 }}
            >
              <Wallet className="h-5 w-5 text-primary-foreground" />
            </motion.div>
            {!isCollapsed && (
              <motion.span 
                className="text-xl font-bold gradient-text"
                whileHover={{ scale: 1.02 }}
              >
                Jojo Wallet
              </motion.span>
            )}
          </NavLink>
          
          {/* Mobile close button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Collapse Toggle Row - between logo and menu items */}
        <div className="hidden lg:flex items-center justify-end px-3 py-2 border-b border-border dark:border-sidebar-border">
          <motion.button
            onClick={toggleCollapsed}
            className={cn(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg',
              'text-muted-foreground hover:text-foreground',
              'hover:bg-muted dark:hover:bg-sidebar-accent',
              'transition-all duration-200'
            )}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <motion.div
              animate={{ rotate: isCollapsed ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronLeft className="h-4 w-4" />
            </motion.div>
            {!isCollapsed && (
              <span className="text-xs font-medium">Collapse</span>
            )}
          </motion.button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <div className="space-y-1">
            {mainNavItems.map((item) => (
              <NavItem key={item.path} item={item} />
            ))}
          </div>

          {/* Move Crypto Section */}
          <div className="mt-4">
            <button
              onClick={handleMoveCryptoClick}
              className={cn(
                'w-full sidebar-item justify-between',
                (isMoveCryptoActive || moveCryptoOpen) && 'sidebar-item-active',
                isCollapsed && 'justify-center px-2'
              )}
              title={isCollapsed ? 'Move Crypto' : undefined}
            >
              <div className="flex items-center gap-3">
                <Send className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && <span>Move Crypto</span>}
              </div>
              {!isCollapsed && (
                <motion.div
                  animate={{ rotate: moveCryptoOpen ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.div>
              )}
            </button>
          </div>
        </nav>

        {/* Terms of Use */}
        <div className="p-3 border-t border-border dark:border-sidebar-border">
          <NavLink to="/terms" onClick={handleNavClick}>
            <motion.div
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm',
                'text-muted-foreground hover:text-foreground transition-colors',
                isCollapsed && 'justify-center px-2'
              )}
              whileHover={{ x: isCollapsed ? 0 : 4 }}
              title={isCollapsed ? 'Terms of Use' : undefined}
            >
              <FileText className="h-4 w-4 flex-shrink-0" />
              {!isCollapsed && <span>Terms of Use</span>}
            </motion.div>
          </NavLink>
        </div>
      </aside>

      {/* Move Crypto Mini Sidebar */}
      <AnimatePresence>
        {moveCryptoOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[55] lg:hidden"
              onClick={() => setMoveCryptoOpen(false)}
            />
            
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className={cn(
                'fixed top-0 h-screen w-[180px] z-[56]',
                'bg-card/95 dark:bg-sidebar/95 backdrop-blur-xl',
                'border-r border-border dark:border-sidebar-border',
                'shadow-[0_0_30px_hsl(var(--neon-purple)/0.3)]',
                isCollapsed ? 'left-[70px]' : 'left-[260px]',
                !isOpen && 'lg:left-[260px]',
                !isOpen && isCollapsed && 'lg:left-[70px]'
              )}
            >
              {/* Header matching navbar height */}
              <div className="h-16 p-4 border-b border-border dark:border-sidebar-border flex items-center justify-between">
                <h3 className="font-semibold text-sm">Move Crypto</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => setMoveCryptoOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              
              <nav className="p-3 space-y-1">
                {moveCryptoItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => handleMoveCryptoItemClick(item.path)}
                      className="w-full"
                    >
                      <motion.div
                        className={cn(
                          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm',
                          'transition-all duration-200',
                          'hover:bg-muted dark:hover:bg-sidebar-accent',
                          'text-foreground/70 dark:text-sidebar-foreground/70',
                          'hover:text-foreground dark:hover:text-sidebar-foreground',
                          isActive(item.path) && 'bg-primary/10 text-primary border-l-2 border-primary'
                        )}
                        whileHover={{ x: 4 }}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </motion.div>
                    </button>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
