import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CreditCard, 
  Landmark, 
  RefreshCw, 
  ArrowLeftRight, 
  Send, 
  Download,
  Coins,
  ArrowRight,
  ArrowUpDown
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface MoveCryptoPageProps {
  type: 'buy' | 'sell' | 'swap' | 'bridge' | 'send' | 'receive' | 'stake';
}

const pageConfig = {
  buy: { title: 'Buy Crypto', icon: CreditCard, color: 'from-neon-green/20 to-primary/20' },
  sell: { title: 'Sell Crypto', icon: Landmark, color: 'from-primary/20 to-accent/20' },
  swap: { title: 'Swap Tokens', icon: RefreshCw, color: 'from-accent/20 to-neon-pink/20' },
  bridge: { title: 'Bridge Assets', icon: ArrowLeftRight, color: 'from-neon-pink/20 to-primary/20' },
  send: { title: 'Send Crypto', icon: Send, color: 'from-primary/20 to-neon-green/20' },
  receive: { title: 'Receive Crypto', icon: Download, color: 'from-neon-green/20 to-accent/20' },
  stake: { title: 'Stake Assets', icon: Coins, color: 'from-accent/20 to-neon-green/20' },
};

const tokens = ['ETH', 'BTC', 'USDC', 'SOL', 'MATIC'];

