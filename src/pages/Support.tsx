import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MessageSquare, 
  FileText, 
  ExternalLink,
  Send,
  AlertCircle,
  CheckCircle,
  Clock,
  Wrench,
  BookOpen,
  Video,
  Headphones,
  ArrowLeft,
  Home,
  ChevronRight
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const troubleshootingGuides = [
  { 
    title: 'Connection Issues', 
    description: 'Fix wallet connection problems',
    icon: AlertCircle,
    link: '#'
  },
  { 
    title: 'Transaction Pending', 
    description: 'Resolve stuck transactions',
    icon: Clock,
    link: '#'
  },
  { 
    title: 'Recovery Options', 
    description: 'Recover wallet access',
    icon: Wrench,
    link: '#'
  },
];

const resources = [
  { title: 'User Guide', icon: BookOpen, link: '#' },
  { title: 'Video Tutorials', icon: Video, link: '#' },
  { title: 'Live Chat', icon: Headphones, link: '#' },
];

const Support: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: "Ticket Submitted",
      description: "We'll get back to you within 24 hours.",
    });
    
    setFormData({ email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 max-w-5xl mx-auto"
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
          <span className="font-medium text-foreground">Support</span>
        </div>
      </motion.div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold mb-2">Support Center</h1>
        <p className="text-muted-foreground">
          Get help with your Jojo Wallet. We're here for you 24/7.
        </p>
      </motion.div>

      {/* Contact Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid md:grid-cols-3 gap-4"
      >
        <a href="mailto:jojowallet.app@gmail.com" className="glass-card-hover p-6 text-center">
          <div className="h-14 w-14 rounded-xl bg-primary/20 flex items-center justify-center mx-auto mb-4">
            <Mail className="h-7 w-7 text-primary" />
          </div>
          <h3 className="font-semibold mb-1">Email Us</h3>
          <p className="text-sm text-muted-foreground">jojowallet.app@gmail.com</p>
        </a>
        
        <a href="#" className="glass-card-hover p-6 text-center">
          <div className="h-14 w-14 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-7 w-7 text-accent" />
          </div>
          <h3 className="font-semibold mb-1">Live Chat</h3>
          <p className="text-sm text-muted-foreground">Chat with our team</p>
        </a>
        
        <a href="#" className="glass-card-hover p-6 text-center">
          <div className="h-14 w-14 rounded-xl bg-neon-green/20 flex items-center justify-center mx-auto mb-4">
            <FileText className="h-7 w-7 text-neon-green" />
          </div>
          <h3 className="font-semibold mb-1">Documentation</h3>
          <p className="text-sm text-muted-foreground">Read our guides</p>
        </a>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Submit Ticket Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Send className="h-5 w-5 text-primary" />
            Submit a Ticket
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Email Address</label>
              <Input
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Subject</label>
              <Input
                type="text"
                placeholder="Brief description of your issue"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                required
              />
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Message</label>
              <Textarea
                placeholder="Describe your issue in detail..."
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>
            
            <Button type="submit" variant="neon" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Submit Ticket'}
            </Button>
          </form>
        </motion.div>

        {/* Troubleshooting & Resources */}
        <div className="space-y-6">
          {/* Troubleshooting Guides */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Wrench className="h-5 w-5 text-primary" />
              Troubleshooting
            </h2>
            
            <div className="space-y-3">
              {troubleshootingGuides.map((guide, index) => (
                <a
                  key={index}
                  href={guide.link}
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                >
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                    <guide.icon className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{guide.title}</p>
                    <p className="text-sm text-muted-foreground">{guide.description}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-muted-foreground" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h2 className="text-xl font-semibold mb-4">Quick Resources</h2>
            
            <div className="grid grid-cols-3 gap-3">
              {resources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.link}
                  className="p-4 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors text-center"
                >
                  <resource.icon className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-sm font-medium">{resource.title}</p>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="glass-card p-4 flex items-center gap-3"
          >
            <CheckCircle className="h-5 w-5 text-neon-green" />
            <div className="flex-1">
              <p className="font-medium text-sm">All Systems Operational</p>
              <p className="text-xs text-muted-foreground">Last updated: just now</p>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Support;
