'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Language, translations } from '@/lib/translations';
import { City } from '@/types/property';
import { PROPERTIES_DATA } from '@/lib/data/properties';

interface DestinationsProps {
  language: Language;
  onSelectCity: (city: City) => void;
}

export default function Destinations({ language, onSelectCity }: DestinationsProps) {
  const t = translations[language].destinations;

  const destinationsList: {
    city: City;
    title: string;
    lead: string;
    body: string;
    images: {
      src: string;
      alt: string;
      classes: string;
      arch?: boolean;
    }[];
  }[] = [
    // 1. Marrakech (Text on Left, Photos on Right)
    {
      city: 'Marrakech',
      title: 'MARRAKECH',
      lead:
        language === 'FR'
          ? 'La magie impériale et les palais de l’Atlas.'
          : 'Imperial enchantment and Atlas mountain sanctuaries.',
      body:
        language === 'FR'
          ? 'Domaines séculaires dans la Palmeraie, riads d’art au cœur de la Médina et villas contemporaines face aux sommets enneigés de l’Atlas.'
          : 'Century-old estates in the Palmeraie, master-crafted Medina riads, and contemporary villas facing the snow-capped Atlas peaks.',
      images: [
        {
          src: '/images/marrakech_kasbah_facade.jpg',
          alt: 'Palais Kasbah traditionnel Marrakech',
          classes:
            'w-[48%] h-[50%] top-0 left-0 z-10 shadow-lg rounded-t-[32px] sm:rounded-t-[40px]',
          arch: true,
        },
        {
          src: '/images/marrakech_villa_pool.jpg',
          alt: 'Villa contemporaine avec piscine mosaïque',
          classes:
            'w-[44%] h-[68%] top-0 right-0 z-0 shadow-md rounded-t-[28px] sm:rounded-t-[36px]',
          arch: true,
        },
        {
          src: '/images/marrakech_kasbah_interior.jpg',
          alt: 'Arcades mauresques et terrasse privée',
          classes:
            'w-[46%] h-[40%] top-[26%] left-[26%] z-20 shadow-2xl rounded-sm border-2 border-white/80',
          arch: false,
        },
        {
          src: '/images/marrakech_modern_garden.jpg',
          alt: 'Villa cubique et jardin méditerranéen',
          classes:
            'w-[44%] h-[46%] bottom-0 left-[4%] z-10 shadow-lg rounded-t-[24px]',
          arch: true,
        },
        {
          src: '/images/villas_collection_privee.jpg',
          alt: 'Salon de maître et bibliothèque d’art',
          classes:
            'w-[34%] h-[48%] bottom-0 right-[2%] z-15 shadow-md rounded-sm',
          arch: false,
        },
      ],
    },

    // 2. Casablanca (Photos on Left, Text on Right — Zigzag)
    {
      city: 'Casablanca',
      title: 'CASABLANCA',
      lead:
        language === 'FR'
          ? 'L’énergie atlantique et le prestige architectural.'
          : 'Atlantic vitality and modern architectural prestige.',
      body:
        language === 'FR'
          ? 'Penthouses suspendus au-dessus des vagues d’Anfa Supérieur, résidences d’exception face à l’océan et appartements haussmanniens à Gauthier.'
          : 'Suspended triplex penthouses overlooking the Atlantic shore, oceanfront modernist estates, and grand Haussmannian residences in Gauthier.',
      images: [
        {
          src: '/images/casablanca.jpg',
          alt: 'Penthouse Atlantis Casablanca',
          classes:
            'w-[50%] h-[52%] top-0 left-0 z-10 shadow-lg rounded-t-[32px] sm:rounded-t-[40px]',
          arch: true,
        },
        {
          src: '/images/destination_casablanca_1791478184569.jpg',
          alt: 'Terrasse sur la mer Casablanca',
          classes:
            'w-[42%] h-[66%] top-0 right-0 z-0 shadow-md rounded-t-[28px] sm:rounded-t-[36px]',
          arch: true,
        },
        {
          src: '/images/luxury_villa.jpg',
          alt: 'Architecture épurée Casablanca',
          classes:
            'w-[46%] h-[40%] top-[28%] left-[26%] z-20 shadow-2xl rounded-sm border-2 border-white/80',
          arch: false,
        },
        {
          src: '/images/hero_marrakech.jpg',
          alt: 'Résidence de prestige',
          classes:
            'w-[44%] h-[46%] bottom-0 left-[4%] z-10 shadow-lg rounded-t-[24px]',
          arch: true,
        },
        {
          src: '/images/destination_rabat_1791478195245.jpg',
          alt: 'Jardin privé Casablanca',
          classes:
            'w-[34%] h-[48%] bottom-0 right-[2%] z-15 shadow-md rounded-sm',
          arch: false,
        },
      ],
    },

    // 3. Rabat (Text on Left, Photos on Right — Zigzag)
    {
      city: 'Rabat',
      title: 'RABAT',
      lead:
        language === 'FR'
          ? 'Le calme royal et les enclaves diplomatiques.'
          : 'Royal serenity and distinguished diplomatic sanctuaries.',
      body:
        language === 'FR'
          ? 'Résidences d’ambassadeurs à Souissi, parcs clos centenaires, cours intérieures andalouses et demeures de haute représentation.'
          : 'Embassy-grade residences in Souissi, secluded private parks, Andalusian water courtyards, and grand diplomatic estates.',
      images: [
        {
          src: '/images/rabat.jpg',
          alt: 'Résidence Diplomatique Rabat',
          classes:
            'w-[48%] h-[50%] top-0 left-0 z-10 shadow-lg rounded-t-[32px] sm:rounded-t-[40px]',
          arch: true,
        },
        {
          src: '/images/destination_rabat_1791478195245.jpg',
          alt: 'Jardin andalou Rabat',
          classes:
            'w-[44%] h-[68%] top-0 right-0 z-0 shadow-md rounded-t-[28px] sm:rounded-t-[36px]',
          arch: true,
        },
        {
          src: '/images/luxury_villa.jpg',
          alt: 'Villa contemporaine Hay Riad',
          classes:
            'w-[46%] h-[40%] top-[26%] left-[26%] z-20 shadow-2xl rounded-sm border-2 border-white/80',
          arch: false,
        },
        {
          src: '/images/hero_marrakech.jpg',
          alt: 'Parc privé Rabat',
          classes:
            'w-[44%] h-[46%] bottom-0 left-[4%] z-10 shadow-lg rounded-t-[24px]',
          arch: true,
        },
        {
          src: '/images/casablanca.jpg',
          alt: 'Terrasse de maître Rabat',
          classes:
            'w-[34%] h-[48%] bottom-0 right-[2%] z-15 shadow-md rounded-sm',
          arch: false,
        },
      ],
    },
  ];

  const handleDiscover = (city: City) => {
    onSelectCity(city);
    const el = document.getElementById('notre-selection');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="destinations" className="py-24 md:py-36 bg-[var(--color-background)] text-[var(--color-text)] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
            <span>{t.kicker}</span>
            <span className="w-6 h-[1px] bg-[var(--color-border)]" />
          </div>
          <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
            {t.title}
          </h2>
        </div>

        {/* Zigzag Blocks (One Next to Other Alternating) */}
        <div className="space-y-24 md:space-y-36">
          {destinationsList.map((dest, index) => {
            const isReversed = index % 2 === 1; // Casablanca is reversed: Photos on Left, Text on Right
            const count = PROPERTIES_DATA.filter((p) => p.city === dest.city).length;

            return (
              <motion.div
                key={dest.city}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Text Content Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isReversed ? 'lg:order-2 lg:pl-6' : 'lg:order-1 lg:pr-6'
                  }`}
                >
                  {/* Spaced Kicker */}
                  <p className="text-[11px] sm:text-xs uppercase tracking-[0.35em] text-[var(--color-primary)] font-medium mb-2">
                    COLLECTION
                  </p>

                  {/* Grand Serif City Title */}
                  <h3 className="font-caudex text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[0.16em] text-[var(--color-heading)] uppercase">
                    {dest.title}
                  </h3>

                  {/* Elegant Golden Line Under Title (as in sketch) */}
                  <div className="w-24 h-[1.5px] bg-[var(--color-border)] my-5" />

                  {/* Bold Lead Sentence */}
                  <p className="text-sm sm:text-base font-semibold text-[var(--color-heading)] leading-relaxed mb-3">
                    {dest.lead}
                  </p>

                  {/* Editorial Description Paragraph */}
                  <p className="text-xs sm:text-sm font-light text-[var(--color-text-muted)] leading-relaxed mb-8 max-w-md">
                    {dest.body}
                  </p>

                  {/* Outlined DÉCOUVRIR Button (as in sketch) */}
                  <div>
                    <button
                      type="button"
                      onClick={() => handleDiscover(dest.city)}
                      className="px-8 py-3.5 border border-[var(--color-border)] hover:border-[var(--color-button)] hover:bg-[var(--color-button)] text-[var(--color-text)] hover:text-[var(--color-button-text)] rounded-sm text-xs uppercase tracking-[0.28em] font-medium transition-all duration-300 shadow-sm"
                    >
                      {language === 'FR' ? 'DÉCOUVRIR' : 'DISCOVER'}
                    </button>
                    <span className="ml-4 text-[11px] text-[var(--color-text-muted)] font-light tracking-wider">
                      ({count} {language === 'FR' ? 'adresses' : 'properties'})
                    </span>
                  </div>
                </div>

                {/* Picture Collage Column (with Moroccan Touch) */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative w-full h-[400px] sm:h-[480px] md:h-[520px] select-none">
                    {dest.images.map((img, imgIdx) => (
                      <motion.div
                        key={imgIdx}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: imgIdx * 0.08 }}
                        className={`absolute overflow-hidden ${img.classes} group border border-[#c5a059]/35 bg-stone-200 transition-transform duration-500 hover:scale-[1.02] hover:z-30`}
                      >
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-full object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