const MoveCryptoPage: React.FC<MoveCryptoPageProps> = ({ type }) => {
  const config = pageConfig[type];
  const IconComponent = config.icon;

  // State for swap functionality
  const [fromToken, setFromToken] = useState('ETH');
  const [toToken, setToToken] = useState('USDC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');

  // Handle swap button click - swap the tokens
  const handleSwapTokens = () => {
    const tempToken = fromToken;
    const tempAmount = fromAmount;
    setFromToken(toToken);
    setToToken(tempToken);
    setFromAmount(toAmount);
    setToAmount(tempAmount);
  };

  // Custom input component without increment/decrement arrows
  const AmountInput: React.FC<{
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    className?: string;
  }> = ({ value, onChange, placeholder = "0.00", disabled = false, className }) => (
    <input
      type="text"
      inputMode="decimal"
      value={value}
      onChange={(e) => {
        // Only allow numbers and decimal point
        const val = e.target.value;
        if (val === '' || /^\d*\.?\d*$/.test(val)) {
          onChange(val);
        }
      }}
      placeholder={placeholder}
      disabled={disabled}
      className={cn(
        "flex h-11 w-full rounded-lg border border-border bg-card/60 backdrop-blur-sm px-4 py-2 text-sm",
        "placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/50",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "hover:border-primary/30 transition-all duration-300",
        className
      )}
    />
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">{config.title}</h1>
        <p className="text-muted-foreground">
          {type === 'buy' && 'Purchase cryptocurrency with fiat currency'}
          {type === 'sell' && 'Convert your crypto to fiat currency'}
          {type === 'swap' && 'Exchange one token for another'}
          {type === 'bridge' && 'Transfer assets between networks'}
          {type === 'send' && 'Send crypto to another wallet'}
          {type === 'receive' && 'Receive crypto from another wallet'}
          {type === 'stake' && 'Earn rewards by staking your assets'}
        </p>
      </motion.div>

      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`glass-card p-8 relative overflow-hidden`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${config.color}`} />
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_30px_hsl(var(--neon-cyan)/0.3)]">
              <IconComponent className="h-8 w-8 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{config.title}</h2>
              <p className="text-muted-foreground">Quick and secure transactions</p>
            </div>
          </div>

          {/* Form based on type */}
          <div className="space-y-6">
            {(type === 'buy' || type === 'sell') && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount (USD)</label>
                  <AmountInput value="" onChange={() => {}} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Cryptocurrency</label>
                  <select className="w-full h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground">
                    <option value="ETH">Ethereum (ETH)</option>
                    <option value="BTC">Bitcoin (BTC)</option>
                    <option value="SOL">Solana (SOL)</option>
                    <option value="USDC">USD Coin (USDC)</option>
                  </select>
                </div>
              </>
            )}

            {type === 'swap' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">From</label>
                  <div className="flex gap-3">
                    <AmountInput 
                      value={fromAmount} 
                      onChange={setFromAmount}
                      className="flex-1"
                    />
                    <select 
                      value={fromToken}
                      onChange={(e) => setFromToken(e.target.value)}
                      className="w-32 h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground"
                    >
                      {tokens.map(token => (
                        <option key={token} value={token}>{token}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                {/* Swap Button */}
                <div className="flex justify-center">
                  <motion.button
                    onClick={handleSwapTokens}
                    whileHover={{ scale: 1.1, rotate: 180 }}
                    whileTap={{ scale: 0.9 }}
                    className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)] cursor-pointer transition-shadow hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.6)]"
                  >
                    <ArrowUpDown className="h-5 w-5 text-primary-foreground" />
                  </motion.button>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">To</label>
                  <div className="flex gap-3">
                    <AmountInput 
                      value={toAmount} 
                      onChange={setToAmount}
                      className="flex-1"
                    />
                    <select 
                      value={toToken}
                      onChange={(e) => setToToken(e.target.value)}
                      className="w-32 h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground"
                    >
                      {tokens.map(token => (
                        <option key={token} value={token}>{token}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            )}

            {type === 'send' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Recipient Address</label>
                  <input 
                    type="text" 
                    placeholder="0x..."
                    className="flex h-11 w-full rounded-lg border border-border bg-card/60 backdrop-blur-sm px-4 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:border-primary/50 hover:border-primary/30 transition-all duration-300"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount</label>
                  <div className="flex gap-3">
                    <AmountInput value="" onChange={() => {}} className="flex-1" />
                    <select className="w-32 h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground">
                      <option>ETH</option>
                      <option>USDC</option>
                      <option>SOL</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {type === 'receive' && (
              <div className="text-center py-8">
                <div className="h-48 w-48 mx-auto mb-6 rounded-2xl bg-white p-4">
                  <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiIvPjxnIGZpbGw9IiMwMDAiPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIi8+PC9nPjwvc3ZnPg==')] bg-contain" />
                </div>
                <p className="text-muted-foreground mb-2">Your Wallet Address</p>
                <code className="text-sm bg-muted px-4 py-2 rounded-lg">0x742d35Cc6634C0532925a3b844Bc9e7595f35Cc1</code>
              </div>
            )}

            {type === 'bridge' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">From Network</label>
                  <select className="w-full h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground">
                    <option>Ethereum</option>
                    <option>Polygon</option>
                    <option>Arbitrum</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">To Network</label>
                  <select className="w-full h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground">
                    <option>Polygon</option>
                    <option>Ethereum</option>
                    <option>Arbitrum</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount</label>
                  <AmountInput value="" onChange={() => {}} />
                </div>
              </>
            )}

            {type === 'stake' && (
              <>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Asset to Stake</label>
                  <select className="w-full h-11 px-4 rounded-lg border border-border bg-card/60 backdrop-blur-sm text-foreground">
                    <option>Ethereum (ETH) - 4.5% APY</option>
                    <option>Solana (SOL) - 6.2% APY</option>
                    <option>Polygon (MATIC) - 5.1% APY</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Amount</label>
                  <AmountInput value="" onChange={() => {}} />
                </div>
                <div className="p-4 rounded-xl bg-neon-green/10 border border-neon-green/20">
                  <p className="text-sm text-neon-green">
                    Estimated Annual Rewards: 0.045 ETH (~$83.50)
                  </p>
                </div>
              </>
            )}

            {type !== 'receive' && (
              <Button variant="neon" size="lg" className="w-full">
                {type === 'buy' && 'Buy Now'}
                {type === 'sell' && 'Sell Now'}
                {type === 'swap' && 'Swap Tokens'}
                {type === 'bridge' && 'Bridge Assets'}
                {type === 'send' && 'Send Now'}
                {type === 'stake' && 'Stake Now'}
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default MoveCryptoPage;
