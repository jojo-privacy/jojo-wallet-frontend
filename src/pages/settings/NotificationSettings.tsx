import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell } from 'lucide-react';

const notificationSettings = [
  { key: 'transactions', label: 'Transaction Updates', desc: 'Get notified when transactions complete' },
  { key: 'priceAlerts', label: 'Price Alerts', desc: 'Receive alerts for significant price changes' },
  { key: 'security', label: 'Security Alerts', desc: 'Important security notifications' },
  { key: 'staking', label: 'Staking Rewards', desc: 'Notifications about staking rewards' },
  { key: 'nfts', label: 'NFT Activity', desc: 'Updates on your NFT collection' },
  { key: 'marketing', label: 'Marketing', desc: 'News and promotional content' },
];

const NotificationSettings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    transactions: true,
    priceAlerts: true,
    security: true,
    staking: true,
    nfts: false,
    marketing: false,
  });

  const toggleNotification = (key: string) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key as keyof typeof notifications]
    }));
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Bell className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Notification Preferences</h2>
        </div>
        
        <div className="space-y-4">
          {notificationSettings.map((item, index) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <button
                onClick={() => toggleNotification(item.key)}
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
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default NotificationSettings;
