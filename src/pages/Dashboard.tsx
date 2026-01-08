import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Wallet,
  Send,
  Download,
  RefreshCw,
  Eye,
  EyeOff,
  CreditCard,
  Landmark,
  ArrowLeftRight,
  Coins
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for the chart
const chartData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7200 },
];

// Mock crypto assets
const assets = [
  { symbol: 'ETH', name: 'Ethereum', balance: 2.45, value: 4532.10, change: 5.23, icon: '⟠' },
  { symbol: 'BTC', name: 'Bitcoin', balance: 0.125, value: 5312.50, change: -2.15, icon: '₿' },
  { symbol: 'SOL', name: 'Solana', balance: 45.8, value: 1832.00, change: 12.45, icon: '◎' },
  { symbol: 'MATIC', name: 'Polygon', balance: 1250, value: 875.00, change: 3.21, icon: '⬡' },
  { symbol: 'USDC', name: 'USD Coin', balance: 2500, value: 2500.00, change: 0.01, icon: '$' },
];

// Mock recent activity
const recentActivity = [
  { type: 'receive', asset: 'ETH', amount: 0.5, from: '0x742d...35Cc', time: '2 hours ago' },
  { type: 'send', asset: 'USDC', amount: 500, to: '0x892a...71Fa', time: '5 hours ago' },
  { type: 'swap', from: 'ETH', to: 'USDC', amount: 0.2, time: '1 day ago' },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [balanceVisible, setBalanceVisible] = React.useState(true);

  const totalBalance = assets.reduce((acc, asset) => acc + asset.value, 0);
  const totalChange = 3.45;

  const quickActions = [
    { label: 'Buy', icon: CreditCard, color: 'from-neon-green/20 to-primary/20', path: '/buy' },
    { label: 'Sell', icon: Landmark, color: 'from-primary/20 to-accent/20', path: '/sell' },
    { label: 'Bridge', icon: ArrowLeftRight, color: 'from-accent/20 to-neon-pink/20', path: '/bridge' },
    { label: 'Stake', icon: Coins, color: 'from-neon-pink/20 to-neon-green/20', path: '/stake' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold mb-1">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your portfolio overview.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="glass" size="sm" onClick={() => navigate('/receive')}>
            <Download className="h-4 w-4 mr-2" />
            Receive
          </Button>
          <Button variant="glass" size="sm" onClick={() => navigate('/send')}>
            <Send className="h-4 w-4 mr-2" />
            Send
          </Button>
          <Button variant="neon" size="sm" onClick={() => navigate('/swap')}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Swap
          </Button>
        </div>
      </motion.div>

      {/* Total Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 relative overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Wallet className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Balance</p>
                <div className="flex items-center gap-2">
                  <h2 className="text-4xl font-bold">
                    {balanceVisible ? `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••••'}
                  </h2>
                  <button
                    onClick={() => setBalanceVisible(!balanceVisible)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {balanceVisible ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>
            
            <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full ${
              totalChange >= 0 ? 'bg-neon-green/10 text-neon-green' : 'bg-destructive/10 text-destructive'
            }`}>
              {totalChange >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="text-sm font-medium">{Math.abs(totalChange)}%</span>
            </div>
          </div>

          {/* Chart */}
          <div className="h-48 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ 
                    background: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Assets & Activity Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Assets List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Your Assets</h3>
          <div className="space-y-4">
            {assets.map((asset, index) => (
              <motion.div
                key={asset.symbol}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-xl">
                    {asset.icon}
                  </div>
                  <div>
                    <p className="font-semibold">{asset.symbol}</p>
                    <p className="text-sm text-muted-foreground">{asset.name}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold">
                    {balanceVisible ? `$${asset.value.toLocaleString('en-US', { minimumFractionDigits: 2 })}` : '••••'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {balanceVisible ? `${asset.balance} ${asset.symbol}` : '••••'}
                  </p>
                </div>
                
                <div className={`flex items-center gap-1 ${
                  asset.change >= 0 ? 'text-neon-green' : 'text-destructive'
                }`}>
                  {asset.change >= 0 ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  <span className="text-sm font-medium">{Math.abs(asset.change)}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                  activity.type === 'receive' ? 'bg-neon-green/20 text-neon-green' :
                  activity.type === 'send' ? 'bg-destructive/20 text-destructive' :
                  'bg-primary/20 text-primary'
                }`}>
                  {activity.type === 'receive' ? <Download className="h-5 w-5" /> :
                   activity.type === 'send' ? <Send className="h-5 w-5" /> :
                   <RefreshCw className="h-5 w-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium capitalize">{activity.type}</p>
                  <p className="text-xs text-muted-foreground truncate">
                    {activity.type === 'swap' 
                      ? `${activity.from} → ${activity.to}`
                      : activity.type === 'receive' 
                        ? `From ${activity.from}`
                        : `To ${activity.to}`
                    }
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">
                    {activity.type === 'send' ? '-' : '+'}{activity.amount}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          <Button variant="ghost" className="w-full mt-4" onClick={() => navigate('/activity')}>
            View All Activity
          </Button>
        </motion.div>
      </div>

      {/* Quick Actions - Now with navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {quickActions.map((action) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(action.path)}
            className={`glass-card-hover p-6 text-center bg-gradient-to-br ${action.color}`}
          >
            <action.icon className="h-8 w-8 mx-auto mb-3 text-foreground" />
            <span className="font-medium">{action.label}</span>
          </motion.button>
        ))}
      </motion.div>
    </div>
  );
};

export default Dashboard;
