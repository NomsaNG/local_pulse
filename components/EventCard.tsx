
import React from 'react';
import { Event } from '../types';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const now = new Date();
  const isLive = event.startTime <= now && event.endTime >= now;
  const isStartingSoon = event.startTime > now && (event.startTime.getTime() - now.getTime()) < (2 * 60 * 60 * 1000); // within 2 hours

  const getEndTimeText = () => {
    const diffMs = event.endTime.getTime() - now.getTime();
    if (diffMs <= 0) return 'Ended';
    const diffHours = Math.ceil(diffMs / (1000 * 60 * 60));
    return `Ends in ${diffHours}h`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="h-[70vh] w-full rounded-2xl overflow-hidden shadow-2xl relative flex flex-col justify-end snap-start"
    >
      <Link to={`/event/${event.id}`} className="absolute inset-0">
        <img src={event.coverImageUrl} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
      </Link>
      <div className="relative p-6 text-white z-10">
        <div className="flex items-center space-x-2 mb-2">
            {isLive && (
                <span className="bg-pulse-orange text-white px-3 py-1 rounded-full text-xs font-bold flex items-center animate-pulse">
                    🔥 Live Now
                </span>
            )}
            {isStartingSoon && (
                <span className="bg-pulse-blue text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                    🕓 Starting Soon
                </span>
            )}
        </div>
        <h2 className="text-3xl font-bold mb-2">{event.title}</h2>
        <div className="flex items-center space-x-4 text-sm font-medium text-gray-200">
          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">{event.category}</span>
          <div className="flex items-center space-x-1">
            <Clock size={16} />
            <span>{getEndTimeText()}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin size={16} />
            <span>{event.location} • {event.distance}km</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
