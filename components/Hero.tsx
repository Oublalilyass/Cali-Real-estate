'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  SlidersHorizontal,
  MapPin,
  Home,
  Tag,
  ChevronDown,
  ChevronsUpDown,
  Volume2,
  VolumeX,
  Play,
  Pause,
} from 'lucide-react';
import { Language } from '@/lib/translations';
import { SearchFilters, City, PropertyType } from '@/types/property';

interface HeroProps {
  language: Language;
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onOpenFilterDrawer: () => void;
  onSearch: () => void;
}

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export default function Hero({
  language,
  filters,
  onFilterChange,
  onOpenFilterDrawer,
  onSearch,
}: HeroProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<any>(null);
  const budgetRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [isBudgetOpen, setIsBudgetOpen] = useState(false);

  const cities: City[] = ['Marrakech', 'Casablanca', 'Rabat'];
  const propertyTypes: PropertyType[] = [
    'Villa',
    'Riad',
    'Appartement',
    'Penthouse',
    'Projets neufs',
    'Terrains',
    'OFF Market',
  ];

  // Helper to send commands to YouTube player (via API or postMessage fallback)
  const sendYouTubeCommand = (func: string, args: any[] = []) => {
    if (playerRef.current && typeof playerRef.current[func] === 'function') {
      try {
        playerRef.current[func](...args);
        return;
      } catch {
        // Fallback to postMessage
      }
    }
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func, args }),
        '*'
      );
    }
  };

  useEffect(() => {
    // Dynamically load YouTube IFrame API script
    if (typeof window !== 'undefined' && !window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const initPlayer = () => {
      if (!window.YT || !window.YT.Player || playerRef.current) return;
      try {
        playerRef.current = new window.YT.Player('hero-yt-player', {
          events: {
            onReady: (event: any) => {
              try {
                event.target.mute();
                if (typeof event.target.setPlaybackQuality === 'function') {
                  event.target.setPlaybackQuality('hd1080');
                }
                event.target.playVideo();
                setIsPlaying(true);
                setIsMuted(true);
              } catch {
                // ignore
              }
            },
            onStateChange: (event: any) => {
              if (window.YT && event.data === window.YT.PlayerState.PLAYING) {
                if (typeof event.target.setPlaybackQuality === 'function') {
                  event.target.setPlaybackQuality('hd1080');
                }
                setIsPlaying(true);
              } else if (window.YT && event.data === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              } else if (window.YT && event.data === window.YT.PlayerState.ENDED) {
                event.target.playVideo();
              }
            },
          },
        });
      } catch {
        // Graceful fallback to postMessage
      }
    };

    if (typeof window !== 'undefined') {
      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (prev) prev();
          initPlayer();
        };
      }
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Close budget dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (budgetRef.current && !budgetRef.current.contains(event.target as Node)) {
        setIsBudgetOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Close budget dropdown on Escape
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsBudgetOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      sendYouTubeCommand('pauseVideo');
      setIsPlaying(false);
    } else {
      sendYouTubeCommand('playVideo');
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      sendYouTubeCommand('unMute');
      setIsMuted(false);
    } else {
      sendYouTubeCommand('mute');
      setIsMuted(true);
    }
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, city: e.target.value });
  };

  const handleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filters, type: e.target.value });
  };

  const hasBudgetFilter =
    filters.minPrice > 0 || (filters.maxPrice > 0 && filters.maxPrice < 10000000);

  const activeExtraFiltersCount =
    (filters.minBedrooms > 0 ? 1 : 0) +
    (filters.minSurface > 0 ? 1 : 0) +
    filters.options.length;

  return (
    <section className="relative z-30 w-full min-h-screen flex flex-col justify-end overflow-visible bg-stone-950 text-white">
      {/* Full-Screen Luxury Video Background (YouTube 0nLD3Zikplk - High Definition) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-stone-950">
        {/* High-res luxury mansion poster while video stream buffers */}
        <img
          src="/images/hero_mansion_yt.jpg"
          alt="Luxury $100M Estate Showcase"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
          referrerPolicy="no-referrer"
        />

        {/* Seamless cover viewport iframe container (16:9 ratio locked) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.78vh] min-w-full h-[56.25vw] min-h-full scale-105 pointer-events-none">
          <iframe
            ref={iframeRef}
            id="hero-yt-player"
            src="https://www.youtube-nocookie.com/embed/0nLD3Zikplk?autoplay=1&mute=1&controls=0&loop=1&playlist=0nLD3Zikplk&playsinline=1&rel=0&showinfo=0&modestbranding=1&enablejsapi=1&vq=hd1080"
            title="Inside a $100,000,000 Mansion Showcase"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0 pointer-events-none"
          />
        </div>

        {/* Minimalist editorial dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/50 pointer-events-none" />
      </div>

      {/* Video controls in bottom right */}
      <div className="absolute bottom-6 right-6 z-30 hidden md:flex items-center gap-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 text-xs text-stone-300 pointer-events-auto">
        <button
          type="button"
          onClick={togglePlay}
          className="hover:text-white transition-colors p-1"
          title={isPlaying ? 'Pause' : 'Lecture'}
          aria-label={isPlaying ? 'Pause' : 'Lecture'}
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
        </button>
        <span className="w-px h-3 bg-white/20" />
        <button
          type="button"
          onClick={toggleMute}
          className="hover:text-white transition-colors p-1"
          title={isMuted ? 'Activer le son' : 'Couper le son'}
          aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
        >
          {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
      </div>

      {/* Property Filter Bar matching screenshot: LOCALISATION, TYPES DE..., BUDGET (Min/Max), PLUS, RECHERCHER */}
      <div className="relative z-40 max-w-5xl w-full mx-auto px-4 sm:px-6 pb-16 md:pb-20 font-montserrat">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-[var(--color-surface)] text-[var(--color-text)] rounded-sm shadow-2xl border border-[var(--color-border)] overflow-visible"
        >
          <div className="flex flex-col lg:flex-row items-stretch divide-y lg:divide-y-0 lg:divide-x divide-[var(--color-border)]">
            {/* 1. LOCALISATION */}
            <div className="relative flex-1 flex items-center justify-between gap-2 px-4 py-3.5 hover:bg-[var(--color-background)]/50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2.5 min-w-0">
                <MapPin size={17} className="text-[var(--color-primary)] shrink-0" />
                <span className="text-xs uppercase tracking-wider font-medium text-[var(--color-text)] truncate">
                  {filters.city
                    ? filters.city.toUpperCase()
                    : language === 'FR'
                    ? 'LOCALISATION'
                    : 'LOCATION'}
                </span>
              </div>
              <ChevronsUpDown
                size={14}
                className="text-[var(--color-text-muted)] shrink-0 group-hover:text-[var(--color-text)] transition-colors"
              />
              <select
                value={filters.city}
                onChange={handleCityChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Localisation"
              >
                <option value="">
                  {language === 'FR' ? 'Toutes les localisations' : 'All locations'}
                </option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* 2. TYPES DE... */}
            <div className="relative flex-1 flex items-center justify-between gap-2 px-4 py-3.5 hover:bg-[var(--color-background)]/50 transition-colors cursor-pointer group">
              <div className="flex items-center gap-2.5 min-w-0">
                <Home size={17} className="text-[var(--color-primary)] shrink-0" />
                <span className="text-xs uppercase tracking-wider font-medium text-[var(--color-text)] truncate">
                  {filters.type
                    ? filters.type.toUpperCase()
                    : language === 'FR'
                    ? 'TYPES DE...'
                    : 'PROPERTY TYPE'}
                </span>
              </div>
              <ChevronDown
                size={14}
                className="text-[var(--color-text-muted)] shrink-0 group-hover:text-[var(--color-text)] transition-colors"
              />
              <select
                value={filters.type}
                onChange={handleTypeChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                aria-label="Types de bien"
              >
                <option value="">
                  {language === 'FR' ? 'Tous les types de biens' : 'All property types'}
                </option>
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. BUDGET (with Min / Max popup card exactly like picture) */}
            <div ref={budgetRef} className={`relative flex-1 ${isBudgetOpen ? 'z-50' : 'z-10'}`}>
              <button
                type="button"
                onClick={() => setIsBudgetOpen(!isBudgetOpen)}
                className={`w-full h-full flex items-center justify-between gap-2 px-4 py-3.5 hover:bg-[var(--color-background)]/50 transition-colors cursor-pointer ${
                  isBudgetOpen ? 'bg-[var(--color-background)]/70' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Tag size={17} className="text-[var(--color-primary)] shrink-0" />
                  <span className="text-xs uppercase tracking-wider font-medium text-[var(--color-text)] truncate">
                    {hasBudgetFilter
                      ? `${
                          filters.minPrice > 0
                            ? filters.minPrice >= 1000000
                              ? `${filters.minPrice / 1000000}M`
                              : `${filters.minPrice / 1000}k`
                            : '0'
                        } – ${
                          filters.maxPrice < 10000000
                            ? filters.maxPrice >= 1000000
                              ? `${filters.maxPrice / 1000000}M€`
                              : `${filters.maxPrice / 1000}k€`
                            : 'MAX'
                        }`
                      : 'BUDGET'}
                  </span>
                </div>
                <ChevronDown
                  size={14}
                  className={`text-[var(--color-text-muted)] shrink-0 transition-transform duration-200 ${
                    isBudgetOpen ? 'rotate-180 text-[var(--color-primary)]' : ''
                  }`}
                />
              </button>

              {/* Min / Max Popover card matching user screenshot & respecting root colors */}
              {isBudgetOpen && (
                <div className="absolute top-full left-0 sm:-left-4 lg:left-0 mt-2 bg-[var(--color-surface)] text-[var(--color-text)] rounded-sm border border-[var(--color-border)] shadow-2xl p-5 w-80 sm:w-84 space-y-4 z-50 font-montserrat animate-in fade-in slide-in-from-top-1 duration-150">
                  {/* Row 1: Budget min */}
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs text-[var(--color-heading)] font-medium">
                      {language === 'FR' ? 'Budget min' : 'Min budget'}
                    </label>
                    <div className="relative flex items-center w-36 sm:w-40 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm focus-within:border-[var(--color-primary)] focus-within:ring-1 focus-within:ring-[var(--color-primary)]/20 transition-all shadow-2xs">
                      <input
                        type="number"
                        min={0}
                        step={50000}
                        placeholder="0"
                        value={filters.minPrice > 0 ? filters.minPrice : ''}
                        onChange={(e) => {
                          const val = e.target.value === '' ? 0 : Math.max(0, Number(e.target.value));
                          onFilterChange({ ...filters, minPrice: val });
                        }}
                        className="w-full h-8 px-2.5 text-xs text-[var(--color-text)] bg-transparent focus:outline-none placeholder:text-[var(--color-text-muted)]/50"
                      />
                      <span className="pr-2.5 text-xs text-[var(--color-text-muted)] font-medium select-none">
                        €
                      </span>
                    </div>
                  </div>

                  {/* Row 2: Budget max */}
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs text-[var(--color-heading)] font-medium">
                      {language === 'FR' ? 'Budget max' : 'Max budget'}
                    </label>
                    <div className="relative flex items-center w-36 sm:w-40 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm focus-within:border-[var(--color-primary)] focus-within:ring-1 focus-within:ring-[var(--color-primary)]/20 transition-all shadow-2xs">
                      <input
                        type="number"
                        min={0}
                        step={50000}
                        placeholder={language === 'FR' ? 'Illimité' : 'Unlimited'}
                        value={filters.maxPrice < 10000000 && filters.maxPrice > 0 ? filters.maxPrice : ''}
                        onChange={(e) => {
                          const val = e.target.value === '' ? 10000000 : Math.max(0, Number(e.target.value));
                          onFilterChange({ ...filters, maxPrice: val });
                        }}
                        className="w-full h-8 px-2.5 text-xs text-[var(--color-text)] bg-transparent focus:outline-none placeholder:text-[var(--color-text-muted)]/50"
                      />
                      <span className="pr-2.5 text-xs text-[var(--color-text-muted)] font-medium select-none">
                        €
                      </span>
                    </div>
                  </div>

                  {/* Quick presets row */}
                  <div className="pt-2 border-t border-[var(--color-border)]/60 flex flex-wrap gap-1.5 text-[11px]">
                    {[
                      { label: '< 1M€', min: 0, max: 1000000 },
                      { label: '1M€ - 3M€', min: 1000000, max: 3000000 },
                      { label: '3M€ - 6M€', min: 3000000, max: 6000000 },
                      { label: '> 6M€', min: 6000000, max: 10000000 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => onFilterChange({ ...filters, minPrice: preset.min, maxPrice: preset.max })}
                        className="px-2 py-1 rounded-[2px] bg-[var(--color-background)] hover:bg-[var(--color-background-alt)] text-[var(--color-text)] text-[10px] tracking-wide border border-[var(--color-border)]/50 transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>

                  {/* Footer with Clear and Apply buttons */}
                  <div className="pt-2.5 border-t border-[var(--color-border)] flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => onFilterChange({ ...filters, minPrice: 0, maxPrice: 10000000 })}
                      className={`text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors cursor-pointer font-medium ${
                        !hasBudgetFilter ? 'invisible pointer-events-none' : ''
                      }`}
                    >
                      {language === 'FR' ? 'Effacer' : 'Clear'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsBudgetOpen(false)}
                      className="px-3.5 py-1.5 rounded-sm bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs font-medium tracking-wide transition-colors cursor-pointer shadow-sm"
                    >
                      {language === 'FR' ? 'Appliquer' : 'Apply'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* 4. PLUS */}
            <button
              type="button"
              onClick={onOpenFilterDrawer}
              className="flex items-center justify-between lg:justify-center gap-2.5 px-4 py-3.5 hover:bg-[var(--color-background)]/50 text-[var(--color-text)] transition-colors text-xs uppercase tracking-wider font-medium cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={17} className="text-[var(--color-primary)] shrink-0" />
                <span>PLUS</span>
              </div>
              {activeExtraFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[var(--color-primary)] text-white text-[10px] font-bold flex items-center justify-center">
                  {activeExtraFiltersCount}
                </span>
              )}
            </button>

            {/* 5. RECHERCHER */}
            <button
              type="button"
              onClick={onSearch}
              className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] transition-all duration-300 text-xs uppercase tracking-wider font-medium shadow-sm group cursor-pointer lg:rounded-r-sm"
            >
              <span>{language === 'FR' ? 'RECHERCHER' : 'SEARCH'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
