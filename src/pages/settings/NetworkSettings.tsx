import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Check, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const defaultNetworks = [
  { id: 'ethereum', name: 'Ethereum Mainnet', icon: '⟠', color: 'text-blue-400', chainId: 1, enabled: true },
  { id: 'polygon', name: 'Polygon', icon: '⬡', color: 'text-purple-400', chainId: 137, enabled: true },
  { id: 'bsc', name: 'BNB Smart Chain', icon: '◈', color: 'text-yellow-400', chainId: 56, enabled: true },
  { id: 'arbitrum', name: 'Arbitrum One', icon: '△', color: 'text-blue-300', chainId: 42161, enabled: true },
  { id: 'optimism', name: 'Optimism', icon: '○', color: 'text-red-400', chainId: 10, enabled: false },
  { id: 'solana', name: 'Solana', icon: '◎', color: 'text-teal-400', chainId: 0, enabled: false },
];

const NetworkSettings: React.FC = () => {
  const [selectedNetwork, setSelectedNetwork] = useState('ethereum');
  const [networks, setNetworks] = useState(defaultNetworks);

  const toggleNetwork = (id: string) => {
    setNetworks(networks.map(n => 
      n.id === id ? { ...n, enabled: !n.enabled } : n
    ));
  };

  return (
    <div className="space-y-6">
      {/* Default Network */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Globe className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Default Network</h2>
        </div>
        
        <div className="grid gap-3">
          {networks.filter(n => n.enabled).map((network) => (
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
                <div className="text-left">
                  <span className="font-medium">{network.name}</span>
                  <p className="text-xs text-muted-foreground">Chain ID: {network.chainId}</p>
                </div>
              </div>
              {selectedNetwork === network.id && (
                <Check className="h-5 w-5 text-primary" />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Network Toggles */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Available Networks</h2>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Custom
          </Button>
        </div>
        
        <div className="space-y-3">
          {networks.map((network) => (
            <div
              key={network.id}
              className="flex items-center justify-between p-4 rounded-xl border border-border"
            >
              <div className="flex items-center gap-3">
                <span className={`text-2xl ${network.color}`}>{network.icon}</span>
                <div>
                  <p className="font-medium">{network.name}</p>
                  <p className="text-xs text-muted-foreground">Chain ID: {network.chainId}</p>
                </div>
              </div>
              
              <button
                onClick={() => toggleNetwork(network.id)}
                className={`w-12 h-6 rounded-full transition-colors duration-300 relative ${
                  network.enabled ? 'bg-primary' : 'bg-muted'
                }`}
              >
                <motion.div
                  className="absolute top-1 w-4 h-4 rounded-full bg-white"
                  animate={{ left: network.enabled ? 28 : 4 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default NetworkSettings;
