import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Compass, TrendingUp, TrendingDown, ArrowRight, Star, 
  Coins, Globe, Image, Gamepad2, Network, ExternalLink
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const discoverCategories = [
  { name: 'Tokens', icon: Coins, count: 156, color: 'from-blue-500/20 to-cyan-500/20', path: '/discover/tokens' },
  { name: 'Sites', icon: Globe, count: 89, color: 'from-green-500/20 to-emerald-500/20', path: '/discover/sites' },
  { name: 'NFTs', icon: Image, count: 234, color: 'from-purple-500/20 to-pink-500/20', path: '/discover/nfts' },
  { name: 'Games', icon: Gamepad2, count: 67, color: 'from-orange-500/20 to-yellow-500/20', path: '/discover/games' },
  { name: 'Networks', icon: Network, count: 12, color: 'from-cyan-500/20 to-blue-500/20', path: '/discover/networks' },
];

const featuredPartners = [
  { 
    name: 'Everstake', 
    description: 'Earn up to 9% on SOL & ETH',
    logo: '🏔️',
    apy: '9%',
    tokens: ['SOL', 'ETH']
  },
  { 
    name: 'Figment', 
    description: 'Get up to 8% staking rewards on SOL',
    logo: '⚡',
    apy: '8%',
    tokens: ['SOL']
  },
  { 
    name: 'MetaLend', 
    description: 'Earn 10%+ with MetaMask Card (AAVE & Morpho)',
    logo: '💳',
    apy: '10%+',
    tokens: ['AAVE', 'Morpho']
  },
  { 
    name: 'Turtle', 
    description: 'Earn 10–30%+ APR across 50+ protocols',
    logo: '🐢',
    apy: '10-30%',
    tokens: ['Multi']
  },
];

const trendingNetworks = [
  { name: 'Ethereum', logo: '⟠', price: '$1,855.42', change: 5.2, marketCap: '$223B', age: '8 years' },
  { name: 'Solana', logo: '◎', price: '$40.12', change: 12.8, marketCap: '$17B', age: '4 years' },
  { name: 'Polygon', logo: '⬡', price: '$0.70', change: -2.1, marketCap: '$6.5B', age: '3 years' },
  { name: 'Arbitrum', logo: '🔷', price: '$1.12', change: 8.4, marketCap: '$3.8B', age: '2 years' },
  { name: 'Linea', logo: '📈', price: '$0.45', change: 15.3, marketCap: '$890M', age: '1 year' },
  { name: 'Sei', logo: '🌊', price: '$0.38', change: -1.5, marketCap: '$1.2B', age: '1 year' },
];

const tabs = ['Popular', 'Trending', 'Gainers', 'Losers'];

const Discover: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Popular');

  const filteredNetworks = React.useMemo(() => {
    switch (activeTab) {
      case 'Trending':
        return [...trendingNetworks].sort((a, b) => Math.abs(b.change) - Math.abs(a.change));
      case 'Gainers':
        return trendingNetworks.filter(n => n.change > 0).sort((a, b) => b.change - a.change);
      case 'Losers':
        return trendingNetworks.filter(n => n.change < 0).sort((a, b) => a.change - b.change);
      default:
        return trendingNetworks;
    }
  }, [activeTab]);

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">Discover</h1>
        <p className="text-muted-foreground">
          Explore DApps, tokens, and opportunities across Web3
        </p>
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 md:grid-cols-5 gap-4"
      >
        {discoverCategories.map((category, index) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
          >
            <Link to={category.path}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`glass-card-hover p-6 text-center bg-gradient-to-br ${category.color}`}
              >
                <category.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count} items</p>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* Featured Partners */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Star className="h-6 w-6 text-yellow-500" />
            <h2 className="text-xl font-semibold">Featured Partners</h2>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featuredPartners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/30 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-2xl">
                  {partner.logo}
                </div>
                <div>
                  <h3 className="font-semibold">{partner.name}</h3>
                  <span className="text-sm text-neon-green font-medium">Up to {partner.apy} APY</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{partner.description}</p>
              <div className="flex gap-2">
                {partner.tokens.map(token => (
                  <span key={token} className="px-2 py-1 bg-muted rounded text-xs font-medium">
                    {token}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Trending Networks Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-semibold">Trending Networks</h2>
          </div>
          <Link to="/discover/networks">
            <Button variant="ghost" size="sm">
              View All
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-border pb-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                activeTab === tab 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted text-muted-foreground"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-muted-foreground border-b border-border">
                <th className="pb-3 font-medium">Network</th>
                <th className="pb-3 font-medium">Price</th>
                <th className="pb-3 font-medium">24h Change</th>
                <th className="pb-3 font-medium hidden md:table-cell">Market Cap</th>
                <th className="pb-3 font-medium hidden lg:table-cell">Age</th>
                <th className="pb-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {filteredNetworks.map((network, index) => (
                <motion.tr
                  key={network.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.03 }}
                  className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-lg">
                        {network.logo}
                      </div>
                      <span className="font-medium">{network.name}</span>
                    </div>
                  </td>
                  <td className="py-4 font-medium">{network.price}</td>
                  <td className="py-4">
                    <span className={cn(
                      "flex items-center gap-1 font-medium",
                      network.change >= 0 ? "text-neon-green" : "text-destructive"
                    )}>
                      {network.change >= 0 ? (
                        <TrendingUp className="h-4 w-4" />
                      ) : (
                        <TrendingDown className="h-4 w-4" />
                      )}
                      {Math.abs(network.change)}%
                    </span>
                  </td>
                  <td className="py-4 hidden md:table-cell text-muted-foreground">
                    {network.marketCap}
                  </td>
                  <td className="py-4 hidden lg:table-cell text-muted-foreground">
                    {network.age}
                  </td>
                  <td className="py-4">
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Promotions with functional buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid md:grid-cols-2 gap-6"
      >
        <div className="glass-card p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">Stake ETH</h3>
            <p className="text-muted-foreground mb-4">
              Earn up to 5% APY by staking your Ethereum
            </p>
            <Button variant="neon" size="sm" onClick={() => navigate('/stake')}>
              Start Staking
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
        
        <div className="glass-card p-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-neon-pink/10" />
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-2">NFT Drops</h3>
            <p className="text-muted-foreground mb-4">
              Discover upcoming NFT launches and exclusive drops
            </p>
            <Button variant="secondary" size="sm" onClick={() => navigate('/discover/nfts')}>
              Explore NFTs
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Discover;
