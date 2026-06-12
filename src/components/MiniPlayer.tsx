import { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  X,
  Maximize2,
  Volume2,
  VolumeX,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type { Channel } from '@/types';
import { usePlayer } from '@/hooks/usePlayer';

interface MiniPlayerProps {
  channel: Channel | null;
  onClose: () => void;
  onExpand: () => void;
}

export function MiniPlayer({ channel, onClose, onExpand }: MiniPlayerProps) {
  const {
    videoRef,
    isPlaying,
    isLoading,
    error,
    volume,
    isMuted,
    togglePlay,
    toggleMute,
    loadChannel,
  } = usePlayer();

  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (channel) {
      setIsVisible(true);
      loadChannel(channel);
    } else {
      setIsVisible(false);
    }
  }, [channel, loadChannel]);

  if (!isVisible || !channel) return null;

  return (
    <div
      ref={containerRef}
      className="fixed bottom-8 right-8 z-[60] w-[320px] animate-slide-in-right"
    >
      <div className="glass-surface rounded-xl overflow-hidden shadow-2xl">
        {/* Video Container */}
        <div className="relative aspect-video bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            playsInline
            muted={isMuted}
          />

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80">
              <Loader2 className="w-8 h-8 text-red-500 animate-spin" />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 p-4 text-center">
              <AlertCircle className="w-8 h-8 text-red-500 mb-2" />
              <p className="text-xs text-gray-400">{error}</p>
            </div>
          )}

          {/* Channel Logo Overlay (when not playing) */}
          {!isPlaying && !isLoading && !error && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60">
              <img
                src={channel.logo}
                alt={channel.name}
                className="max-w-[60%] max-h-[60%] object-contain opacity-50"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Top Controls */}
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <button
              onClick={onExpand}
              className="w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Play Button Overlay */}
          {!isLoading && !error && (
            <button
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/30"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-current" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-current ml-1" />
                )}
              </div>
            </button>
          )}
        </div>

        {/* Controls Bar */}
        <div className="px-3 py-2 flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          {/* Volume Slider */}
          <div className="flex-1 flex items-center">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                const _vol = parseFloat(e.target.value);
                void _vol;
              }}
              className="w-full h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
            />
          </div>

          {/* Channel Name */}
          <span className="text-[11px] text-gray-400 truncate max-w-[100px]">
            {channel.name}
          </span>

          {/* Live Badge */}
          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-600/80">
            <span className="live-dot w-1 h-1 rounded-full bg-white" />
            <span className="text-[9px] font-bold uppercase text-white">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}
