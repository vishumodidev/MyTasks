import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-todoist-bg">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'} p-0`}>
         {/* Top Header (Mobile/Toggle) */}
         <header className="h-12 bg-todoist-red flex items-center px-4 md:hidden">
            <button onClick={toggleSidebar} className="text-white">
                <Menu size={24} />
            </button>
         </header>
         
         <div className="max-w-4xl mx-auto p-4 md:p-8 md:pt-12">
            {children}
         </div>
      </main>
    </div>
  );
};

export default Layout;
