'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface VillaSectionProps {
  language: Language;
  onExploreVillas: () => void;
}

export default function VillaSection({ language, onExploreVillas }: VillaSectionProps) {
  const t = translations[language].villas;

  return (
    <section className="relative w-full py-28 md:py-40 overflow-hidden bg-stone-900 text-white">
      {/* Immersive Background Image */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="relative w-full h-full"
        >
          <img
            src="/images/villas_collection_privee.jpg"
            alt="Collection Privée — Villas & Domaines d’Exception"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Subtle gradient scrim ensuring text legibility without over-darkening the picture */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        </motion.div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] font-semibold text-[var(--color-background)] mb-4"
          >
            <span className="w-8 h-[1px] bg-[var(--color-accent)]" />
            <span>{t.kicker}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-caudex text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.15] text-white !text-white mb-6 text-balance drop-shadow-md"
            style={{ color: '#FFFFFF' }}
          >
            {t.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-stone-300 text-sm sm:text-base md:text-lg font-light leading-relaxed mb-8 max-w-xl text-balance"
          >
            {t.description}
          </motion.p>

          {/* Quick Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-3 gap-6 py-6 border-y border-[var(--color-border)]/40 mb-10 max-w-lg text-left"
          >
            <div>
              <p className="font-caudex text-2xl sm:text-3xl font-medium text-white">
                12 000 m²
              </p>
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)] uppercase tracking-widest mt-1">
                {language === 'FR' ? 'Parcs arborés' : 'Private Estates'}
              </p>
            </div>
            <div>
              <p className="font-caudex text-2xl sm:text-3xl font-medium text-white">
                100%
              </p>
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)] uppercase tracking-widest mt-1">
                {language === 'FR' ? 'Titres fonciers' : 'Freehold Deeds'}
              </p>
            </div>
            <div>
              <p className="font-caudex text-2xl sm:text-3xl font-medium text-white">
                24/7
              </p>
              <p className="text-[10px] sm:text-xs text-[var(--color-secondary)] uppercase tracking-widest mt-1">
                {language === 'FR' ? 'Conciergerie' : 'Private Concierge'}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button
              type="button"
              onClick={onExploreVillas}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 shadow-xl group"
            >
              <span>{t.cta}</span>
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
