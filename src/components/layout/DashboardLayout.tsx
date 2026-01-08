import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { DashboardSidebar } from './DashboardSidebar';
import { DashboardNavbar } from './DashboardNavbar';
import { motion } from 'framer-motion';
import { SidebarProvider, useSidebar } from '@/contexts/SidebarContext';
import { cn } from '@/lib/utils';

// Inner component that uses the sidebar context
const DashboardLayoutContent: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isCollapsed, moveCryptoOpen } = useSidebar();

  const closeSidebar = () => setSidebarOpen(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-background">
      {/* Fixed Sidebar */}
      <DashboardSidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      
      {/* Main content area - offset by sidebar width */}
      <div className={cn(
        "min-h-screen flex flex-col transition-all duration-300",
        // Account for sidebar width on desktop
        isCollapsed ? "lg:ml-[70px]" : "lg:ml-[260px]",
        // Account for Move Crypto panel when open
        moveCryptoOpen && (isCollapsed ? "lg:ml-[250px]" : "lg:ml-[440px]")
      )}>
        {/* Top Navbar */}
        <DashboardNavbar onMenuClick={toggleSidebar} />
        
        {/* Page content - scrollable */}
        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 p-4 lg:p-8"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
};

// Main layout component that provides the context
export const DashboardLayout: React.FC = () => {
  return (
    <SidebarProvider>
      <DashboardLayoutContent />
    </SidebarProvider>
  );
};
