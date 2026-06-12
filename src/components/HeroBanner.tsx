import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Plus, Info } from 'lucide-react';
import type { Channel } from '@/types';

gsap.registerPlugin(ScrollTrigger);

interface HeroBannerProps {
  featuredChannels: Channel[];
  onPlayChannel: (channel: Channel) => void;
}

const heroImages = [
  '/hero-sports.jpg',
  '/hero-entertainment.jpg',
  '/hero-news.jpg',
];

const heroTitles = [
  'Live Sports Action',
  'World Entertainment',
  'Breaking News 24/7',
];

const heroDescriptions = [
  'Watch live sports from around the world. From football to cricket, never miss a moment of the action.',
  'The best movies, shows, and series from global entertainment channels. Stream anytime, anywhere.',
  'Stay informed with real-time news coverage from top international broadcasters.',
];

export function HeroBanner({ featuredChannels, onPlayChannel }: HeroBannerProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const container = heroRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const images = container.querySelectorAll<HTMLImageElement>('.hero-zoom-img');
    if (images.length === 0) return;

    let currentIdx = 0;
    let currentEffect: { timeline: gsap.core.Timeline; prevImage: Element; activeImage: Element } | null = null;
    let isAnimatingLocal = false;

    const zoomRevealEffect = ({
      prevImage,
      activeImage,
    }: {
      prevImage: Element;
      activeImage: Element;
    }) => {
      gsap.defaults({ duration: 1.4, ease: 'expo.inOut' });

      const tl = gsap.timeline({
        defaults: { duration: 1.4, ease: 'expo.inOut' },
        paused: true,
      });

      const scale = 100;

      gsap.set(prevImage, { scale: 1, autoAlpha: 1 });
      gsap.set(activeImage, { autoAlpha: 0 });

      tl.fromTo(
        container,
        { scale: 1 },
        { scale, duration: 2.2 }
      );
      tl.fromTo(
        activeImage,
        { scale: scale, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1 },
        '<'
      );
      tl.add(() => gsap.set(prevImage, { autoAlpha: 0 }), '<+=0.75');

      return { timeline: tl, prevImage, activeImage };
    };

    const animateSlide = () => {
      if (isAnimatingLocal) return;
      isAnimatingLocal = true;
      setIsAnimating(true);

      const nextIndex = (currentIdx + 1) % images.length;
      const effect = zoomRevealEffect({
        prevImage: images[currentIdx],
        activeImage: images[nextIndex],
      });
      currentEffect = effect;

      effect.timeline.add(() => {
        currentIdx = nextIndex;
        setCurrentImageIndex(currentIdx);
        isAnimatingLocal = false;
        setIsAnimating(false);
      });
      effect.timeline.restart();
    };

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: '+=200%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (self.progress > 0.3 && self.direction === 1 && !isAnimatingLocal) {
          animateSlide();
        }
      },
    });

    return () => {
      gsap.killTweensOf([container, images]);
      trigger.kill();
      if (currentEffect) {
        currentEffect.timeline.kill();
      }
    };
  }, []);

  const currentChannel = featuredChannels[currentImageIndex] || null;

  return (
    <div id="home" ref={heroRef} className="hero-container">
      {/* Background Images */}
      <div className="hero-img-wrapper">
        {heroImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Hero background ${index + 1}`}
            className="hero-zoom-img"
            style={{ opacity: index === 0 ? 1 : 0 }}
          />
        ))}
      </div>

      {/* Dark Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/50 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/80 via-transparent to-transparent z-[1]" />

      {/* Hero Content */}
      <div className="absolute bottom-[10%] left-0 right-0 z-[2] px-6 lg:px-12">
        <div className="max-w-2xl">
          {/* Live Badge */}
          <div className="flex items-center gap-2 mb-4">
            <span className="live-dot w-2 h-2 rounded-full bg-red-600" />
            <span className="text-red-500 text-xs font-semibold uppercase tracking-widest">
              Live Now
            </span>
          </div>

          {/* Title */}
          <h1
            key={`title-${currentImageIndex}`}
            className="text-5xl lg:text-7xl font-bold text-white mb-4 tracking-tight leading-tight animate-fade-in-up"
          >
            {heroTitles[currentImageIndex]}
          </h1>

          {/* Description */}
          <p
            key={`desc-${currentImageIndex}`}
            className="text-lg text-gray-300 mb-8 leading-relaxed animate-fade-in-up"
            style={{ animationDelay: '0.1s' }}
          >
            {heroDescriptions[currentImageIndex]}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: '0.2s' }}
          >
            {currentChannel && (
              <button
                onClick={() => onPlayChannel(currentChannel)}
                className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-semibold text-sm hover:bg-gray-100 transition-all duration-300 hover:scale-105"
              >
                <Play className="w-5 h-5 fill-current" />
                Watch Now
              </button>
            )}
            <button className="flex items-center gap-2 px-6 py-3 glass-surface text-white rounded-full font-medium text-sm hover:bg-white/10 transition-all duration-300">
              <Info className="w-5 h-5" />
              More Info
            </button>
            <button className="flex items-center gap-2 px-6 py-3 glass-surface text-white rounded-full font-medium text-sm hover:bg-white/10 transition-all duration-300">
              <Plus className="w-5 h-5" />
              My List
            </button>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 right-12 z-[2] flex items-center gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating && index !== currentImageIndex) {
                setCurrentImageIndex(index);
              }
            }}
            className={`h-1 rounded-full transition-all duration-500 ${
              index === currentImageIndex
                ? 'w-8 bg-red-600'
                : 'w-4 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
