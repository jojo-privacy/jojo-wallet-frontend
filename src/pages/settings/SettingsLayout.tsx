import React from 'react';
import { Link, Outlet, useLocation, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, Globe, Bell, Palette, Users, Shield, Info, ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

const settingsTabs = [
  { id: 'general', label: 'General', icon: Palette, path: '/settings' },
  { id: 'network', label: 'Network', icon: Globe, path: '/settings/network' },
  { id: 'accounts', label: 'Accounts', icon: Users, path: '/settings/accounts' },
  { id: 'notifications', label: 'Notifications', icon: Bell, path: '/settings/notifications' },
  { id: 'about', label: 'About & Privacy', icon: Info, path: '/settings/about' },
];

const SettingsLayout: React.FC = () => {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === '/settings') {
      return location.pathname === '/settings';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">
          Customize your wallet experience
        </p>
      </motion.div>

      {/* Settings Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-wrap gap-2"
      >
        {settingsTabs.map((tab) => (
          <Link key={tab.id} to={tab.path}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                isActive(tab.path)
                  ? 'bg-primary text-primary-foreground shadow-[0_0_15px_hsl(var(--neon-cyan)/0.3)]'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </motion.button>
          </Link>
        ))}
      </motion.div>

      {/* Content */}
      <Outlet />
    </div>
  );
};

export default SettingsLayout;
