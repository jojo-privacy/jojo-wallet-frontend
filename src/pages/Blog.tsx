import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Mock blog posts
const posts = [
  {
    id: '1',
    title: 'Understanding DeFi: A Beginner\'s Guide',
    excerpt: 'Decentralized Finance (DeFi) is revolutionizing the way we think about financial services. Learn the basics and how to get started.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop',
    category: 'Education',
    date: 'Dec 15, 2024',
    readTime: '5 min read'
  },
  {
    id: '2',
    title: 'Top 10 Security Tips for Your Crypto Wallet',
    excerpt: 'Protect your digital assets with these essential security practices every crypto holder should know.',
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop',
    category: 'Security',
    date: 'Dec 12, 2024',
    readTime: '7 min read'
  },
  {
    id: '3',
    title: 'Ethereum 2.0: What You Need to Know',
    excerpt: 'The transition to Proof of Stake brings significant changes to Ethereum. Here\'s what it means for users and developers.',
    image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=800&h=400&fit=crop',
    category: 'News',
    date: 'Dec 10, 2024',
    readTime: '6 min read'
  },
  {
    id: '4',
    title: 'NFTs Beyond Art: Real-World Use Cases',
    excerpt: 'From gaming to real estate, NFTs are finding applications far beyond digital art. Explore the possibilities.',
    image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800&h=400&fit=crop',
    category: 'NFTs',
    date: 'Dec 8, 2024',
    readTime: '8 min read'
  },
  {
    id: '5',
    title: 'Staking Rewards: Passive Income in Crypto',
    excerpt: 'Learn how to earn passive income through staking and understand the risks and rewards involved.',
    image: 'https://images.unsplash.com/photo-1642790551116-18e150f248e3?w=800&h=400&fit=crop',
    category: 'Staking',
    date: 'Dec 5, 2024',
    readTime: '4 min read'
  },
  {
    id: '6',
    title: 'Cross-Chain Bridges Explained',
    excerpt: 'How do cross-chain bridges work and why are they essential for the future of blockchain interoperability?',
    image: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800&h=400&fit=crop',
    category: 'Technology',
    date: 'Dec 2, 2024',
    readTime: '6 min read'
  },
];

const categories = ['All', 'Education', 'Security', 'News', 'NFTs', 'Staking', 'Technology'];

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredPosts = selectedCategory === 'All'
    ? posts
    : posts.filter(post => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)]">
              <Wallet className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold gradient-text">Jojo Wallet</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost">Home</Button>
            </Link>
            <Link to="/login">
              <Button variant="neon">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Jojo <span className="gradient-text">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Stay updated with the latest crypto news, guides, and insights
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 border-b border-border sticky top-[72px] bg-background/80 backdrop-blur-xl z-40">
        <div className="container mx-auto px-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground shadow-[0_0_20px_hsl(var(--neon-cyan)/0.3)]'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card-hover overflow-hidden group cursor-pointer"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full text-xs bg-primary/20 text-primary mb-4">
                    {post.category}
                  </span>
                  
                  <h2 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {post.readTime}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Wallet className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold gradient-text">Jojo Wallet</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 Jojo Wallet. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Blog;
