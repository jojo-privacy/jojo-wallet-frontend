import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity as ActivityIcon, 
  Fuel, 
  TrendingUp, 
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Shield
} from 'lucide-react';

// Mock gas prices
const gasPrices = {
  slow: { price: 15, time: '~10 min' },
  standard: { price: 25, time: '~3 min' },
  fast: { price: 45, time: '~30 sec' },
};

// Mock activity log
const activityLog = [
  { id: '1', action: 'Wallet Connected', details: 'Connected to Ethereum Mainnet', time: '2 min ago', type: 'info' },
  { id: '2', action: 'Transaction Sent', details: '0.5 ETH sent to 0x742d...35Cc', time: '1 hour ago', type: 'send' },
  { id: '3', action: 'NFT Received', details: 'Cosmic Dreamer #1234 received', time: '3 hours ago', type: 'receive' },
  { id: '4', action: 'Token Swap', details: 'Swapped 1000 USDC for 0.54 ETH', time: '5 hours ago', type: 'swap' },
  { id: '5', action: 'Security Alert', details: 'New device signed in', time: '1 day ago', type: 'security' },
  { id: '6', action: 'Staking Rewards', details: 'Claimed 0.02 ETH rewards', time: '2 days ago', type: 'receive' },
];

const Activity: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">Activity</h1>
        <p className="text-muted-foreground">
          Monitor your wallet activity and network status
        </p>
      </motion.div>

      {/* Gas Prices */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Fuel className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Gas Prices</h2>
          <span className="ml-auto text-sm text-muted-foreground">Ethereum Mainnet</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(gasPrices).map(([speed, data], index) => (
            <motion.div
              key={speed}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className={`p-4 rounded-xl border ${
                speed === 'standard' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border bg-muted/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="capitalize text-sm text-muted-foreground">{speed}</span>
                {speed === 'standard' && (
                  <span className="px-2 py-0.5 rounded-full text-xs bg-primary/20 text-primary">
                    Recommended
                  </span>
                )}
              </div>
              <div className="text-2xl font-bold mb-1">{data.price} Gwei</div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {data.time}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Activity Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <ActivityIcon className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Activity Log</h2>
        </div>
        
        <div className="space-y-4">
          {activityLog.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="flex items-start gap-4 p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                item.type === 'receive' ? 'bg-neon-green/20 text-neon-green' :
                item.type === 'send' ? 'bg-destructive/20 text-destructive' :
                item.type === 'swap' ? 'bg-primary/20 text-primary' :
                item.type === 'security' ? 'bg-yellow-500/20 text-yellow-500' :
                'bg-muted text-muted-foreground'
              }`}>
                {item.type === 'receive' ? <ArrowDownRight className="h-5 w-5" /> :
                 item.type === 'send' ? <ArrowUpRight className="h-5 w-5" /> :
                 item.type === 'swap' ? <RefreshCw className="h-5 w-5" /> :
                 item.type === 'security' ? <Shield className="h-5 w-5" /> :
                 <ActivityIcon className="h-5 w-5" />}
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="font-medium">{item.action}</p>
                <p className="text-sm text-muted-foreground truncate">{item.details}</p>
              </div>
              
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                {item.time}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Activity;
