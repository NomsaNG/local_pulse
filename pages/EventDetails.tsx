import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, MapPin, Heart, Share2, Bell } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { events, user, toggleFavorite } = useAppContext();
  const event = events.find(e => e.id === id);

  if (!event) {
    return (
      <div className="p-4 text-center text-gray-800 dark:text-dark-text">
        <h2 className="text-2xl font-bold">Event not found</h2>
        <Link to="/" className="text-pulse-orange hover:underline mt-4 inline-block">Back to Home</Link>
      </div>
    );
  }
  
  const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const isFavorited = user.favorites.includes(event.id);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="relative text-gray-800 dark:text-dark-text"
    >
      <div className="h-80 relative">
        <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-dark-card to-transparent"></div>
        <Link to="/" className="absolute top-4 left-4 bg-white/50 dark:bg-dark-bg/50 backdrop-blur-sm p-2 rounded-full text-gray-800 dark:text-dark-text">
          <ArrowLeft size={24} />
        </Link>
      </div>
      
      <div className="p-6 -mt-16 bg-white dark:bg-dark-card rounded-t-3xl">
        <div className="flex items-start justify-between">
          <div>
            <span className="bg-pulse-sand text-pulse-orange px-3 py-1 rounded-full text-sm font-semibold">{event.category}</span>
            <h1 className="text-3xl font-bold mt-2">{event.title}</h1>
          </div>
          <img src={event.vendor.profileImageUrl} alt={event.vendor.name} className="w-16 h-16 rounded-full border-4 border-white dark:border-dark-card shadow-lg" />
        </div>
        
        <div className="flex items-center justify-around my-6 bg-gray-100 dark:bg-gray-700 p-4 rounded-2xl">
          <button 
            onClick={() => toggleFavorite(event.id)}
            className={`flex flex-col items-center space-y-1 transition-colors ${isFavorited ? 'text-pulse-orange' : 'text-gray-600 dark:text-gray-300 hover:text-pulse-orange'}`}
          >
            <Heart size={24} fill={isFavorited ? 'currentColor' : 'none'} />
            <span className="text-xs">Favorite</span>
          </button>
           <button className="flex flex-col items-center space-y-1 text-gray-600 dark:text-gray-300 hover:text-pulse-orange transition-colors">
            <Share2 size={24} />
            <span className="text-xs">Share</span>
          </button>
           <button className="flex flex-col items-center space-y-1 text-gray-600 dark:text-gray-300 hover:text-pulse-orange transition-colors">
            <Bell size={24} />
            <span className="text-xs">Remind Me</span>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <p className="text-gray-600 dark:text-gray-400">{event.description}</p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-2">Schedule & Location</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="bg-pulse-green/20 p-2 rounded-lg"><Clock className="text-pulse-green" /></div>
                <div>
                  <p className="font-medium">{formatTime(event.startTime)} - {formatTime(event.endTime)}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Today</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-pulse-blue/20 p-2 rounded-lg"><MapPin className="text-pulse-blue" /></div>
                <div>
                  <p className="font-medium">{event.location}</p>
                  <button className="text-sm text-pulse-orange hover:underline">Open in Maps</button>
                </div>
              </div>
            </div>
          </div>

           <div>
            <h3 className="text-lg font-semibold mb-2">About {event.vendor.name}</h3>
            <p className="text-gray-600 dark:text-gray-400">{event.vendor.bio}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventDetails;
