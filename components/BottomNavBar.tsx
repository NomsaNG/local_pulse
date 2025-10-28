import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusCircle, User } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/go-live', icon: PlusCircle, label: 'Go Live' },
  { path: '/profile', icon: User, label: 'Profile' },
];

const BottomNavBar: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-2 z-50">
      <div className="bg-white/70 dark:bg-dark-bg/70 backdrop-blur-lg rounded-2xl shadow-lg flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full transition-colors duration-300 ${
                isActive ? 'text-pulse-orange' : 'text-gray-500 dark:text-gray-400 hover:text-pulse-orange'
              }`
            }
          >
            {/* Fix: Use a render prop for NavLink children to get access to the `isActive` state. */}
            {({ isActive }) => (
              <>
                <item.icon className="w-6 h-6" strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-xs font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;