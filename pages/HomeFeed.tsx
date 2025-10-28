import React, { useState, useEffect } from 'react';
import { CATEGORIES, API_BASE_URL } from '../constants';
import { EventCategory } from '../types';
import EventCard from '../components/EventCard';
import FilterChip from '../components/FilterChip';
import Header from '../components/Header';
import { motion } from 'framer-motion';
import { useAppContext } from '../context/AppContext';

const HomeFeed: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState<EventCategory | 'All'>('All');

  useEffect(() => {
    fetch(`${API_BASE_URL}/events`)
      .then(res => res.json())
      .then(data => setEvents(data));
  }, []);

  const sortedEvents = [...events].sort((a, b) => {
    const aIsLive = a.startTime <= new Date() && a.endTime >= new Date();
    const bIsLive = b.startTime <= new Date() && b.endTime >= new Date();
    if (aIsLive && !bIsLive) return -1;
    if (!aIsLive && bIsLive) return 1;
    return a.startTime.getTime() - b.startTime.getTime();
  });

  const filteredEvents = activeCategory === 'All'
    ? sortedEvents
    : sortedEvents.filter(event => event.category === activeCategory);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Header />
      <div className="sticky top-[76px] z-30 bg-white/80 dark:bg-dark-card/80 backdrop-blur-md px-4 py-2">
        <div className="flex space-x-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          <FilterChip
            label="All"
            isActive={activeCategory === 'All'}
            onClick={() => setActiveCategory('All')}
          />
          {CATEGORIES.map(category => (
            <FilterChip
              key={category}
              label={category}
              isActive={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            />
          ))}
        </div>
      </div>
      
      <div className="p-4 space-y-4 snap-y snap-mandatory h-[calc(100vh-148px)] overflow-y-scroll scrollbar-hide">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
        {filteredEvents.length === 0 && (
            <div className="h-full flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400">No events found for this category.</p>
            </div>
        )}
      </div>
    </motion.div>
  );
};

export default HomeFeed;
