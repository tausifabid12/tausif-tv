import { useState, useEffect, useCallback } from 'react';
import type { Channel } from '@/types';
import { fetchChannels, groupChannelsByCategory, searchChannels, getFeaturedChannels } from '@/lib/api';

interface UseChannelsReturn {
  channels: Channel[];
  groupedChannels: Record<string, Channel[]>;
  featuredChannels: Channel[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
  search: (query: string) => Channel[];
}

export function useChannels(): UseChannelsReturn {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadChannels = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchChannels();
      setChannels(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load channels');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadChannels();
  }, [loadChannels]);

  const groupedChannels = groupChannelsByCategory(channels);
  const featuredChannels = getFeaturedChannels(channels);

  const search = useCallback(
    (query: string) => searchChannels(channels, query),
    [channels]
  );

  return {
    channels,
    groupedChannels,
    featuredChannels,
    isLoading,
    error,
    refetch: loadChannels,
    search,
  };
}
