import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, ArrowUpRight, ArrowDownRight, RefreshCw, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Mock transactions data
const transactions = [
  { 
    id: '1',
    type: 'send',
    asset: 'ETH',
    amount: 0.5,
    value: '$927.50',
    from: '0x742d...35Cc',
    to: '0x892a...71Fa',
    status: 'completed',
    hash: '0x123...abc',
    time: '2 hours ago',
    network: 'Ethereum'
  },
  { 
    id: '2',
    type: 'receive',
    asset: 'USDC',
    amount: 1500,
    value: '$1,500.00',
    from: '0xabc...123',
    to: '0x742d...35Cc',
    status: 'completed',
    hash: '0x456...def',
    time: '5 hours ago',
    network: 'Polygon'
  },
  { 
    id: '3',
    type: 'swap',
    asset: 'ETH → USDC',
    amount: 0.25,
    value: '$463.75',
    from: '0x742d...35Cc',
    to: '0x742d...35Cc',
    status: 'completed',
    hash: '0x789...ghi',
    time: '1 day ago',
    network: 'Ethereum'
  },
  { 
    id: '4',
    type: 'send',
    asset: 'SOL',
    amount: 10,
    value: '$400.00',
    from: '0x742d...35Cc',
    to: '0x123b...Ab3',
    status: 'pending',
    hash: '0xabc...jkl',
    time: '2 days ago',
    network: 'Solana'
  },
  { 
    id: '5',
    type: 'receive',
    asset: 'MATIC',
    amount: 500,
    value: '$350.00',
    from: '0xdef...456',
    to: '0x742d...35Cc',
    status: 'completed',
    hash: '0xdef...mno',
    time: '3 days ago',
    network: 'Polygon'
  },
];

const networks = ['All Networks', 'Ethereum', 'Polygon', 'Solana', 'BSC', 'Arbitrum'];
const types = ['All Types', 'Send', 'Receive', 'Swap'];

const Transactions: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNetwork, setSelectedNetwork] = useState('All Networks');
  const [selectedType, setSelectedType] = useState('All Types');

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.asset.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.hash.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesNetwork = selectedNetwork === 'All Networks' || tx.network === selectedNetwork;
    const matchesType = selectedType === 'All Types' || tx.type === selectedType.toLowerCase();
    return matchesSearch && matchesNetwork && matchesType;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">Transactions</h1>
        <p className="text-muted-foreground">
          View and track all your transaction history
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by asset or hash..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-3">
          <select
            value={selectedNetwork}
            onChange={(e) => setSelectedNetwork(e.target.value)}
            className="h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {networks.map((network) => (
              <option key={network} value={network}>{network}</option>
            ))}
          </select>
          
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {types.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Transactions List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 font-medium text-muted-foreground">Type</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Asset</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Amount</th>
                <th className="text-left p-4 font-medium text-muted-foreground">From/To</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Network</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Status</th>
                <th className="text-left p-4 font-medium text-muted-foreground">Time</th>
                <th className="text-right p-4 font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx, index) => (
                <motion.tr
                  key={tx.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="p-4">
                    <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                      tx.type === 'receive' ? 'bg-neon-green/20 text-neon-green' :
                      tx.type === 'send' ? 'bg-destructive/20 text-destructive' :
                      'bg-primary/20 text-primary'
                    }`}>
                      {tx.type === 'receive' ? <ArrowDownRight className="h-5 w-5" /> :
                       tx.type === 'send' ? <ArrowUpRight className="h-5 w-5" /> :
                       <RefreshCw className="h-5 w-5" />}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-medium">{tx.asset}</span>
                  </td>
                  <td className="p-4">
                    <div>
                      <p className="font-medium">
                        {tx.type === 'send' ? '-' : '+'}{tx.amount}
                      </p>
                      <p className="text-sm text-muted-foreground">{tx.value}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <code className="text-sm text-muted-foreground font-mono">
                      {tx.type === 'send' ? tx.to : tx.from}
                    </code>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-muted text-muted-foreground">
                      {tx.network}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      tx.status === 'completed' 
                        ? 'bg-neon-green/20 text-neon-green' 
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground">{tx.time}</span>
                  </td>
                  <td className="p-4 text-right">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-muted-foreground">No transactions found</p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Transactions;
