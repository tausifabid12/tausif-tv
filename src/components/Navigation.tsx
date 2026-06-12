import { useState, useEffect } from 'react';
import { Search, Home, Tv, Film, Music, Newspaper, Gamepad2, Globe } from 'lucide-react';

interface NavigationProps {
  onSearchOpen: () => void;
  activeSection?: string;
}

const navLinks = [
  { label: 'Home', icon: Home, href: '#home' },
  { label: 'Sports', icon: Tv, href: '#sports' },
  { label: 'Movies', icon: Film, href: '#movies' },
  { label: 'Music', icon: Music, href: '#music' },
  { label: 'News', icon: Newspaper, href: '#news' },
  { label: 'Kids', icon: Gamepad2, href: '#kids' },
  { label: 'International', icon: Globe, href: '#international' },
];

export function Navigation({ onSearchOpen, activeSection = 'home' }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'glass-surface border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 lg:px-12 h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
            <Tv className="w-5 h-5 text-white" />
          </div>
          <span className="aurora-text text-xl font-bold tracking-tight">
            StreamVerse
          </span>
        </div>

        {/* Nav Links - Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.href)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </button>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onSearchOpen}
            className="w-10 h-10 rounded-full glass-surface flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300"
          >
            <Search className="w-5 h-5" />
          </button>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-sm font-semibold">
            SV
          </div>
        </div>
      </div>
    </nav>
  );
}
