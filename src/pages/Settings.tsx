import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Globe, 
  Bell, 
  Palette,
  Moon,
  Sun,
  Monitor,
  ChevronRight,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/contexts/ThemeContext';

const networks = [
  { id: 'ethereum', name: 'Ethereum Mainnet', icon: '⟠', color: 'text-blue-400' },
  { id: 'polygon', name: 'Polygon', icon: '⬡', color: 'text-purple-400' },
  { id: 'bsc', name: 'BNB Smart Chain', icon: '◈', color: 'text-yellow-400' },
  { id: 'arbitrum', name: 'Arbitrum One', icon: '△', color: 'text-blue-300' },
  { id: 'optimism', name: 'Optimism', icon: '○', color: 'text-red-400' },
  { id: 'solana', name: 'Solana', icon: '◎', color: 'text-teal-400' },
];

const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [selectedNetwork, setSelectedNetwork] = useState('ethereum');
  const [notifications, setNotifications] = useState({
    transactions: true,
    priceAlerts: true,
    security: true,
    marketing: false
  });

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

      {/* Theme Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Palette className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Appearance</h2>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'light', label: 'Light', icon: Sun },
            { id: 'dark', label: 'Dark', icon: Moon },
            { id: 'system', label: 'System', icon: Monitor },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setTheme(option.id === 'system' ? 'dark' : option.id as 'light' | 'dark')}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                (option.id === 'system' ? false : theme === option.id)
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <option.icon className={`h-6 w-6 mx-auto mb-2 ${
                theme === option.id ? 'text-primary' : 'text-muted-foreground'
              }`} />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Network Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Globe className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Default Network</h2>
        </div>
        
        <div className="grid gap-3">
          {networks.map((network) => (
            <button
              key={network.id}
              onClick={() => setSelectedNetwork(network.id)}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                selectedNetwork === network.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-2xl ${network.color}`}>{network.icon}</span>
                <span className="font-medium">{network.name}</span>
              </div>
              {selectedNetwork === network.id && (
                <Check className="h-5 w-5 text-primary" />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Bell className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          {[
            { key: 'transactions', label: 'Transaction Updates', desc: 'Get notified when transactions complete' },
            { key: 'priceAlerts', label: 'Price Alerts', desc: 'Receive alerts for significant price changes' },
            { key: 'security', label: 'Security Alerts', desc: 'Important security notifications' },
            { key: 'marketing', label: 'Marketing', desc: 'News and promotional content' },
          ].map((item) => (
            <div
              key={item.key}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <button
                onClick={() => setNotifications(prev => ({
                  ...prev,
                  [item.key]: !prev[item.key as keyof typeof notifications]
                }))}
                className={`w-12 h-6 rounded-full transition-colors duration-300 relative ${
                  notifications[item.key as keyof typeof notifications]
                    ? 'bg-primary'
                    : 'bg-muted'
                }`}
              >
                <motion.div
                  className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  animate={{
                    left: notifications[item.key as keyof typeof notifications] ? 28 : 4
                  }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Advanced Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Advanced</h2>
        </div>
        
        <div className="space-y-2">
          {[
            'Currency Display',
            'Language',
            'Gas Price Settings',
            'Connected Apps',
            'Export Data',
          ].map((item) => (
            <button
              key={item}
              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <span className="font-medium">{item}</span>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;
