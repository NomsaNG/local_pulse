
export enum EventCategory {
  Food = 'Food',
  Music = 'Music',
  Art = 'Art',
  Market = 'Market',
  Vintage = 'Vintage',
  Workshop = 'Workshop',
}

export interface Vendor {
  id: string;
  name: string;
  profileImageUrl: string;
  bio: string;
}

export interface Event {
  id: string;
  title: string;
  coverImageUrl: string;
  category: EventCategory;
  startTime: Date;
  endTime: Date;
  location: string;
  distance: number;
  vendor: Vendor;
  description: string;
}

export interface User {
  name: string;
  avatarUrl: string;
  favorites: string[]; // array of event IDs
  checkIns: number;
}
