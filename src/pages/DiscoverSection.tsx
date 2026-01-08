import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Coins, Globe, Image, Gamepad2, Network, Star, ArrowLeft,
  Search, ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const discoverSections = {
  tokens: {
    title: 'Tokens',
    description: 'Explore and track trending tokens across all networks',
    icon: Coins,
    items: [
      { name: 'Ethereum', symbol: 'ETH', price: '$1,855.42', change: '+5.2%', positive: true },
      { name: 'Bitcoin', symbol: 'BTC', price: '$42,512.00', change: '+2.8%', positive: true },
      { name: 'Solana', symbol: 'SOL', price: '$40.12', change: '+12.8%', positive: true },
      { name: 'Polygon', symbol: 'MATIC', price: '$0.70', change: '-2.1%', positive: false },
      { name: 'Arbitrum', symbol: 'ARB', price: '$1.12', change: '+8.4%', positive: true },
      { name: 'Avalanche', symbol: 'AVAX', price: '$35.80', change: '+4.5%', positive: true },
    ]
  },
  sites: {
    title: 'Sites',
    description: 'Discover trusted DApps and Web3 services',
    icon: Globe,
    items: [
      { name: 'Uniswap', category: 'DEX', url: 'uniswap.org', rating: 4.9 },
      { name: 'Aave', category: 'Lending', url: 'aave.com', rating: 4.8 },
      { name: 'Compound', category: 'Lending', url: 'compound.finance', rating: 4.7 },
      { name: 'Curve', category: 'DEX', url: 'curve.fi', rating: 4.6 },
      { name: 'MakerDAO', category: 'Stablecoin', url: 'makerdao.com', rating: 4.8 },
      { name: 'SushiSwap', category: 'DEX', url: 'sushi.com', rating: 4.5 },
    ]
  },
  nfts: {
    title: 'NFTs',
    description: 'Browse NFT collections and marketplaces',
    icon: Image,
    items: [
      { name: 'Bored Ape Yacht Club', floor: '28.5 ETH', volume: '1,234 ETH', change: '+12%' },
      { name: 'CryptoPunks', floor: '52.0 ETH', volume: '890 ETH', change: '+5%' },
      { name: 'Azuki', floor: '8.2 ETH', volume: '567 ETH', change: '-3%' },
      { name: 'Doodles', floor: '4.5 ETH', volume: '234 ETH', change: '+8%' },
      { name: 'Clone X', floor: '3.8 ETH', volume: '456 ETH', change: '+15%' },
      { name: 'Moonbirds', floor: '2.1 ETH', volume: '123 ETH', change: '-2%' },
    ]
  },
  games: {
    title: 'Games',
    description: 'Play-to-earn and blockchain games',
    icon: Gamepad2,
    items: [
      { name: 'Axie Infinity', category: 'RPG', players: '2.5M', rating: 4.5 },
      { name: 'The Sandbox', category: 'Metaverse', players: '1.8M', rating: 4.6 },
      { name: 'Decentraland', category: 'Metaverse', players: '1.2M', rating: 4.4 },
      { name: 'Gods Unchained', category: 'Card Game', players: '890K', rating: 4.7 },
      { name: 'Illuvium', category: 'RPG', players: '650K', rating: 4.8 },
      { name: 'Star Atlas', category: 'Space', players: '450K', rating: 4.5 },
    ]
  },
  networks: {
    title: 'Networks',
    description: 'Explore supported blockchain networks',
    icon: Network,
    items: [
      { name: 'Ethereum', type: 'Layer 1', tvl: '$28.5B', txSpeed: '15 TPS' },
      { name: 'Polygon', type: 'Layer 2', tvl: '$1.2B', txSpeed: '7,000 TPS' },
      { name: 'Arbitrum', type: 'Layer 2', tvl: '$2.8B', txSpeed: '40,000 TPS' },
      { name: 'Optimism', type: 'Layer 2', tvl: '$890M', txSpeed: '2,000 TPS' },
      { name: 'Solana', type: 'Layer 1', tvl: '$1.5B', txSpeed: '65,000 TPS' },
      { name: 'Avalanche', type: 'Layer 1', tvl: '$1.1B', txSpeed: '4,500 TPS' },
    ]
  }
};

const DiscoverSection: React.FC = () => {
  const { section } = useParams<{ section: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');
  
  const data = section ? discoverSections[section as keyof typeof discoverSections] : null;

  if (!data) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Section not found</p>
        <Button variant="ghost" onClick={() => navigate('/discover')} className="mt-4">
          Back to Discover
        </Button>
      </div>
    );
  }

  const IconComponent = data.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Breadcrumb Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/discover')}
            className="h-9 w-9 rounded-lg hover:bg-muted"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex items-center gap-2 text-sm">
            <button
              onClick={() => navigate('/discover')}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Discover
            </button>
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium text-foreground">{data.title}</span>
          </div>
        </div>

        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <IconComponent className="h-5 w-5 text-primary" />
        </div>
      </motion.div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-4"
      >
        <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.2)]">
          <IconComponent className="h-7 w-7 text-primary" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{data.title}</h1>
          <p className="text-muted-foreground">{data.description}</p>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder={`Search ${data.title.toLowerCase()}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </motion.div>

      {/* Items Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="space-y-4">
          {data.items
            .filter((item: any) => 
              !searchQuery || 
              item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              item.symbol?.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((item: any, index: number) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + index * 0.05 }}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-all duration-200 cursor-pointer border border-transparent hover:border-primary/20"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center font-bold text-primary">
                  {item.symbol?.slice(0, 2) || item.name.slice(0, 2)}
                </div>
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {item.symbol || item.category || item.type}
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                {item.price && (
                  <>
                    <p className="font-semibold">{item.price}</p>
                    <p className={`text-sm ${item.positive ? 'text-neon-green' : 'text-destructive'}`}>
                      {item.change}
                    </p>
                  </>
                )}
                {item.floor && (
                  <>
                    <p className="font-semibold">Floor: {item.floor}</p>
                    <p className="text-sm text-muted-foreground">Vol: {item.volume}</p>
                  </>
                )}
                {item.rating && (
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-medium">{item.rating}</span>
                  </div>
                )}
                {item.tvl && (
                  <>
                    <p className="font-semibold">TVL: {item.tvl}</p>
                    <p className="text-sm text-muted-foreground">{item.txSpeed}</p>
                  </>
                )}
                {item.players && (
                  <p className="text-sm text-muted-foreground">{item.players} players</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default DiscoverSection;
