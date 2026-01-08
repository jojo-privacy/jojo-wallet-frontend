import React from 'react';
import { motion } from 'framer-motion';
import { Users, Plus, Copy, Check, MoreVertical, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const mockAccounts = [
  { id: '1', name: 'Main Wallet', address: '0x742d35Cc6634C0532925a3b844Bc9e7595f35Cc1', balance: '$12,451.80', isActive: true },
  { id: '2', name: 'Trading', address: '0x892a71Fa6634C0532925a3b844Bc9e7595f71Fa2', balance: '$2,340.50', isActive: false },
  { id: '3', name: 'NFT Vault', address: '0x123b35Cc6634C0532925a3b844Bc9e7595f35Ab3', balance: '$890.00', isActive: false },
];

const AccountsSettings: React.FC = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [copied, setCopied] = React.useState<string | null>(null);

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(address);
    toast({ title: 'Address copied!' });
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Accounts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Your Accounts</h2>
          </div>
          <Button variant="neon" size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Add Account
          </Button>
        </div>
        
        <div className="space-y-4">
          {mockAccounts.map((account, index) => (
            <motion.div
              key={account.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                account.isActive 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                  account.isActive 
                    ? 'bg-gradient-to-br from-primary to-accent' 
                    : 'bg-muted'
                }`}>
                  <Wallet className={`h-6 w-6 ${account.isActive ? 'text-primary-foreground' : 'text-muted-foreground'}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{account.name}</p>
                    {account.isActive && (
                      <span className="px-2 py-0.5 rounded-full text-xs bg-primary/20 text-primary">Active</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <code className="text-xs text-muted-foreground font-mono">
                      {account.address.slice(0, 10)}...{account.address.slice(-8)}
                    </code>
                    <button onClick={() => copyAddress(account.address)}>
                      {copied === account.address ? (
                        <Check className="h-3 w-3 text-neon-green" />
                      ) : (
                        <Copy className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-semibold">{account.balance}</p>
                  <p className="text-xs text-muted-foreground">
                    {account.isActive ? 'Connected' : 'Disconnected'}
                  </p>
                </div>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Import Account */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 border-dashed border-2"
      >
        <div className="text-center py-6">
          <Wallet className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
          <h3 className="text-lg font-semibold mb-2">Import Account</h3>
          <p className="text-muted-foreground mb-4">
            Import an existing wallet using recovery phrase or private key
          </p>
          <Button variant="outline">Import Wallet</Button>
        </div>
      </motion.div>
    </div>
  );
};

export default AccountsSettings;
