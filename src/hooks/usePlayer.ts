import { useState, useRef, useCallback, useEffect } from 'react';
import Hls from 'hls.js';
import type { Channel } from '@/types';

interface UsePlayerReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  volume: number;
  isMuted: boolean;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  loadChannel: (channel: Channel) => void;
}

export function usePlayer(): UsePlayerReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  const cleanupHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }
  }, []);

  const loadChannel = useCallback(
    (channel: Channel) => {
      cleanupHls();
      setError(null);
      setIsLoading(true);

      const video = videoRef.current;
      if (!video) return;

      video.volume = isMuted ? 0 : volume;

      if (Hls.isSupported() && channel.stream_url) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 90,
        });

        hls.on(Hls.Events.MEDIA_ATTACHED, () => {
          hls.loadSource(channel.stream_url);
        });

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setIsLoading(false);
          video.play().catch(() => {
            setIsPlaying(false);
          });
          setIsPlaying(true);
        });

        hls.on(Hls.Events.ERROR, (_event, data) => {
          if (data.fatal) {
            setError('Stream failed to load. Please try another channel.');
            setIsLoading(false);
            setIsPlaying(false);
          }
        });

        hls.attachMedia(video);
        hlsRef.current = hls;
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = channel.stream_url;
        video.addEventListener('loadedmetadata', () => {
          setIsLoading(false);
          video.play().catch(() => {
            setIsPlaying(false);
          });
          setIsPlaying(true);
        });
      } else {
        setError('Your browser does not support HLS playback.');
        setIsLoading(false);
      }
    },
    [cleanupHls, isMuted, volume]
  );

  const play = useCallback(() => {
    videoRef.current?.play();
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    videoRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const setVolume = useCallback(
    (vol: number) => {
      const clamped = Math.max(0, Math.min(1, vol));
      setVolumeState(clamped);
      if (videoRef.current) {
        videoRef.current.volume = clamped;
      }
      if (clamped > 0 && isMuted) {
        setIsMuted(false);
      }
    },
    [isMuted]
  );

  const toggleMute = useCallback(() => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      setIsMuted(newMuted);
      videoRef.current.volume = newMuted ? 0 : volume;
    }
  }, [isMuted, volume]);

  useEffect(() => {
    return () => {
      cleanupHls();
    };
  }, [cleanupHls]);

  return {
    videoRef,
    isPlaying,
    isLoading,
    error,
    volume,
    isMuted,
    play,
    pause,
    togglePlay,
    setVolume,
    toggleMute,
    loadChannel,
  };
}
