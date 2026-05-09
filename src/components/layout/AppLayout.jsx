import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import TopBanner from '../ads/TopBanner';
import BottomBanner from '../ads/BottomBanner';

const AppLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar toggleSidebar={toggleSidebar} />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar isOpen={isSidebarOpen} />
        
        {/* Overlay for mobile sidebar */}
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 z-30 bg-black/20 backdrop-blur-sm lg:hidden" 
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 overflow-y-auto h-[calc(100vh-64px)] scroll-smooth">
          <TopBanner />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 min-h-full flex flex-col">
            <div className="flex-1">
              {children}
            </div>
            <BottomBanner />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
