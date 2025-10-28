import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Settings, Bell, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Profile: React.FC = () => {
  const { theme, toggleTheme, user, events } = useAppContext();
  const favoriteEvents = events.filter(event => user.favorites.includes(event.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-6 text-gray-800 dark:text-dark-text"
    >
      <div className="flex items-center space-x-4 mb-8">
        <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full border-4 border-pulse-orange shadow-lg" />
        <div>
          <h1 className="text-2xl font-bold">{user.name}</h1>
          <p className="text-gray-500 dark:text-gray-400">Cape Town</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-center mb-8">
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
          <p className="text-2xl font-bold">{user.favorites.length}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Favorites</p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
          <p className="text-2xl font-bold">{user.checkIns}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Check-ins this week</p>
        </div>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Settings</h2>
            <Settings className="text-gray-400" />
        </div>
        <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-2 space-y-2">
            <div className="flex justify-between items-center p-2">
                <div className="flex items-center space-x-3">
                    <Bell className="text-gray-500 dark:text-gray-400"/>
                    <span className="font-medium">Notifications</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked/>
                    <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-pulse-orange/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pulse-orange"></div>
                </label>
            </div>
             <div className="flex justify-between items-center p-2">
                <div className="flex items-center space-x-3">
                    {theme === 'light' ? <Sun className="text-gray-500 dark:text-gray-400"/> : <Moon className="text-gray-500 dark:text-gray-400"/>}
                    <span className="font-medium">Dark Mode</span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" onChange={toggleTheme} checked={theme === 'dark'} className="sr-only peer"/>
                    <div className="w-11 h-6 bg-gray-200 dark:bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-pulse-orange/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pulse-orange"></div>
                </label>
            </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Your Favorites</h2>
        <div className="grid grid-cols-2 gap-4">
          {favoriteEvents.map(event => (
            <Link to={`/event/${event.id}`} key={event.id}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="rounded-xl overflow-hidden shadow-lg relative aspect-square"
              >
                <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-3">
                  <p className="text-white font-bold text-sm">{event.title}</p>
                </div>
              </motion.div>
            </Link>
          ))}
           {favoriteEvents.length === 0 && (
            <p className="col-span-2 text-center text-gray-500 dark:text-gray-400">You haven't favorited any events yet.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
