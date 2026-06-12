import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { Play, Radio } from 'lucide-react';
import type { Channel } from '@/types';

interface ChannelCardProps {
  channel: Channel;
  onPlay: (channel: Channel) => void;
  index: number;
}

export function ChannelCard({ channel, onPlay, index }: ChannelCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgContainerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseEnter = () => {
      setIsHovered(true);
      gsap.to(card, {
        scale: 1.05,
        duration: 0.3,
        ease: 'cubic-bezier(0.25, 1, 0.5, 1)',
      });
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
      gsap.to(card, {
        scale: 1,
        duration: 0.3,
        ease: 'cubic-bezier(0.25, 1, 0.5, 1)',
      });
      if (imgContainerRef.current) {
        gsap.to(imgContainerRef.current, {
          scale: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
      }
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`flex-shrink-0 w-[240px] lg:w-[280px] cursor-pointer group animate-fade-in-up ${
        isHovered ? 'card-glow z-10' : ''
      }`}
      style={{
        animationDelay: `${index * 0.05}s`,
        animationFillMode: 'both',
      }}
      onClick={() => onPlay(channel)}
    >
      <div className="relative aspect-video rounded-lg overflow-hidden bg-[#111827]">
        {/* Card Image Container */}
        <div ref={imgContainerRef} className="card-img-container">
          {!imageLoaded && (
            <div className="absolute inset-0 skeleton-shimmer" />
          )}
          <img
            src={channel.logo || '/placeholder-channel.png'}
            alt={channel.name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              setImageLoaded(true);
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          {/* Fallback for missing logos */}
          {!channel.logo && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#111827]">
              <Radio className="w-12 h-12 text-gray-600" />
            </div>
          )}
        </div>

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-colors duration-300">
            <Play className="w-7 h-7 text-white fill-current ml-1" />
          </div>
        </div>

        {/* Live Badge */}
        <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-600/90 backdrop-blur-sm">
          <span className="live-dot w-1.5 h-1.5 rounded-full bg-white" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-white">
            Live
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-2 right-2 px-2 py-1 rounded-full glass-surface">
          <span className="text-[10px] font-medium text-white/80">
            {channel.category}
          </span>
        </div>
      </div>

      {/* Channel Info */}
      <div className="mt-2 px-1">
        <h3 className="text-sm font-medium text-white truncate group-hover:text-red-400 transition-colors duration-300">
          {channel.name}
        </h3>
      </div>
    </div>
  );
}
