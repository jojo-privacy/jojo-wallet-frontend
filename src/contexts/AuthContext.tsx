import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  walletAddress?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<string[]>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Generate random mnemonic words (simplified for demo)
const generateMnemonic = (): string[] => {
  const words = [
    'abandon', 'ability', 'able', 'about', 'above', 'absent', 'absorb', 'abstract',
    'absurd', 'abuse', 'access', 'accident', 'account', 'accuse', 'achieve', 'acid',
    'acoustic', 'acquire', 'across', 'act', 'action', 'actor', 'actress', 'actual',
    'adapt', 'add', 'addict', 'address', 'adjust', 'admit', 'adult', 'advance',
    'advice', 'aerobic', 'affair', 'afford', 'afraid', 'again', 'age', 'agent',
    'agree', 'ahead', 'aim', 'air', 'airport', 'aisle', 'alarm', 'album'
  ];
  
  const mnemonic: string[] = [];
  for (let i = 0; i < 12; i++) {
    const randomIndex = Math.floor(Math.random() * words.length);
    mnemonic.push(words[randomIndex]);
  }
  return mnemonic;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem('jojo_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const storedUsers = JSON.parse(localStorage.getItem('jojo_users') || '{}');
    const userData = storedUsers[email];
    
    if (!userData || userData.password !== password) {
      throw new Error('Invalid credentials');
    }
    
    const loggedInUser: User = {
      id: userData.id,
      email: email,
      walletAddress: userData.walletAddress
    };
    
    setUser(loggedInUser);
    localStorage.setItem('jojo_user', JSON.stringify(loggedInUser));
  };

  const signup = async (email: string, password: string): Promise<string[]> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const storedUsers = JSON.parse(localStorage.getItem('jojo_users') || '{}');
    
    if (storedUsers[email]) {
      throw new Error('User already exists');
    }
    
    const mnemonic = generateMnemonic();
    const walletAddress = '0x' + Array.from({ length: 40 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    
    const newUser = {
      id: crypto.randomUUID(),
      email,
      password,
      walletAddress,
      mnemonic: mnemonic.join(' '),
      createdAt: new Date().toISOString()
    };
    
    storedUsers[email] = newUser;
    localStorage.setItem('jojo_users', JSON.stringify(storedUsers));
    
    const loggedInUser: User = {
      id: newUser.id,
      email: email,
      walletAddress
    };
    
    setUser(loggedInUser);
    localStorage.setItem('jojo_user', JSON.stringify(loggedInUser));
    
    return mnemonic;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('jojo_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      signup,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
