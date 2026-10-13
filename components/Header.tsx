'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  Instagram,
  Youtube,
  Facebook,
  Check,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { PropertyType } from '@/types/property';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onSelectCategory?: (category: PropertyType | 'ALL') => void;
  onOpenOffMarket?: () => void;
  onOpenContact?: () => void;
}

export default function Header({
  language,
  onLanguageChange,
  onSelectCategory,
  onOpenOffMarket,
  onOpenContact,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSellDropdownOpen, setIsSellDropdownOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  const sellDropdownRef = useRef<HTMLDivElement>(null);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const sellTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const t = translations[language];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (sellDropdownRef.current && !sellDropdownRef.current.contains(target)) {
        setIsSellDropdownOpen(false);
      }
      if (langDropdownRef.current && !langDropdownRef.current.contains(target)) {
        setIsLangDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (sellTimeoutRef.current) clearTimeout(sellTimeoutRef.current);
    };
  }, []);

  const handleMouseEnterSell = () => {
    if (sellTimeoutRef.current) {
      clearTimeout(sellTimeoutRef.current);
      sellTimeoutRef.current = null;
    }
    setIsSellDropdownOpen(true);
  };

  const handleMouseLeaveSell = () => {
    if (sellTimeoutRef.current) {
      clearTimeout(sellTimeoutRef.current);
    }
    sellTimeoutRef.current = setTimeout(() => {
      setIsSellDropdownOpen(false);
    }, 150);
  };

  const sellOptions: { label: string; type: PropertyType }[] = [
    { label: language === 'FR' ? 'Appartement' : 'Apartment', type: 'Appartement' },
    { label: language === 'FR' ? 'Projets neufs' : 'New Projects', type: 'Projets neufs' },
    { label: language === 'FR' ? 'Riad' : 'Riad', type: 'Riad' },
    { label: language === 'FR' ? 'Villas' : 'Villas', type: 'Villa' },
    { label: language === 'FR' ? 'Terrains' : 'Land', type: 'Terrains' },
    { label: language === 'FR' ? 'Off Market' : 'Off Market', type: 'OFF Market' },
  ];

  const handleSellItemClick = (type: PropertyType) => {
    setIsSellDropdownOpen(false);
    setIsMobileMenuOpen(false);
    if (type === 'OFF Market') {
      if (onOpenOffMarket) onOpenOffMarket();
      return;
    }
    if (onSelectCategory) {
      onSelectCategory(type);
      const el = document.getElementById('notre-selection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectLanguage = (lang: Language) => {
    onLanguageChange(lang);
    setIsLangDropdownOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 font-montserrat">
      {/* 1. Top Utility Bar: Social Icons & Language Dropdown (Exact Match to Screenshots) */}
      <div className="w-full bg-[#141210] border-b border-stone-800/80 text-stone-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 h-9 sm:h-10 flex items-center justify-between md:justify-end md:space-x-5">
          {/* Social Icons: Instagram, YouTube, Facebook */}
          <div className="flex items-center space-x-3.5 sm:space-x-4 text-[#ffffff]">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Instagram size={15} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Youtube size={16} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#ffffff] hover:text-[var(--color-secondary)] transition-colors duration-200"
            >
              <Facebook size={15} />
            </a>
          </div>

          {/* Right Group: Hairline Divider + Language Dropdown */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Subtle Vertical Hairline Divider */}
            <div className="h-3.5 w-px bg-stone-700/80" />

            {/* Language Selector Dropdown */}
            <div className="relative" ref={langDropdownRef}>
              <button
                type="button"
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#f5f2eb] hover:text-[#c5a059] transition-colors focus:outline-none"
                aria-expanded={isLangDropdownOpen}
              >
                <span>{language === 'FR' ? 'FRANÇAIS' : 'ENGLISH'}</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 text-stone-300 ${
                    isLangDropdownOpen ? 'rotate-180 text-[#c5a059]' : ''
                  }`}
                />
              </button>

              {/* Floating Dropdown Menu */}
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-36 bg-[#1a1715] border border-[#c5a059]/35 rounded-xs shadow-2xl py-1 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('FR')}
                    className={`w-full px-3.5 py-2 text-left text-xs tracking-wider flex items-center justify-between transition-colors ${
                      language === 'FR'
                        ? 'text-[#c5a059] bg-[#27231f] font-semibold'
                        : 'text-stone-300 hover:bg-[#27231f] hover:text-white font-medium'
                    }`}
                  >
                    <span>FRANÇAIS</span>
                    {language === 'FR' && <Check size={13} className="text-[#c5a059]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectLanguage('ENG')}
                    className={`w-full px-3.5 py-2 text-left text-xs tracking-wider flex items-center justify-between transition-colors ${
                      language === 'ENG'
                        ? 'text-[#c5a059] bg-[#27231f] font-semibold'
                        : 'text-stone-300 hover:bg-[#27231f] hover:text-white font-medium'
                    }`}
                  >
                    <span>ENGLISH</span>
                    {language === 'ENG' && <Check size={13} className="text-[#c5a059]" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`transition-all duration-500 ${
          isScrolled
            ? 'bg-[var(--color-background)]/95 backdrop-blur-md shadow-sm border-b border-[var(--color-border)] py-3 text-[var(--color-text)]'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-4 md:py-5 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Brand Lockup: Cali Signature Real Estate */}
          <a
            href="#"
            className="group flex flex-col items-center text-center tracking-wider focus-visible:outline-none"
          >
            <span
              className={`font-caudex text-2xl md:text-3xl font-medium tracking-widest uppercase transition-colors ${
                isScrolled ? 'text-[var(--color-heading)] group-hover:text-[var(--color-primary)]' : 'text-white group-hover:text-[#dfc282]'
              }`}
            >
              Cali Signature
            </span>
            <span className="text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-medium text-[var(--color-primary)] -mt-0.5 text-center w-full">
              Real Estate
            </span>
          </a>

          <nav className="hidden lg:flex items-center space-x-8 xl:space-x-10 text-[14px] tracking-wide font-medium">
            <a
              href="#"
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isScrolled ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              {language === 'FR' ? 'Accueil' : 'Home'}
            </a>

            <a
              href="#a-propos"
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isScrolled ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              {language === 'FR' ? 'À Propos' : 'About'}
            </a>

            <a
              href="#notre-selection"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('notre-selection');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.hash = 'notre-selection';
                }
              }}
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isScrolled ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              {language === 'FR' ? 'Nos Propriétés' : 'Our Properties'}
            </a>

            {/* Vendre dropdown */}
            <div
              className="relative"
              ref={sellDropdownRef}
              onMouseEnter={handleMouseEnterSell}
              onMouseLeave={handleMouseLeaveSell}
            >
              <button
                type="button"
                onClick={() => setIsSellDropdownOpen(!isSellDropdownOpen)}
                className={`flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--color-primary)] focus-visible:outline-none ${
                  isScrolled ? 'text-[var(--color-text)]' : 'text-white'
                }`}
                aria-expanded={isSellDropdownOpen}
              >
                <span>{language === 'FR' ? 'Vendre' : 'Sell'}</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ease-out ${
                    isSellDropdownOpen ? 'rotate-180 text-[var(--color-primary)]' : 'opacity-70'
                  }`}
                />
              </button>

              {isSellDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-64 bg-[#141210]/98 backdrop-blur-2xl border border-stone-800/90 shadow-[0_24px_50px_rgba(0,0,0,0.45)] z-50 text-stone-200 overflow-hidden animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-200">
                  {/* Whisper-thin gold hairline */}
                  <div className="h-[1px] w-full bg-[#c5a059]/40" />

                  {/* Minimal Subtitle */}
                  <div className="px-5 pt-3 pb-2 flex items-center justify-between border-b border-stone-800/60">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#c5a059] font-medium">
                      {language === 'FR' ? 'Vendre un bien' : 'Sell a property'}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-stone-500">
                      Cali
                    </span>
                  </div>

                  {/* Minimal Items List */}
                  <div className="py-1">
                    {sellOptions.map((item, index) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => handleSellItemClick(item.type)}
                        className="w-full text-left px-5 py-2.5 text-[12px] tracking-[0.08em] text-stone-300 hover:text-white hover:bg-stone-800/40 transition-all duration-200 flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-[10px] text-stone-600 font-mono tracking-wider group-hover:text-[#c5a059] transition-colors">
                            0{index + 1}
                          </span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1 font-light">
                            {item.label}
                          </span>
                        </div>
                        {item.type === 'OFF Market' ? (
                          <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.18em] text-[#c5a059] bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                            <Lock size={8} />
                            <span>{language === 'FR' ? 'Privé' : 'Private'}</span>
                          </span>
                        ) : (
                          <ArrowUpRight
                            size={11}
                            className="text-[#c5a059] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          />
                        )}
                      </button>
                    ))}
                  </div>

                  {/* Understated bottom action */}
                  <div className="px-5 py-2.5 bg-stone-950/60 border-t border-stone-800/60">
                    <a
                      href="#contact"
                      onClick={() => setIsSellDropdownOpen(false)}
                      className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-stone-400 hover:text-[#c5a059] transition-colors group/link"
                    >
                      <span className="font-medium">
                        {language === 'FR' ? 'Estimation confidentielle' : 'Confidential valuation'}
                      </span>
                      <ArrowUpRight
                        size={11}
                        className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a
              href="#contact"
              className={`transition-colors duration-200 hover:text-[var(--color-primary)] ${
                isScrolled ? 'text-[var(--color-text)]' : 'text-white'
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Right Action Zone: CONSULTATION Button (Primary Booking Deep Terracotta) */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="#contact"
              className={`text-xs uppercase tracking-widest px-5 py-2.5 rounded-sm border font-semibold transition-all duration-300 ${
                isScrolled
                  ? 'border-[var(--color-button)] bg-[var(--color-button)] text-[var(--color-button-text)] hover:bg-[var(--color-button-hover)]'
                  : 'border-white/80 text-white hover:bg-[var(--color-button)] hover:border-[var(--color-button)] hover:text-[var(--color-button-text)]'
              }`}
            >
              CONSULTATION
            </a>
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="flex items-center space-x-3 lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-1.5 focus:outline-none transition-colors ${
                isScrolled ? 'text-[var(--color-text)]' : 'text-white'
              }`}
              aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[var(--color-surface)] text-[var(--color-text)] border-b border-[var(--color-border)] px-6 py-6 shadow-2xl animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4 text-sm font-medium tracking-wide">
              <a
                href="#"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                {language === 'FR' ? 'Accueil' : 'Home'}
              </a>

              <a
                href="#a-propos"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                {language === 'FR' ? 'À Propos' : 'About'}
              </a>

              <a
                href="#notre-selection"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMobileMenuOpen(false);
                  const el = document.getElementById('notre-selection');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    window.location.hash = 'notre-selection';
                  }
                }}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                {language === 'FR' ? 'Nos Propriétés' : 'Our Properties'}
              </a>

              <div className="py-3 border-b border-[var(--color-border)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[var(--color-primary)]">
                    {language === 'FR' ? 'Vendre un bien' : 'Sell a property'}
                  </span>
                  <span className="text-[10px] tracking-wider text-[var(--color-text-muted)]">
                    {language === 'FR' ? 'Typologies' : 'Portfolio'}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs">
                  {sellOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => handleSellItemClick(opt.type)}
                      className="text-left py-1.5 px-2.5 rounded-[2px] text-[var(--color-text)] hover:bg-[var(--color-background-alt)] hover:text-[var(--color-primary)] transition-colors flex items-center justify-between group"
                    >
                      <span>{opt.label}</span>
                      {opt.type === 'OFF Market' && (
                        <span className="text-[9px] uppercase tracking-wider text-[#c5a059] font-medium bg-[#c5a059]/10 border border-[#c5a059]/25 px-1.5 py-0.5 rounded-[1px]">
                          {language === 'FR' ? 'Privé' : 'Private'}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2 border-b border-[var(--color-border)] hover:text-[var(--color-primary)]"
              >
                Contact
              </a>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 w-full py-3 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs tracking-widest uppercase font-semibold text-center rounded-sm shadow-md"
              >
                CONSULTATION
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
