import React, { createContext, useState, useContext, ReactNode, useMemo } from 'react';
import { Event, User, Vendor, EventCategory } from '../types';
import { DUMMY_EVENTS, DUMMY_USER } from '../constants';

type Theme = 'light' | 'dark';

export interface NewEventData {
  title: string;
  coverImageUrl: string;
  category: EventCategory;
  description: string;
  duration: string;
  location: string;
}

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  events: Event[];
  user: User;
  addEvent: (eventData: NewEventData) => void;
  toggleFavorite: (eventId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');
  const [events, setEvents] = useState<Event[]>(DUMMY_EVENTS);
  const [user, setUser] = useState<User>(DUMMY_USER);

  const toggleTheme = () => {
    setTheme(prevTheme => {
        const newTheme = prevTheme === 'light' ? 'dark' : 'light';
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return newTheme;
    });
  };

  const addEvent = (eventData: NewEventData) => {
    const newVendor: Vendor = {
        id: `v-user-${user.name.replace(/\s+/g, '-').toLowerCase()}`,
        name: user.name,
        profileImageUrl: user.avatarUrl,
        bio: `Event created by ${user.name} on The Local Pulse.`
    };

    const now = new Date();
    let endTime = new Date();
    switch (eventData.duration) {
        case 'Until 5 PM':
            endTime.setHours(17, 0, 0, 0);
            break;
        case 'Until 8 PM':
            endTime.setHours(20, 0, 0, 0);
            break;
        case 'All Day':
            endTime.setHours(23, 59, 59, 999);
            break;
        default:
            endTime = new Date(now.getTime() + 3 * 60 * 60 * 1000); // Default to 3 hours
    }
    
    // Ensure end time is in the future
    if (endTime <= now) {
      endTime.setDate(endTime.getDate() + 1);
    }

    const newEvent: Event = {
        id: `e-${Date.now()}`,
        ...eventData,
        startTime: new Date(),
        endTime: endTime,
        distance: Math.round((Math.random() * 5 + 1) * 10) / 10, // Random distance 1-6km
        vendor: newVendor,
    };
    
    setEvents(prevEvents => [newEvent, ...prevEvents]);
  };

  const toggleFavorite = (eventId: string) => {
    setUser(prevUser => {
        const favorites = prevUser.favorites.includes(eventId)
            ? prevUser.favorites.filter(id => id !== eventId)
            : [...prevUser.favorites, eventId];
        return { ...prevUser, favorites };
    });
  };

  const value = useMemo(() => ({
    theme,
    toggleTheme,
    events,
    user,
    addEvent,
    toggleFavorite
  }), [theme, events, user]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
