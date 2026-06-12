import { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, Play, Radio } from 'lucide-react';
import type { Channel } from '@/types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  channels: Channel[];
  onPlayChannel: (channel: Channel) => void;
}

export function SearchModal({ isOpen, onClose, channels, onPlayChannel }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase().trim();
    return channels.filter(
      (channel) =>
        channel.name.toLowerCase().includes(lowerQuery) ||
        channel.category.toLowerCase().includes(lowerQuery)
    ).slice(0, 20);
  }, [query, channels]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl mx-4 animate-fade-in-up">
        <div className="glass-surface rounded-2xl overflow-hidden">
          {/* Search Input */}
          <div className="flex items-center gap-4 px-6 py-4 border-b border-white/10">
            <Search className="w-6 h-6 text-gray-400 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search channels, categories..."
              className="flex-1 bg-transparent text-lg text-white placeholder-gray-500 outline-none"
            />
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results */}
          <div className="max-h-[50vh] overflow-y-auto">
            {query.trim() === '' ? (
              <div className="px-6 py-8 text-center text-gray-500">
                <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Start typing to search channels</p>
                <p className="text-xs mt-1 text-gray-600">
                  Try &quot;Sports&quot;, &quot;News&quot;, or a channel name
                </p>
              </div>
            ) : results.length === 0 ? (
              <div className="px-6 py-8 text-center text-gray-500">
                <Radio className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">No channels found</p>
                <p className="text-xs mt-1 text-gray-600">
                  Try a different search term
                </p>
              </div>
            ) : (
              <div className="py-2">
                <div className="px-6 py-2 text-xs text-gray-500 uppercase tracking-wider">
                  {results.length} result{results.length !== 1 ? 's' : ''}
                </div>
                {results.map((channel) => (
                  <button
                    key={channel.id}
                    onClick={() => {
                      onPlayChannel(channel);
                      onClose();
                    }}
                    className="w-full flex items-center gap-4 px-6 py-3 hover:bg-white/5 transition-colors text-left group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#111827] flex items-center justify-center flex-shrink-0 overflow-hidden">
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
                        <Radio className="w-6 h-6 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate group-hover:text-red-400 transition-colors">
                        {channel.name}
                      </p>
                      <p className="text-xs text-gray-500">{channel.category}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
