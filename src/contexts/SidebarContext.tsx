import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';

interface SidebarContextType {
  isCollapsed: boolean;
  toggleCollapsed: () => void;
  setCollapsed: (collapsed: boolean) => void;
  moveCryptoOpen: boolean;
  setMoveCryptoOpen: (open: boolean) => void;
  openMoveCryptoAndNavigate: () => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

export const SidebarProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const stored = localStorage.getItem('jojo_sidebar_collapsed');
    return stored === 'true';
  });
  const [moveCryptoOpen, setMoveCryptoOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('jojo_sidebar_collapsed', String(isCollapsed));
  }, [isCollapsed]);

  const toggleCollapsed = () => setIsCollapsed(!isCollapsed);
  const setCollapsed = (collapsed: boolean) => setIsCollapsed(collapsed);

  // Function to ensure Move Crypto opens reliably
  const openMoveCryptoAndNavigate = useCallback(() => {
    setMoveCryptoOpen(true);
  }, []);

  return (
    <SidebarContext.Provider value={{ 
      isCollapsed, 
      toggleCollapsed, 
      setCollapsed,
      moveCryptoOpen,
      setMoveCryptoOpen,
      openMoveCryptoAndNavigate
    }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const useSidebar = () => {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
};
