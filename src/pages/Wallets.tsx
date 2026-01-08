import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Copy, ExternalLink, MoreVertical, Wallet, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

// Mock wallets data
const wallets = [
  { 
    id: '1', 
    name: 'Main Wallet', 
    address: '0x742d35Cc6634C0532925a3b844Bc9e7595f35Cc1',
    balance: '$12,451.80',
    networks: ['Ethereum', 'Polygon', 'Arbitrum'],
    isDefault: true
  },
  { 
    id: '2', 
    name: 'Trading Wallet', 
    address: '0x892a71Fa6634C0532925a3b844Bc9e7595f71Fa2',
    balance: '$2,340.50',
    networks: ['Ethereum', 'BSC'],
    isDefault: false
  },
  { 
    id: '3', 
    name: 'NFT Vault', 
    address: '0x123b35Cc6634C0532925a3b844Bc9e7595f35Ab3',
    balance: '$890.00',
    networks: ['Ethereum'],
    isDefault: false
  },
];

const Wallets: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(address);
    toast({
      title: 'Address Copied',
      description: 'Wallet address copied to clipboard.'
    });
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold mb-1">Wallets</h1>
          <p className="text-muted-foreground">
            Manage your wallets and addresses
          </p>
        </div>
        
        <Button variant="neon">
          <Plus className="h-4 w-4 mr-2" />
          Add Wallet
        </Button>
      </motion.div>

      {/* Wallets Grid */}
      <div className="grid gap-6">
        {wallets.map((wallet, index) => (
          <motion.div
            key={wallet.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card-hover p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.3)]">
                  <Wallet className="h-7 w-7 text-primary-foreground" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-semibold">{wallet.name}</h3>
                    {wallet.isDefault && (
                      <span className="px-2 py-0.5 rounded-full text-xs bg-primary/20 text-primary">
                        Default
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="text-sm text-muted-foreground font-mono">
                      {wallet.address.slice(0, 10)}...{wallet.address.slice(-8)}
                    </code>
                    <button
                      onClick={() => copyAddress(wallet.address)}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {copied === wallet.address ? (
                        <Check className="h-4 w-4 text-neon-green" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                    <a
                      href={`https://etherscan.io/address/${wallet.address}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="text-right mr-4">
                  <p className="text-sm text-muted-foreground">Balance</p>
                  <p className="text-xl font-bold">{wallet.balance}</p>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Networks */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground">Networks:</span>
              {wallet.networks.map((network) => (
                <span
                  key={network}
                  className="px-3 py-1 rounded-full text-xs bg-muted text-muted-foreground"
                >
                  {network}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 mt-6 pt-6 border-t border-border">
              <Button variant="glass" size="sm" className="flex-1">
                Send
              </Button>
              <Button variant="glass" size="sm" className="flex-1">
                Receive
              </Button>
              <Button variant="glass" size="sm" className="flex-1">
                Swap
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Import Wallet */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-8 text-center border-dashed border-2"
      >
        <Wallet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
        <h3 className="text-lg font-semibold mb-2">Import Existing Wallet</h3>
        <p className="text-muted-foreground mb-4">
          Import a wallet using your recovery phrase or private key
        </p>
        <Button variant="outline">
          Import Wallet
        </Button>
      </motion.div>
    </div>
  );
};

export default Wallets;
