import React from 'react';
import { motion } from 'framer-motion';
import { Info, Shield, ExternalLink, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutSettings: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Info className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">About Jojo Wallet</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
            <span className="text-muted-foreground">Version</span>
            <span className="font-medium">1.0.0</span>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/30">
            <span className="text-muted-foreground">Build</span>
            <span className="font-medium">2024.12.18</span>
          </div>
        </div>
      </motion.div>

      {/* Privacy Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Shield className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Privacy</h2>
        </div>
        
        <div className="space-y-3">
          {[
            { label: 'Participate in Metrics', desc: 'Help improve Jojo Wallet by sharing anonymous usage data' },
            { label: 'Data Collection', desc: 'Control what data is collected' },
            { label: 'Error Tracing', desc: 'Send crash reports to help us fix bugs' },
          ].map((item, index) => (
            <div
              key={item.label}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <div>
                <p className="font-medium">{item.label}</p>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
              <button
                className="w-12 h-6 rounded-full bg-muted relative"
              >
                <div className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white" />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <h2 className="text-xl font-semibold mb-6">Legal</h2>
        
        <div className="space-y-2">
          {[
            { label: 'Privacy Policy', href: '#' },
            { label: 'Terms of Service', href: '/terms' },
            { label: 'Support Center', href: '/help' },
            { label: 'Contact Us', href: '#' },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/30 transition-colors"
            >
              <span className="font-medium">{link.label}</span>
              <ExternalLink className="h-4 w-4 text-muted-foreground" />
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default AboutSettings;
