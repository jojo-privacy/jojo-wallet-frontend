import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Sun, Moon, Monitor, DollarSign, Languages, Check } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

const currencies = [
  { id: 'usd', label: 'USD ($)', symbol: '$' },
  { id: 'eur', label: 'EUR (€)', symbol: '€' },
  { id: 'gbp', label: 'GBP (£)', symbol: '£' },
  { id: 'jpy', label: 'JPY (¥)', symbol: '¥' },
];

const languages = [
  { id: 'en', label: 'English' },
  { id: 'es', label: 'Español' },
  { id: 'fr', label: 'Français' },
  { id: 'de', label: 'Deutsch' },
  { id: 'zh', label: '中文' },
];

const GeneralSettings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [selectedCurrency, setSelectedCurrency] = useState('usd');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  return (
    <div className="space-y-6">
      {/* Theme Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Palette className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Appearance</h2>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'light', label: 'Light', icon: Sun },
            { id: 'dark', label: 'Dark', icon: Moon },
            { id: 'system', label: 'System', icon: Monitor },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => setTheme(option.id === 'system' ? 'dark' : option.id as 'light' | 'dark')}
              className={`p-4 rounded-xl border transition-all duration-300 ${
                (option.id === 'system' ? false : theme === option.id)
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <option.icon className={`h-6 w-6 mx-auto mb-2 ${
                theme === option.id ? 'text-primary' : 'text-muted-foreground'
              }`} />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Currency Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <DollarSign className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Currency Conversion</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {currencies.map((currency) => (
            <button
              key={currency.id}
              onClick={() => setSelectedCurrency(currency.id)}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                selectedCurrency === currency.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <span className="font-medium">{currency.label}</span>
              {selectedCurrency === currency.id && (
                <Check className="h-4 w-4 text-primary" />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Language Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <Languages className="h-6 w-6 text-primary" />
          <h2 className="text-xl font-semibold">Language</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {languages.map((language) => (
            <button
              key={language.id}
              onClick={() => setSelectedLanguage(language.id)}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                selectedLanguage === language.id
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <span className="font-medium">{language.label}</span>
              {selectedLanguage === language.id && (
                <Check className="h-4 w-4 text-primary" />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default GeneralSettings;
