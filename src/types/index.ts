export interface Channel {
  id: string;
  name: string;
  logo: string;
  stream_url: string;
  category: string;
  thumbnail?: string;
}

export interface Category {
  name: string;
  channels: Channel[];
}

export type CategoryKey = 'Sports' | 'Entertainment' | 'Movies' | 'Music' | 'Cartoon' | 'Bangladesh' | 'News' | 'Documentary';

export const CATEGORY_ORDER: CategoryKey[] = [
  'Sports',
  'Entertainment',
  'Movies',
  'Cartoon',
  'Music',
  'Bangladesh',
  'News',
  'Documentary',
];

export const CATEGORY_THUMBNAILS: Record<string, string> = {
  Sports: '/thumb-cricket.jpg',
  Entertainment: '/hero-entertainment.jpg',
  Movies: '/thumb-movies.jpg',
  Cartoon: '/thumb-cartoon.jpg',
  Music: '/hero-entertainment.jpg',
  Bangladesh: '/hero-news.jpg',
  News: '/hero-news.jpg',
  Documentary: '/hero-sports.jpg',
};

export interface PlayerState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  isFullscreen: boolean;
  isLoading: boolean;
  error: string | null;
}
