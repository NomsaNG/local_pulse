
import React from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-dark-card/80 backdrop-blur-md p-4 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold text-gray-800 dark:text-dark-text">The Local Pulse</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Cape Town</p>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm font-semibold text-pulse-orange">Live</span>
        <motion.div
          className="w-3 h-3 bg-pulse-orange rounded-full"
          animate={{ scale: [1, 1.2, 1], opacity: [1, 0.7, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </header>
  );
};

export default Header;
