
import React, { ReactNode } from 'react';
import BottomNavBar from './BottomNavBar';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="max-w-md mx-auto min-h-screen shadow-2xl bg-white dark:bg-dark-card">
      <main className="pb-20">
        {children}
      </main>
      <BottomNavBar />
    </div>
  );
};

export default Layout;
