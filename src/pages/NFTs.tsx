import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, List, Search, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Mock NFT data
const nfts = [
  { id: '1', name: 'Cosmic Dreamer #1234', collection: 'Cosmic Dreamers', image: 'https://images.unsplash.com/photo-1634017839464-5c339afa5f7a?w=400&h=400&fit=crop', price: '2.5 ETH' },
  { id: '2', name: 'Neon Punk #567', collection: 'Neon Punks', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop', price: '1.2 ETH' },
  { id: '3', name: 'Digital Soul #89', collection: 'Digital Souls', image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&h=400&fit=crop', price: '0.8 ETH' },
  { id: '4', name: 'Abstract Wave #456', collection: 'Abstract Waves', image: 'https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=400&h=400&fit=crop', price: '3.1 ETH' },
  { id: '5', name: 'Cyber City #23', collection: 'Cyber Cities', image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=400&h=400&fit=crop', price: '1.8 ETH' },
  { id: '6', name: 'Meta Portrait #789', collection: 'Meta Portraits', image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=400&h=400&fit=crop', price: '0.5 ETH' },
];

const NFTs: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNFTs = nfts.filter(nft =>
    nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    nft.collection.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold mb-1">NFT Gallery</h1>
          <p className="text-muted-foreground">
            View and manage your NFT collection
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="glass-card p-1 flex">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search NFTs by name or collection..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </motion.div>

      {/* NFT Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={viewMode === 'grid' 
          ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
          : 'space-y-4'
        }
      >
        {filteredNFTs.map((nft, index) => (
          <motion.div
            key={nft.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            className={`glass-card-hover overflow-hidden group cursor-pointer ${
              viewMode === 'list' ? 'flex items-center gap-4 p-4' : ''
            }`}
          >
            <div className={`relative overflow-hidden ${
              viewMode === 'grid' ? 'aspect-square' : 'h-20 w-20 rounded-lg flex-shrink-0'
            }`}>
              <img
                src={nft.image}
                alt={nft.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            
            <div className={viewMode === 'grid' ? 'p-4' : 'flex-1'}>
              <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                {nft.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">{nft.collection}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium neon-text">{nft.price}</span>
                {viewMode === 'list' && (
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filteredNFTs.length === 0 && (
        <div className="glass-card p-12 text-center">
          <p className="text-muted-foreground">No NFTs found</p>
        </div>
      )}
    </div>
  );
};

export default NFTs;
