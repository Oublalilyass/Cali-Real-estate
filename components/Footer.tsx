'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Linkedin, Facebook, ArrowUp } from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { City } from '@/types/property';

interface FooterProps {
  language: Language;
  onSelectCity?: (city: City) => void;
  onOpenOffMarket?: () => void;
  onOpenFeeSchedule?: () => void;
  onOpenLegalNotice?: () => void;
}

export default function Footer({
  language,
  onSelectCity,
  onOpenOffMarket,
  onOpenFeeSchedule,
  onOpenLegalNotice,
}: FooterProps) {
  const t = translations[language].footer;
  const isFR = language === 'FR';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeeScheduleClick = (e: React.MouseEvent) => {
    if (onOpenFeeSchedule) {
      e.preventDefault();
      onOpenFeeSchedule();
    }
  };

  const handleLegalNoticeClick = (e: React.MouseEvent) => {
    if (onOpenLegalNotice) {
      e.preventDefault();
      onOpenLegalNotice();
    }
  };

  return (
    <footer className="bg-[#141210] text-stone-400 text-xs border-t border-stone-800 font-montserrat">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand & Description */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex flex-col items-start tracking-wider">
              <span className="font-caudex text-2xl md:text-3xl font-medium tracking-widest text-white uppercase">
                Cali Signature
              </span>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[var(--color-primary)] font-medium -mt-0.5 w-full text-center">
                Real Estate
              </span>
            </div>
            <p className="text-stone-400 font-light leading-relaxed max-w-sm pt-2">
              {t.desc}
            </p>
            <div className="pt-2 text-stone-500 text-[11px]">
              Marrakech &middot; Casablanca &middot; Rabat &middot; Collection Off-Market
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-widest font-semibold text-stone-200">
              {t.navigation}
            </h4>
            <ul className="space-y-2 font-light">
              <li>
                <a href="#" className="hover:text-[var(--color-secondary)] transition-colors">
                  {translations[language].nav.home}
                </a>
              </li>
              <li>
                <a href="#a-propos" className="hover:text-[var(--color-secondary)] transition-colors">
                  {translations[language].nav.about}
                </a>
              </li>
              <li>
                <a href="#notre-selection" className="hover:text-[var(--color-secondary)] transition-colors">
                  {translations[language].nav.selection}
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-[var(--color-secondary)] transition-colors">
                  {translations[language].nav.destinations}
                </a>
              </li>
              <li>
                <a href="#morocco-map" className="hover:text-[var(--color-secondary)] transition-colors">
                  {translations[language].nav.map}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenOffMarket}
                  className="hover:text-[var(--color-secondary-hover)] transition-colors text-left font-medium text-[var(--color-secondary)]"
                >
                  {translations[language].nav.offMarket}
                </button>
              </li>
            </ul>
          </div>

          {/* Cities Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] uppercase tracking-widest font-semibold text-stone-200">
              {t.destinations}
            </h4>
            <ul className="space-y-2 font-light">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCity && onSelectCity('Marrakech')}
                  className="hover:text-[var(--color-secondary)] transition-colors text-left"
                >
                  Marrakech (Palmeraie & Hivernage)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCity && onSelectCity('Casablanca')}
                  className="hover:text-[var(--color-secondary)] transition-colors text-left"
                >
                  Casablanca (Anfa & Gauthier)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCity && onSelectCity('Rabat')}
                  className="hover:text-[var(--color-secondary)] transition-colors text-left"
                >
                  Rabat (Souissi & Ambassadeurs)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-widest font-semibold text-stone-200">
              {t.contact}
            </h4>
            <div className="space-y-2 font-light text-stone-400">
              <p>+33 7 45 03 12 94 (WhatsApp & Direct)</p>
              <p>contact@calisignature.com</p>
              <p>Angle Av. Mohammed VI & Rue du Temple, Guéliz, Marrakech</p>
            </div>

            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-stone-900 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-stone-900 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-sm bg-stone-900 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Agency Credit & Dedicated Legal Links */}
        <div className="mt-16 pt-8 border-t border-stone-800/80 flex flex-col md:flex-row items-center justify-between text-[11px] text-stone-400 gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
            <p>{t.copyright}</p>
            <span className="hidden sm:inline text-stone-600">&middot;</span>
            <a
              href="http://www.proboostagency.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-[#c5a059] transition-colors inline-flex items-center gap-1 group"
            >
              <span>Design by <strong className="font-semibold text-stone-300 group-hover:text-[#c5a059] transition-colors">ProboostAgency</strong></span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {/* Barème des honoraires de vente */}
            <Link
              href="/bareme-des-honoraires"
              onClick={handleFeeScheduleClick}
              className="text-[#A37409] hover:text-[#c5a059] font-medium transition-colors underline decoration-[#A37409]/40 underline-offset-4"
            >
              {isFR ? 'Barème des honoraires de vente' : 'Sales Fee Schedule'}
            </Link>

            {/* Mentions Légales */}
            <Link
              href="/mentions-legales"
              onClick={handleLegalNoticeClick}
              className="hover:text-stone-200 transition-colors"
            >
              {isFR ? 'Mentions Légales' : 'Legal Notice'}
            </Link>

            <a href="#contact" className="hover:text-stone-200 transition-colors">
              {t.privacy}
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1 text-stone-400 hover:text-white transition-colors ml-2"
              aria-label="Remonter en haut de page"
            >
              <span>{isFR ? 'Haut' : 'Top'}</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
