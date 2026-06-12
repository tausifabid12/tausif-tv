import { useEffect } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Radio,
} from 'lucide-react';
import type { Channel } from '@/types';
import { usePlayer } from '@/hooks/usePlayer';
import { ChannelCard } from './ChannelCard';

interface PlayerPageProps {
  channel: Channel;
  relatedChannels: Channel[];
  onBack: () => void;
  onPlayChannel: (channel: Channel) => void;
}

export function PlayerPage({
  channel,
  relatedChannels,
  onBack,
  onPlayChannel,
}: PlayerPageProps) {
  const {
    videoRef,
    isPlaying,
    isLoading,
    error,
    isMuted,
    togglePlay,
    toggleMute,
    loadChannel,
  } = usePlayer();

  useEffect(() => {
    if (channel) {
      loadChannel(channel);
    }
  }, [channel, loadChannel]);

  const toggleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      video.requestFullscreen();
    }
  };

  return (
    <div className="min-h-screen bg-[#030712]">
      {/* Main Player */}
      <div className="relative w-full aspect-video bg-black max-h-[70vh]">
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          playsInline
          muted={isMuted}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90">
            <Loader2 className="w-12 h-12 text-red-500 animate-spin mb-4" />
            <p className="text-sm text-gray-400">Loading stream...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 p-8 text-center">
            <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              Stream Unavailable
            </h3>
            <p className="text-sm text-gray-400 max-w-md mb-6">
              {error} This could be due to network issues or the stream being
              temporarily offline.
            </p>
            <button
              onClick={() => loadChannel(channel)}
              className="px-6 py-2 bg-red-600 text-white rounded-full text-sm font-medium hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Channel Logo (when not playing) */}
        {!isPlaying && !isLoading && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70">
            {channel.logo ? (
              <img
                src={channel.logo}
                alt={channel.name}
                className="max-w-[200px] max-h-[120px] object-contain mb-6 opacity-60"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <Radio className="w-24 h-24 text-gray-700 mb-6" />
            )}
            <p className="text-gray-500 text-sm">Click play to start streaming</p>
          </div>
        )}

        {/* Top Bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-white hover:text-red-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back to Browse</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Live Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-600/90">
              <span className="live-dot w-2 h-2 rounded-full bg-white" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Live
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Controls */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
          {/* Progress Bar (decorative for live) */}
          <div className="w-full h-1 bg-white/20 rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-red-600 rounded-full animate-pulse" style={{ width: '100%' }} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {/* Play/Pause */}
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black hover:bg-gray-100 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                )}
              </button>

              {/* Channel Info */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#111827] flex items-center justify-center overflow-hidden">
                  {channel.logo ? (
                    <img
                      src={channel.logo}
                      alt={channel.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <Radio className="w-5 h-5 text-gray-600" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{channel.name}</p>
                  <p className="text-xs text-gray-400">{channel.category}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Mute */}
              <button
                onClick={toggleMute}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>

              {/* Fullscreen */}
              <button
                onClick={toggleFullscreen}
                className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
              >
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Details */}
      <div className="px-6 lg:px-12 py-8">
        <div className="flex items-start gap-6 mb-8">
          <div className="w-20 h-20 rounded-xl bg-[#111827] flex items-center justify-center overflow-hidden flex-shrink-0">
            {channel.logo ? (
              <img
                src={channel.logo}
                alt={channel.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            ) : (
              <Radio className="w-10 h-10 text-gray-600" />
            )}
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{channel.name}</h1>
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-red-600/20 text-red-400 text-sm font-medium">
                {channel.category}
              </span>
              <span className="text-sm text-gray-500">Live Stream</span>
            </div>
          </div>
        </div>

        {/* Related Channels */}
        {relatedChannels.length > 0 && (
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">
              More from {channel.category}
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {relatedChannels.map((ch, index) => (
                <ChannelCard
                  key={ch.id}
                  channel={ch}
                  onPlay={onPlayChannel}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
