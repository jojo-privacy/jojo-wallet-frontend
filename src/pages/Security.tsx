import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Key, 
  Smartphone, 
  Eye, 
  AlertTriangle,
  Check,
  ChevronRight,
  Lock,
  Fingerprint
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Security: React.FC = () => {
  const { toast } = useToast();
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const securityStatus = {
    passwordStrength: 'Strong',
    twoFactorEnabled: false,
    backupStatus: 'Backed Up',
    lastLogin: '2 hours ago',
    activeSessions: 2
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast({
        title: 'Passwords do not match',
        variant: 'destructive'
      });
      return;
    }
    toast({
      title: 'Password updated',
      description: 'Your password has been changed successfully.'
    });
    setShowChangePassword(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-1">Security</h1>
        <p className="text-muted-foreground">
          Manage your security settings and protect your wallet
        </p>
      </motion.div>

      {/* Security Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent" />
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Security Score</h2>
            <p className="text-muted-foreground mb-4">Your wallet security is strong</p>
            <div className="flex items-center gap-2">
              <div className="h-2 flex-1 max-w-xs bg-muted rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-neon-green to-primary rounded-full" />
              </div>
              <span className="text-sm font-medium">75%</span>
            </div>
          </div>
          
          <div className="h-24 w-24 rounded-full bg-neon-green/20 flex items-center justify-center">
            <Shield className="h-12 w-12 text-neon-green" />
          </div>
        </div>
      </motion.div>

      {/* Security Options */}
      <div className="grid gap-4">
        {/* Password */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center">
                <Key className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Password</h3>
                <p className="text-sm text-muted-foreground">
                  Strength: <span className="text-neon-green">{securityStatus.passwordStrength}</span>
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={() => setShowChangePassword(!showChangePassword)}>
              Change Password
            </Button>
          </div>

          {showChangePassword && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleChangePassword}
              className="mt-6 pt-6 border-t border-border space-y-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium">Current Password</label>
                <Input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  showPasswordToggle
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">New Password</label>
                <Input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  showPasswordToggle
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Confirm New Password</label>
                <Input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  showPasswordToggle
                  required
                />
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="ghost" onClick={() => setShowChangePassword(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="neon">
                  Update Password
                </Button>
              </div>
            </motion.form>
          )}
        </motion.div>

        {/* Two-Factor Authentication */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Smartphone className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold">Two-Factor Authentication</h3>
                <p className="text-sm text-muted-foreground">
                  {securityStatus.twoFactorEnabled ? (
                    <span className="text-neon-green flex items-center gap-1">
                      <Check className="h-4 w-4" /> Enabled
                    </span>
                  ) : (
                    'Add an extra layer of security'
                  )}
                </p>
              </div>
            </div>
            <Button variant={securityStatus.twoFactorEnabled ? 'outline' : 'neon'}>
              {securityStatus.twoFactorEnabled ? 'Manage' : 'Enable'}
            </Button>
          </div>
        </motion.div>

        {/* Biometric */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-neon-pink/20 flex items-center justify-center">
                <Fingerprint className="h-6 w-6 text-neon-pink" />
              </div>
              <div>
                <h3 className="font-semibold">Biometric Authentication</h3>
                <p className="text-sm text-muted-foreground">Use fingerprint or Face ID</p>
              </div>
            </div>
            <Button variant="outline">
              Setup
            </Button>
          </div>
        </motion.div>

        {/* Backup Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-neon-green/20 flex items-center justify-center">
                <Lock className="h-6 w-6 text-neon-green" />
              </div>
              <div>
                <h3 className="font-semibold">Recovery Phrase Backup</h3>
                <p className="text-sm text-muted-foreground">
                  Status: <span className="text-neon-green">{securityStatus.backupStatus}</span>
                </p>
              </div>
            </div>
            <Button variant="outline">
              View Phrase
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </motion.div>

        {/* Active Sessions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card p-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                <Eye className="h-6 w-6 text-yellow-500" />
              </div>
              <div>
                <h3 className="font-semibold">Active Sessions</h3>
                <p className="text-sm text-muted-foreground">
                  {securityStatus.activeSessions} devices logged in
                </p>
              </div>
            </div>
            <Button variant="outline">
              Manage Sessions
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Security;
