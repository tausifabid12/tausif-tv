import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ChannelCard } from './ChannelCard';
import type { Channel } from '@/types';

interface CategoryRowProps {
  title: string;
  channels: Channel[];
  id: string;
  onPlayChannel: (channel: Channel) => void;
}

export function CategoryRow({ title, channels, id, onPlayChannel }: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = direction === 'left' ? -400 : 400;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  if (channels.length === 0) return null;

  return (
    <section id={id} className="py-6 relative group/row">
      {/* Section Header */}
      <div className="flex items-center justify-between px-6 lg:px-12 mb-4">
        <h2 className="text-2xl font-semibold text-white tracking-tight">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full glass-surface flex items-center justify-center text-white opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hover:bg-white/20"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full glass-surface flex items-center justify-center text-white opacity-0 group-hover/row:opacity-100 transition-opacity duration-300 hover:bg-white/20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scroll Track */}
      <div
        ref={scrollRef}
        className="scroll-track"
      >
        {channels.map((channel, index) => (
          <ChannelCard
            key={channel.id}
            channel={channel}
            onPlay={onPlayChannel}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
