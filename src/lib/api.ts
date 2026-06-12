import type { Channel } from '@/types';

const IPTV_API_URL = 'https://raw.githubusercontent.com/istiakrahman15/iptv-api/main/worldcup%20iptv.json';

export async function fetchChannels(): Promise<Channel[]> {
  const response = await fetch(IPTV_API_URL, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch channels: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  return data.map((item: Record<string, string>, index: number) => ({
    id: `channel-${index}`,
    name: item.name || 'Unknown Channel',
    logo: item.logo || '',
    stream_url: item.stream_url || '',
    category: item.category || 'Uncategorized',
  }));
}

export function groupChannelsByCategory(channels: Channel[]): Record<string, Channel[]> {
  const grouped: Record<string, Channel[]> = {};

  for (const channel of channels) {
    const category = channel.category || 'Uncategorized';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(channel);
  }

  return grouped;
}

export function searchChannels(channels: Channel[], query: string): Channel[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return channels;

  return channels.filter(
    (channel) =>
      channel.name.toLowerCase().includes(lowerQuery) ||
      channel.category.toLowerCase().includes(lowerQuery)
  );
}

export function getFeaturedChannels(channels: Channel[]): Channel[] {
  const featuredCategories = ['Sports', 'News', 'Entertainment'];
  return channels.filter((ch) => featuredCategories.includes(ch.category)).slice(0, 6);
}
