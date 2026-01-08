import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HelpCircle, 
  Search, 
  ChevronDown,
  MessageCircle,
  Book,
  Video,
  ExternalLink
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const faqs = [
  {
    question: 'How do I create a new wallet?',
    answer: 'Click on "Create Wallet" from the home page. You\'ll be asked to create a password, then you\'ll receive a 12-word recovery phrase. Write this down and store it safely - it\'s the only way to recover your wallet if you lose access.'
  },
  {
    question: 'What is a recovery phrase?',
    answer: 'A recovery phrase (also known as seed phrase) is a series of 12 words that acts as a backup for your wallet. Anyone with these words can access your funds, so never share them with anyone.'
  },
  {
    question: 'How do I send crypto?',
    answer: 'Go to your Dashboard or Wallets page, click "Send", enter the recipient\'s address, the amount you want to send, and confirm the transaction. Make sure to double-check the address before confirming.'
  },
  {
    question: 'What networks does Jojo Wallet support?',
    answer: 'Jojo Wallet supports Ethereum, Polygon, Solana, BSC, Arbitrum, Optimism, and many more networks. You can switch networks in the Settings page.'
  },
  {
    question: 'How do I enable Two-Factor Authentication?',
    answer: 'Go to Security settings and click "Enable" next to Two-Factor Authentication. You\'ll need an authenticator app like Google Authenticator or Authy to set it up.'
  },
  {
    question: 'Are my funds safe?',
    answer: 'Jojo Wallet uses industry-standard encryption and never stores your private keys on our servers. Your keys are encrypted locally on your device. However, security also depends on you - use strong passwords and never share your recovery phrase.'
  },
];

const guides = [
  { title: 'Getting Started Guide', icon: Book, link: '#' },
  { title: 'Video Tutorials', icon: Video, link: '#' },
  { title: 'Security Best Practices', icon: HelpCircle, link: '#' },
];

const Help: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const filteredFaqs = faqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h1 className="text-3xl font-bold mb-2">How can we help?</h1>
        <p className="text-muted-foreground mb-8">
          Search our help center or browse frequently asked questions
        </p>
        
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-14 text-lg"
          />
        </div>
      </motion.div>

      {/* Quick Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-3 gap-4"
      >
        {guides.map((guide, index) => (
          <a
            key={guide.title}
            href={guide.link}
            className="glass-card-hover p-6 flex items-center gap-4"
          >
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <guide.icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{guide.title}</h3>
              <p className="text-sm text-muted-foreground">Learn more</p>
            </div>
            <ExternalLink className="h-5 w-5 text-muted-foreground" />
          </a>
        ))}
      </motion.div>

      {/* FAQs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold mb-6">Frequently Asked Questions</h2>
        
        <div className="space-y-3">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-muted/30 transition-colors"
              >
                <span className="font-medium">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openFaq === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                </motion.div>
              </button>
              
              {openFaq === index && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="px-4 pb-4"
                >
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-8">
            <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
          </div>
        )}
      </motion.div>

      {/* Contact Support */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-8 text-center"
      >
        <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
        <h3 className="text-xl font-semibold mb-2">Still need help?</h3>
        <p className="text-muted-foreground mb-6">
          Our support team is available 24/7 to assist you
        </p>
        <Button variant="neon">
          Contact Support
        </Button>
      </motion.div>
    </div>
  );
};

export default Help;
