import { Event, EventCategory, Vendor, User } from './types';

const vendors: Vendor[] = [
  { id: 'v1', name: 'The Gourmet Garage', profileImageUrl: 'https://picsum.photos/id/180/100', bio: 'We serve the best gourmet burgers in town, straight from our food truck!' },
  { id: 'v2', name: 'Vinyl Vibes', profileImageUrl: 'https://picsum.photos/id/1011/100', bio: 'Spinning classic records and new beats. Find us at the city\'s coolest markets.' },
  { id: 'v3', name: 'Canvas & Clay', profileImageUrl: 'https://picsum.photos/id/1025/100', bio: 'Handcrafted pottery and local art. We host workshops every weekend.' },
  { id: 'v4', name: 'Oranjezicht Market', profileImageUrl: 'https://picsum.photos/id/21/100', bio: 'Cape Town\'s favourite farm-fresh market. Open every weekend, rain or shine!' },
  { id: 'v5', name: 'Retro Threads', profileImageUrl: 'https://picsum.photos/id/342/100', bio: 'Curated vintage clothing from the 70s, 80s, and 90s.' },
  { id: 'v6', name: 'Cape Town Community', profileImageUrl: 'https://picsum.photos/id/48/100', bio: 'A community-driven initiative to keep our beaches beautiful.' },
];

export const API_BASE_URL = 'http://localhost:5000/api';

export const DUMMY_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Woodstock Gin Festival',
    coverImageUrl: 'https://picsum.photos/id/1060/800/1200',
    category: EventCategory.Food,
    startTime: new Date(Date.now() - 2 * 60 * 60 * 1000), // Started 2 hours ago
    endTime: new Date(Date.now() + 4 * 60 * 60 * 1000), // Ends in 4 hours
    location: 'Woodstock',
    distance: 2.1,
    vendor: vendors[0],
    description: 'A celebration of local craft gins. Tastings, food pairings, and live music.'
  },
  {
    id: 'e2',
    title: 'Sunset Acoustic Session',
    coverImageUrl: 'https://picsum.photos/id/1015/800/1200',
    category: EventCategory.Music,
    startTime: new Date(Date.now() + 1 * 60 * 60 * 1000), // Starts in 1 hour
    endTime: new Date(Date.now() + 3 * 60 * 60 * 1000), // Ends in 3 hours
    location: 'Camps Bay Beach',
    distance: 8.5,
    vendor: vendors[1],
    description: 'Enjoy chilled acoustic music as the sun sets over the Atlantic. Bring a blanket!'
  },
  {
    id: 'e3',
    title: 'First Thursdays Art Walk',
    coverImageUrl: 'https://picsum.photos/id/103/800/1200',
    category: EventCategory.Art,
    startTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
    endTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
    location: 'City Centre',
    distance: 4.3,
    vendor: vendors[2],
    description: 'Explore the vibrant art scene of Cape Town. Galleries stay open late with special exhibits.'
  },
  {
    id: 'e4',
    title: 'Oranjezicht City Farm Market',
    coverImageUrl: 'https://picsum.photos/id/292/800/1200',
    category: EventCategory.Market,
    startTime: new Date(Date.now() - 3 * 60 * 60 * 1000),
    endTime: new Date(Date.now() + 3 * 60 * 60 * 1000),
    location: 'V&A Waterfront',
    distance: 5.0,
    vendor: vendors[3],
    description: 'The best local produce, artisanal foods, and friendly faces. A weekend ritual!'
  },
  {
    id: 'e5',
    title: 'Vintage Kilo Sale',
    coverImageUrl: 'https://picsum.photos/id/431/800/1200',
    category: EventCategory.Vintage,
    startTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
    endTime: new Date(Date.now() + 30 * 60 * 60 * 1000),
    location: 'Observatory',
    distance: 3.2,
    vendor: vendors[4],
    description: 'Fill a bag with unique vintage finds and pay by weight. A treasure hunter\'s dream!'
  },
  {
    id: 'e6',
    title: 'Pottery Workshop: Mugs',
    coverImageUrl: 'https://picsum.photos/id/102/800/1200',
    category: EventCategory.Workshop,
    startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // In 2 days
    endTime: new Date(Date.now() + (2 * 24 + 3) * 60 * 60 * 1000), // 3 hours long
    location: 'Sea Point',
    distance: 7.1,
    vendor: vendors[2],
    description: 'Learn the basics of pottery and create your own custom mug. All materials provided.'
  },
  {
    id: 'e7',
    title: 'Beach Cleanup & Coffee',
    coverImageUrl: 'https://picsum.photos/id/1020/800/1200',
    category: EventCategory.Market, // Using market as a proxy for community
    startTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000), // In 4 days
    endTime: new Date(Date.now() + (4 * 24 + 2) * 60 * 60 * 1000), // 2 hours long
    location: 'Muizenberg Beach',
    distance: 22.4,
    vendor: vendors[5],
    description: 'Join us for a morning of cleaning up the beach, followed by a free coffee for all volunteers.'
  }
];

export const CATEGORIES: EventCategory[] = [
  EventCategory.Food,
  EventCategory.Music,
  EventCategory.Art,
  EventCategory.Market,
  EventCategory.Vintage,
  EventCategory.Workshop
];

export const DUMMY_USER: User = {
  name: 'Alex Jordan',
  avatarUrl: 'https://picsum.photos/id/237/200',
  favorites: ['e1', 'e3', 'e5'],
  checkIns: 3,
};
