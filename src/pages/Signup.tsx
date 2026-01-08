import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, ArrowRight, ArrowLeft, Copy, Check, AlertTriangle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

type Step = 'credentials' | 'mnemonic' | 'confirm';

const Signup: React.FC = () => {
  const [step, setStep] = useState<Step>('credentials');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mnemonic, setMnemonic] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<number[]>([]);
  const [userConfirmation, setUserConfirmation] = useState<string[]>(['', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: 'Passwords do not match',
        description: 'Please ensure both passwords are the same.',
        variant: 'destructive'
      });
      return;
    }

    if (password.length < 8) {
      toast({
        title: 'Password too short',
        description: 'Password must be at least 8 characters.',
        variant: 'destructive'
      });
      return;
    }

    setIsLoading(true);
    try {
      const words = await signup(email, password);
      setMnemonic(words);
      
      // Select 3 random word positions for confirmation
      const positions = [];
      while (positions.length < 3) {
        const pos = Math.floor(Math.random() * 12);
        if (!positions.includes(pos)) positions.push(pos);
      }
      setSelectedWords(positions.sort((a, b) => a - b));
      setStep('mnemonic');
    } catch (error: any) {
      toast({
        title: 'Signup failed',
        description: error.message || 'Something went wrong.',
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyMnemonic = () => {
    navigator.clipboard.writeText(mnemonic.join(' '));
    setCopied(true);
    toast({
      title: 'Copied!',
      description: 'Recovery phrase copied to clipboard.'
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmation = (e: React.FormEvent) => {
    e.preventDefault();
    
    const isCorrect = selectedWords.every((pos, idx) => 
      userConfirmation[idx].toLowerCase().trim() === mnemonic[pos].toLowerCase()
    );

    if (!isCorrect) {
      toast({
        title: 'Incorrect words',
        description: 'Please check your recovery phrase and try again.',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: 'Wallet created!',
      description: 'Your wallet has been successfully created.'
    });
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg relative z-10"
      >
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-8">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_30px_hsl(var(--neon-cyan)/0.4)]">
            <Wallet className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold gradient-text">Jojo Wallet</span>
        </Link>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {['credentials', 'mnemonic', 'confirm'].map((s, i) => (
            <React.Fragment key={s}>
              <div className={`h-2 w-2 rounded-full transition-all duration-300 ${
                step === s ? 'w-8 bg-primary' : 
                ['credentials', 'mnemonic', 'confirm'].indexOf(step) > i ? 'bg-primary' : 'bg-muted'
              }`} />
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 'credentials' && (
            <motion.div
              key="credentials"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <h1 className="text-2xl font-bold mb-2">Create Your Wallet</h1>
              <p className="text-muted-foreground mb-8">Enter your credentials to get started</p>

              <form onSubmit={handleCredentialsSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Password</label>
                  <Input
                    type="password"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    showPasswordToggle
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Confirm Password</label>
                  <Input
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    showPasswordToggle
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="neon"
                  size="lg"
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="h-5 w-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-muted-foreground">
                  Already have a wallet?{' '}
                  <Link to="/login" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </motion.div>
          )}

          {step === 'mnemonic' && (
            <motion.div
              key="mnemonic"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-6 w-6 text-primary" />
                <h1 className="text-2xl font-bold">Recovery Phrase</h1>
              </div>
              <p className="text-muted-foreground mb-6">
                Write down these 12 words in order and store them safely. This is the only way to recover your wallet.
              </p>

              {/* Warning */}
              <div className="glass-card p-4 mb-6 border-destructive/30 bg-destructive/5">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-destructive mb-1">Never share your recovery phrase!</p>
                    <p className="text-muted-foreground">
                      Anyone with these words can access your wallet. Jojo will never ask for your recovery phrase.
                    </p>
                  </div>
                </div>
              </div>

              {/* Mnemonic Grid */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {mnemonic.map((word, index) => (
                  <div
                    key={index}
                    className="glass-card p-3 flex items-center gap-2"
                  >
                    <span className="text-xs text-muted-foreground w-5">{index + 1}.</span>
                    <span className="font-mono text-sm">{word}</span>
                  </div>
                ))}
              </div>

              <Button
                variant="glass"
                className="w-full mb-6"
                onClick={copyMnemonic}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Copy to Clipboard
                  </>
                )}
              </Button>

              <Button
                variant="neon"
                size="lg"
                className="w-full"
                onClick={() => setStep('confirm')}
              >
                I've Saved My Phrase
                <ArrowRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {step === 'confirm' && (
            <motion.div
              key="confirm"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card p-8"
            >
              <h1 className="text-2xl font-bold mb-2">Confirm Recovery Phrase</h1>
              <p className="text-muted-foreground mb-8">
                Enter the following words from your recovery phrase to verify you've saved it.
              </p>

              <form onSubmit={handleConfirmation} className="space-y-6">
                {selectedWords.map((pos, idx) => (
                  <div key={pos} className="space-y-2">
                    <label className="text-sm font-medium">Word #{pos + 1}</label>
                    <Input
                      type="text"
                      placeholder={`Enter word #${pos + 1}`}
                      value={userConfirmation[idx]}
                      onChange={(e) => {
                        const newConfirmation = [...userConfirmation];
                        newConfirmation[idx] = e.target.value;
                        setUserConfirmation(newConfirmation);
                      }}
                      required
                    />
                  </div>
                ))}

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="glass"
                    size="lg"
                    className="flex-1"
                    onClick={() => setStep('mnemonic')}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    type="submit"
                    variant="neon"
                    size="lg"
                    className="flex-1"
                  >
                    Complete Setup
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Back to Home */}
        <div className="mt-6 text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to Home
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
