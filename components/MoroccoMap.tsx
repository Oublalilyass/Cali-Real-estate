'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowRight, Star, Building2, Sparkles } from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { City } from '@/types/property';
import { PROPERTIES_DATA } from '@/lib/data/properties';

interface MoroccoMapProps {
  language: Language;
  onSelectCity: (city: City) => void;
}

export default function MoroccoMap({ language, onSelectCity }: MoroccoMapProps) {
  const [activeCity, setActiveCity] = useState<City>('Marrakech');
  const t = translations[language].map;

  // Geographic pin positioning on the complete unified Morocco map (no internal Sahara borders)
  const cityData: Record<
    City,
    {
      name: string;
      region: string;
      snippet: string;
      image: string;
      pinTop: string;  // % from top
      pinLeft: string; // % from left
      isCapital?: boolean;
    }
  > = {
    Rabat: {
      name: 'Rabat',
      region: language === 'FR' ? 'Capitale Diplomatique' : 'Diplomatic Capital',
      snippet: t.rabatSnippet,
      image: '/images/rabat.jpg',
      pinTop: '28.8%',
      pinLeft: '62%',
      isCapital: true,
    },
    Casablanca: {
      name: 'Casablanca',
      region: language === 'FR' ? 'Pôle Financier & Océan' : 'Financial Hub & Atlantic Ocean',
      snippet: t.casablancaSnippet,
      image: '/images/casablanca.jpg',
      pinTop: '31.5%',
      pinLeft: '58.5%',
      isCapital: false,
    },
    Marrakech: {
      name: 'Marrakech',
      region: language === 'FR' ? 'La Ville Ocre & L’Atlas' : 'The Red City & Atlas',
      snippet: t.marrakechSnippet,
      image: '/images/hero_marrakech.jpg',
      pinTop: '40.5%',
      pinLeft: '56.5%',
      isCapital: false,
    },
  };

  const currentInfo = cityData[activeCity];
  const propertyCount = PROPERTIES_DATA.filter((p) => p.city === activeCity).length;

  const handleCityClick = (city: City) => {
    setActiveCity(city);
  };

  const handleViewProperties = (city: City) => {
    onSelectCity(city);
    const el = document.getElementById('notre-selection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="morocco-map" className="py-24 md:py-36 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
            <span>{t.kicker}</span>
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[var(--color-text-muted)] font-light">
            {t.subtitle}
          </p>
        </div>

        {/* Quick City Switcher Pills */}
        <div className="flex items-center justify-center gap-3 mb-10">
          {(['Marrakech', 'Casablanca', 'Rabat'] as City[]).map((c) => {
            const isSelected = activeCity === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => handleCityClick(c)}
                className={`px-5 py-2.5 rounded-sm text-xs uppercase tracking-widest font-medium transition-all duration-300 border flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] shadow-md'
                    : 'bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-primary)]'
                }`}
              >
                {c === 'Rabat' && <Star size={12} className={isSelected ? 'text-amber-300' : 'text-[#c5a059]'} />}
                <span>{c}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Layout: Illustrated Map Container + Detail Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6 sm:p-10 md:p-12 shadow-md relative">
          {/* Subtle Outer Frame Accent */}
          <div className="absolute inset-2 sm:inset-3 border border-[var(--color-border)]/50 pointer-events-none rounded-sm" />

          {/* Map Illustration with Interactive Pins */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            <div className="relative w-full aspect-[4/3] rounded-sm overflow-hidden border border-[var(--color-border)] bg-[#f7f3ea] shadow-inner">
              {/* High-Resolution Complete Unified Map of Morocco (No internal borders) */}
              <img
                src="/images/morocco_unified_map.jpg"
                alt="Carte Unifiée du Royaume du Maroc — Cali Signature Real Estate"
                className="w-full h-full object-cover object-center filter contrast-[103%]"
                referrerPolicy="no-referrer"
              />

              {/* Interactive City Pins Placed Accurately on the Map */}
              {(['Rabat', 'Casablanca', 'Marrakech'] as City[]).map((city) => {
                const data = cityData[city];
                const isSelected = activeCity === city;

                return (
                  <div
                    key={city}
                    style={{ top: data.pinTop, left: data.pinLeft }}
                    onClick={() => handleCityClick(city)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                  >
                    {/* Animated Pulsing Beacon when Selected */}
                    {isSelected && (
                      <span className="absolute -inset-2 rounded-full bg-[var(--color-primary)]/30 animate-ping" />
                    )}

                    {/* Luxury Minimalist Pin Marker (Inspired by Screenshot) */}
                    <div
                      className={`relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110 ${
                        isSelected
                          ? 'bg-[var(--color-primary)] text-white ring-2 ring-white ring-offset-2 ring-offset-[var(--color-primary)]'
                          : 'bg-[#1a1816] text-[var(--color-secondary)] hover:bg-[var(--color-primary)] hover:text-white border border-[var(--color-border)]/50'
                      }`}
                    >
                      {data.isCapital ? (
                        <Star size={13} className="fill-current" />
                      ) : (
                        <MapPin size={14} className="fill-current" />
                      )}
                    </div>

                    {/* City Name Tooltip (Visible ONLY on Hover) */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 ease-out transform translate-y-1 group-hover:translate-y-0 z-40">
                      <div className="whitespace-nowrap px-3 py-1.5 rounded-sm text-xs font-semibold tracking-wider uppercase bg-[#1a1816] text-white border border-[var(--color-border)] shadow-xl flex items-center gap-1.5 backdrop-blur-md">
                        <span className="font-caudex tracking-widest text-white">{city}</span>
                        {data.isCapital && (
                          <span className="text-[9px] text-[var(--color-secondary)] font-normal lowercase">
                            (cap.)
                          </span>
                        )}
                      </div>
                      {/* Tooltip pointer triangle */}
                      <div className="w-2 h-2 bg-[#1a1816] border-r border-b border-[var(--color-border)] transform rotate-45 mx-auto -mt-1" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Explanatory Caption Under Map */}
            <p className="mt-3 text-[11px] text-[var(--color-text-muted)] font-light text-center">
              {language === 'FR'
                ? 'Cliquez sur une ville pour révéler les propriétés correspondantes.'
                : 'Click any marker to reveal the dedicated properties in that destination.'}
            </p>
          </div>

          {/* Right Detail Card for Selected City */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCity}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-sm p-6 sm:p-8 shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* City Region Kicker */}
                  <div className="flex items-center justify-between mb-3 border-b border-[var(--color-border)] pb-2">
                    <span className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold">
                      {currentInfo.region}
                    </span>
                    <span className="text-xs text-[var(--color-text-muted)] font-light">
                      {propertyCount} {language === 'FR' ? 'adresses exclusives' : 'exclusive listings'}
                    </span>
                  </div>

                  {/* City Title */}
                  <h3 className="font-caudex text-3xl sm:text-4xl font-normal text-[var(--color-heading)] mb-4 uppercase tracking-wider">
                    {activeCity}
                  </h3>

                  {/* Photographic Preview in Arched Moroccan Frame */}
                  <div className="relative aspect-[16/10] rounded-t-[32px] overflow-hidden mb-5 bg-stone-300 border border-[var(--color-border)] shadow-inner">
                    <img
                      src={currentInfo.image}
                      alt={activeCity}
                      className="w-full h-full object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-3 text-[10px] text-white uppercase tracking-[0.25em] font-medium">
                      Cali Signature Portfolio &middot; {activeCity}
                    </div>
                  </div>

                  {/* Snippet Prose */}
                  <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed font-light mb-6">
                    {currentInfo.snippet}
                  </p>
                </div>

                {/* Action CTA Button (Deep Terracotta Primary Button) */}
                <button
                  type="button"
                  onClick={() => handleViewProperties(activeCity)}
                  className="w-full py-3.5 px-5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
                >
                  <span>
                    {t.viewProperties} {activeCity} ({propertyCount})
                  </span>
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
