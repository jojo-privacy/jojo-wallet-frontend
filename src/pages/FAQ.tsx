import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  ChevronDown,
  ChevronRight,
  Wallet,
  Shield,
  Send,
  RefreshCw,
  Settings,
  HelpCircle,
  ArrowLeft,
  Home
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const faqCategories = [
  { id: 'getting-started', label: 'Getting Started', icon: Wallet },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'transactions', label: 'Transactions', icon: Send },
  { id: 'swapping', label: 'Swapping & Trading', icon: RefreshCw },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'general', label: 'General', icon: HelpCircle },
];

const faqs = [
  {
    category: 'getting-started',
    question: 'How do I create a new wallet?',
    answer: 'Click on "Create Wallet" from the home page. You\'ll be asked to create a password, then you\'ll receive a 12-word recovery phrase. Write this down and store it safely - it\'s the only way to recover your wallet if you lose access.'
  },
  {
    category: 'getting-started',
    question: 'What is a recovery phrase?',
    answer: 'A recovery phrase (also known as seed phrase) is a series of 12 words that acts as a backup for your wallet. Anyone with these words can access your funds, so never share them with anyone.'
  },
  {
    category: 'getting-started',
    question: 'How do I import an existing wallet?',
    answer: 'Click "Import Wallet" and enter your 12-word recovery phrase. Make sure to enter the words in the correct order, separated by spaces.'
  },
  {
    category: 'security',
    question: 'How do I enable Two-Factor Authentication?',
    answer: 'Go to Security settings and click "Enable" next to Two-Factor Authentication. You\'ll need an authenticator app like Google Authenticator or Authy to set it up.'
  },
  {
    category: 'security',
    question: 'Are my funds safe?',
    answer: 'Jojo Wallet uses industry-standard encryption and never stores your private keys on our servers. Your keys are encrypted locally on your device. However, security also depends on you - use strong passwords and never share your recovery phrase.'
  },
  {
    category: 'security',
    question: 'What should I do if I suspect unauthorized access?',
    answer: 'Immediately transfer your funds to a new wallet with a fresh recovery phrase. Then review your security settings and enable 2FA if you haven\'t already.'
  },
  {
    category: 'transactions',
    question: 'How do I send crypto?',
    answer: 'Go to your Dashboard or Wallets page, click "Send", enter the recipient\'s address, the amount you want to send, and confirm the transaction. Make sure to double-check the address before confirming.'
  },
  {
    category: 'transactions',
    question: 'Why is my transaction pending?',
    answer: 'Transactions can be pending due to network congestion or low gas fees. You can speed up a transaction by increasing the gas fee, or simply wait for the network to process it.'
  },
  {
    category: 'transactions',
    question: 'Can I cancel a transaction?',
    answer: 'You can only cancel a transaction if it\'s still pending. Go to Activity, find the pending transaction, and click "Cancel". Note that this may require paying a gas fee.'
  },
  {
    category: 'swapping',
    question: 'What is token swapping?',
    answer: 'Token swapping allows you to exchange one cryptocurrency for another directly within the wallet, without using an external exchange.'
  },
  {
    category: 'swapping',
    question: 'What are slippage settings?',
    answer: 'Slippage is the difference between the expected price and the actual execution price. Setting a higher slippage tolerance increases the chance your swap will complete, but you may get a worse rate.'
  },
  {
    category: 'settings',
    question: 'What networks does Jojo Wallet support?',
    answer: 'Jojo Wallet supports Ethereum, Polygon, Solana, BSC, Arbitrum, Optimism, and many more networks. You can switch networks in the Settings page.'
  },
  {
    category: 'settings',
    question: 'How do I change my password?',
    answer: 'Go to Security settings and click "Change Password". You\'ll need to enter your current password and then your new password twice to confirm.'
  },
  {
    category: 'general',
    question: 'Is Jojo Wallet free to use?',
    answer: 'Yes, Jojo Wallet is free to download and use. You only pay network fees (gas) when making transactions on the blockchain.'
  },
  {
    category: 'general',
    question: 'How do I contact support?',
    answer: 'You can reach our support team through the Support page, via email at jojowallet.app@gmail.com, or through our live chat feature.'
  },
];

const FAQ: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = !searchQuery || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !activeCategory || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      {/* Breadcrumb Header Bar */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 flex items-center gap-3"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/dashboard')}
          className="h-9 w-9 rounded-lg hover:bg-muted"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center gap-2 text-sm">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </button>
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-foreground">FAQs</span>
        </div>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold mb-2">Frequently Asked Questions</h1>
        <p className="text-muted-foreground">
          Find answers to common questions about Jojo Wallet
        </p>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative max-w-xl mx-auto"
      >
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search questions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 h-12 text-lg"
        />
      </motion.div>

      {/* Categories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap justify-center gap-2"
      >
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
            !activeCategory 
              ? "bg-primary text-primary-foreground" 
              : "bg-muted hover:bg-muted/80"
          )}
        >
          All
        </button>
        {faqCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2",
              activeCategory === cat.id 
                ? "bg-primary text-primary-foreground" 
                : "bg-muted hover:bg-muted/80"
            )}
          >
            <cat.icon className="h-4 w-4" />
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* FAQ List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="space-y-3"
      >
        {filteredFaqs.map((faq, index) => {
          const category = faqCategories.find(c => c.id === faq.category);
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.02 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {category && (
                    <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <category.icon className="h-4 w-4 text-primary" />
                    </div>
                  )}
                  <span className="font-medium">{faq.question}</span>
                </div>
                <motion.div
                  animate={{ rotate: openFaq === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="border-t border-border"
                  >
                    <p className="p-5 text-muted-foreground">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="text-center py-12 glass-card">
            <HelpCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-lg font-medium mb-2">No results found</p>
            <p className="text-muted-foreground">
              Try adjusting your search or browse all categories
            </p>
          </div>
        )}
      </motion.div>

      {/* Contact CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card p-8 text-center"
      >
        <h3 className="text-xl font-semibold mb-2">Still have questions?</h3>
        <p className="text-muted-foreground mb-4">
          Can't find what you're looking for? Our support team is here to help.
        </p>
        <Button onClick={() => navigate('/support')} variant="neon">
          Contact Support
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default FAQ;
