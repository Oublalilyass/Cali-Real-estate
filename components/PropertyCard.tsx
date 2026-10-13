'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Bed, Maximize2, Shield, ArrowRight } from 'lucide-react';
import { Property } from '@/types/property';
import { Language, translations } from '@/lib/translations';

interface PropertyCardProps {
  property: Property;
  language: Language;
  currency: 'EUR' | 'MAD';
  onViewProperty: (property: Property) => void;
}

export default function PropertyCard({
  property,
  language,
  currency,
  onViewProperty,
}: PropertyCardProps) {
  const t = translations[language].selection;

  const formattedPrice =
    currency === 'EUR'
      ? new Intl.NumberFormat('fr-FR', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
        }).format(property.priceEUR)
      : new Intl.NumberFormat('fr-FR', {
          style: 'currency',
          currency: 'MAD',
          maximumFractionDigits: 0,
        }).format(property.priceMAD);

  const displayTitle = language === 'FR' ? property.title : property.titleEn;
  const displayShort =
    language === 'FR' ? property.shortDescription : property.shortDescriptionEn;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="group bg-[var(--color-surface)] border border-[var(--color-border)] rounded-t-[40px] rounded-b-sm overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-500 p-2"
    >
      {/* Media Container with Moroccan Arch */}
      <div className="relative aspect-[16/10] rounded-t-[34px] overflow-hidden bg-stone-200">
        <img
          src={property.image}
          alt={displayTitle}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top badges: Off-Market or Featured */}
        <div className="absolute top-3 left-4 flex items-center gap-2">
          {property.isOffMarket ? (
            <span className="text-[10px] uppercase tracking-widest font-bold bg-stone-900/90 text-white px-2.5 py-1 rounded-sm border border-[var(--color-border)]/50 flex items-center gap-1 shadow-sm">
              <Shield size={11} className="text-[var(--color-secondary)]" />
              <span>OFF-MARKET</span>
            </span>
          ) : property.isFeatured ? (
            <span className="text-[10px] uppercase tracking-widest font-semibold bg-[var(--color-primary)] text-white px-2.5 py-1 rounded-sm shadow-sm">
              {language === 'FR' ? 'Exclusivité' : 'Exclusive'}
            </span>
          ) : null}
        </div>

        {/* Property Type on Top Right */}
        <div className="absolute top-3 right-4">
          <span className="text-[10px] uppercase tracking-widest font-semibold bg-[var(--color-surface)]/90 text-[var(--color-text)] px-2.5 py-1 rounded-sm backdrop-blur-sm shadow-sm border border-[var(--color-border)]">
            {property.type}
          </span>
        </div>

        {/* Price Tag over bottom left of photo */}
        <div className="absolute bottom-3 left-4 text-white">
          <p className="text-[10px] uppercase tracking-widest text-[#dfc282] font-light">
            {property.isOffMarket
              ? language === 'FR'
                ? 'Prix sur demande'
                : 'Price on inquiry'
              : 'Prix'}
          </p>
          <p className="font-caudex text-xl sm:text-2xl font-semibold text-white drop-shadow-sm">
            {property.isOffMarket
              ? language === 'FR'
                ? 'Confidentiel'
                : 'Confidential'
              : formattedPrice}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Unboxed Metadata Line with typographic separators */}
          <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)] mb-2 tracking-wider">
            <span className="text-[var(--color-primary)] font-semibold">{property.city}</span>
            <span aria-hidden="true">·</span>
            <span>{property.district}</span>
            {property.yearBuilt && (
              <>
                <span aria-hidden="true">·</span>
                <span>{property.yearBuilt}</span>
              </>
            )}
          </div>

          {/* Property Name */}
          <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal text-[var(--color-heading)] group-hover:text-[var(--color-primary)] transition-colors line-clamp-1 mb-2">
            {displayTitle}
          </h3>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-[var(--color-text-muted)] font-light line-clamp-2 leading-relaxed mb-6">
            {displayShort}
          </p>
        </div>

        <div>
          {/* Key specs: Bedrooms, Surface, Land */}
          <div className="flex items-center justify-between py-3.5 border-t border-[var(--color-border)] text-xs text-[var(--color-text)]">
            {property.bedrooms > 0 ? (
              <div className="flex items-center gap-1.5">
                <Bed size={15} className="text-[var(--color-primary)]" />
                <span className="font-medium">{property.bedrooms}</span>
                <span className="text-[var(--color-text-muted)]">{t.beds}</span>
              </div>
            ) : (
              <span className="text-[var(--color-text-muted)] text-[11px]">
                {language === 'FR' ? 'Terrain nu' : 'Bare parcel'}
              </span>
            )}

            {property.surface > 0 && (
              <div className="flex items-center gap-1.5">
                <Maximize2 size={14} className="text-[var(--color-primary)]" />
                <span className="font-medium">{property.surface}</span>
                <span className="text-[var(--color-text-muted)]">{t.surface}</span>
              </div>
            )}

            {property.landSurface && (
              <div className="text-[11px] text-[var(--color-text-muted)]">
                <span className="font-medium text-[var(--color-text)]">
                  {property.landSurface >= 10000
                    ? `${(property.landSurface / 10000).toFixed(1)} ha`
                    : `${property.landSurface} m²`}
                </span>{' '}
                parc
              </div>
            )}
          </div>

          {/* CTA "Voir le bien" */}
          <button
            type="button"
            onClick={() => onViewProperty(property)}
            className="mt-4 w-full py-3 px-4 bg-[var(--color-background-alt)] hover:bg-[var(--color-button)] text-[var(--color-text)] hover:text-[var(--color-button-text)] rounded-sm text-xs uppercase tracking-widest font-semibold transition-all duration-300 flex items-center justify-center gap-2 group-hover:border-[var(--color-button)]"
          >
            <span>{t.viewProperty}</span>
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
