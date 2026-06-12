import { useState, useEffect, useMemo, useCallback } from 'react';
import { AmbientLight } from '@/components/AmbientLight';
import { Navigation } from '@/components/Navigation';
import { HeroBanner } from '@/components/HeroBanner';
import { CategoryRow } from '@/components/CategoryRow';
import { SearchModal } from '@/components/SearchModal';
import { MiniPlayer } from '@/components/MiniPlayer';
import { PlayerPage } from '@/components/PlayerPage';
import { useChannels } from '@/hooks/useChannels';
import { CATEGORY_ORDER } from '@/types';
import type { Channel } from '@/types';
import { Loader2, Radio, RefreshCw } from 'lucide-react';

type AppView = 'home' | 'player';

function App() {
  const { channels, groupedChannels, featuredChannels, isLoading, error, refetch } =
    useChannels();

  const [view, setView] = useState<AppView>('home');
  const [activeSection, setActiveSection] = useState('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentChannel, setCurrentChannel] = useState<Channel | null>(null);
  const [isMiniPlayerOpen, setIsMiniPlayerOpen] = useState(false);

  // Handle keyboard shortcut for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Intersection observer for active section tracking
  useEffect(() => {
    if (view !== 'home') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [view]);

  const handlePlayChannel = useCallback(
    (channel: Channel) => {
      setCurrentChannel(channel);
      setIsMiniPlayerOpen(true);
    },
    []
  );

  const handleExpandPlayer = useCallback(() => {
    setView('player');
    setIsMiniPlayerOpen(false);
  }, []);

  const handleBackFromPlayer = useCallback(() => {
    setView('home');
    setIsMiniPlayerOpen(true);
  }, []);

  const handleCloseMiniPlayer = useCallback(() => {
    setIsMiniPlayerOpen(false);
    setCurrentChannel(null);
  }, []);

  const relatedChannels = useMemo(() => {
    if (!currentChannel) return [];
    return channels
      .filter(
        (ch) =>
          ch.category === currentChannel.category && ch.id !== currentChannel.id
      )
      .slice(0, 8);
  }, [currentChannel, channels]);

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center mx-auto mb-6 animate-pulse">
            <Radio className="w-8 h-8 text-white" />
          </div>
          <div className="flex items-center gap-3 justify-center text-gray-400">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span className="text-sm">Loading channels...</span>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 rounded-2xl bg-red-600/20 flex items-center justify-center mx-auto mb-6">
            <Radio className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">
            Failed to Load Channels
          </h2>
          <p className="text-sm text-gray-400 mb-6">{error}</p>
          <button
            onClick={refetch}
            className="inline-flex items-center gap-2 px-6 py-2 bg-red-600 text-white rounded-full text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Player View
  if (view === 'player' && currentChannel) {
    return (
      <>
        <AmbientLight />
        <PlayerPage
          channel={currentChannel}
          relatedChannels={relatedChannels}
          onBack={handleBackFromPlayer}
          onPlayChannel={(channel) => {
            setCurrentChannel(channel);
          }}
        />
      </>
    );
  }

  // Home View
  return (
    <div className="min-h-screen bg-[#030712] relative">
      <AmbientLight />

      {/* Navigation */}
      <Navigation
        onSearchOpen={() => setIsSearchOpen(true)}
        activeSection={activeSection}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        channels={channels}
        onPlayChannel={handlePlayChannel}
      />

      {/* Hero Section */}
      <HeroBanner
        featuredChannels={featuredChannels}
        onPlayChannel={handlePlayChannel}
      />

      {/* Category Rows */}
      <div className="relative z-10 bg-[#030712]">
        {CATEGORY_ORDER.map((category) => {
          const categoryChannels = groupedChannels[category] || [];
          if (categoryChannels.length === 0) return null;

          const sectionId = category.toLowerCase().replace(/\s+/g, '-');

          return (
            <CategoryRow
              key={category}
              id={sectionId}
              title={category}
              channels={categoryChannels}
              onPlayChannel={handlePlayChannel}
            />
          );
        })}

        {/* Footer */}
        <footer className="px-6 lg:px-12 py-12 border-t border-white/5">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
                <Radio className="w-5 h-5 text-white" />
              </div>
              <span className="aurora-text text-lg font-bold">StreamVerse</span>
            </div>

            <div className="flex items-center gap-8 text-sm text-gray-500">
              <span>Home</span>
              <span>Sports</span>
              <span>Movies</span>
              <span>News</span>
              <span>Cartoon</span>
            </div>

            <p className="text-xs text-gray-600">
              StreamVerse IPTV Player. All streams are publicly available.
            </p>
          </div>
        </footer>
      </div>

      {/* Mini Player */}
      {isMiniPlayerOpen && currentChannel && (
        <MiniPlayer
          channel={currentChannel}
          onClose={handleCloseMiniPlayer}
          onExpand={handleExpandPlayer}
        />
      )}
    </div>
  );
}

export default App;
