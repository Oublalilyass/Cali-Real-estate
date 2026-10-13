'use client';

import React, { useMemo } from 'react';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { Property, SearchFilters, City, PropertyType } from '@/types/property';
import PropertyCard from '@/components/PropertyCard';

interface NotreSelectionProps {
  language: Language;
  properties: Property[];
  filters: SearchFilters;
  onFilterChange: (filters: SearchFilters) => void;
  onOpenFilterDrawer: () => void;
  onViewProperty: (property: Property) => void;
  currency: 'EUR' | 'MAD';
  onCurrencyToggle: () => void;
}

export default function NotreSelection({
  language,
  properties,
  filters,
  onFilterChange,
  onOpenFilterDrawer,
  onViewProperty,
  currency,
  onCurrencyToggle,
}: NotreSelectionProps) {
  const t = translations[language].selection;

  // Filter logic
  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      // City
      if (filters.city && prop.city !== filters.city) return false;
      // Type
      if (filters.type && prop.type !== filters.type) return false;
      // Price
      if (filters.minPrice > 0 && prop.priceEUR < filters.minPrice) return false;
      if (filters.maxPrice < 10000000 && prop.priceEUR > filters.maxPrice) return false;
      // Bedrooms
      if (filters.minBedrooms > 0 && prop.bedrooms < filters.minBedrooms) return false;
      // Surface
      if (filters.minSurface > 0 && prop.surface < filters.minSurface) return false;
      if (filters.maxSurface < 5000 && prop.surface > filters.maxSurface) return false;
      // Options
      if (filters.options.length > 0) {
        const matchesAll = filters.options.every((opt) =>
          prop.options.includes(opt)
        );
        if (!matchesAll) return false;
      }
      return true;
    });
  }, [properties, filters]);

  const activeFiltersCount =
    (filters.city ? 1 : 0) +
    (filters.type ? 1 : 0) +
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < 10000000 ? 1 : 0) +
    (filters.minBedrooms > 0 ? 1 : 0) +
    (filters.minSurface > 0 ? 1 : 0) +
    filters.options.length;

  const handleQuickTab = (typeOrCity: string) => {
    if (typeOrCity === 'ALL') {
      onFilterChange({
        ...filters,
        city: '',
        type: '',
      });
    } else if (['Marrakech', 'Casablanca', 'Rabat'].includes(typeOrCity)) {
      onFilterChange({
        ...filters,
        city: typeOrCity as City,
        type: '',
      });
    } else {
      onFilterChange({
        ...filters,
        type: typeOrCity as PropertyType,
      });
    }
  };

  const handleResetFilters = () => {
    onFilterChange({
      city: '',
      type: '',
      minPrice: 0,
      maxPrice: 10000000,
      minBedrooms: 0,
      minSurface: 0,
      maxSurface: 5000,
      options: [],
    });
  };

  return (
    <section id="notre-selection" className="py-24 md:py-32 bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-[var(--color-border)] gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-2">
              <span className="w-6 h-[1px] bg-[var(--color-border)]" />
              <span>{t.kicker}</span>
            </div>
            <h2 className="font-caudex text-3xl sm:text-4xl md:text-5xl font-normal text-[var(--color-heading)] tracking-tight">
              {t.title}
            </h2>
          </div>

          {/* Quick controls: Currency Toggle + Drawer Filter button */}
          <div className="flex items-center gap-4">
            {/* Currency switcher: EUR / MAD */}
            <div className="flex items-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-1 text-xs">
              <span className="px-2 text-[var(--color-text-muted)] text-[10px] uppercase font-semibold">
                Devise:
              </span>
              <button
                type="button"
                onClick={onCurrencyToggle}
                className={`px-2.5 py-1 rounded-xs font-semibold transition-colors ${
                  currency === 'EUR'
                    ? 'bg-[var(--color-button)] text-[var(--color-button-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                EUR (€)
              </button>
              <button
                type="button"
                onClick={onCurrencyToggle}
                className={`px-2.5 py-1 rounded-xs font-semibold transition-colors ${
                  currency === 'MAD'
                    ? 'bg-[var(--color-button)] text-[var(--color-button-text)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                MAD (DH)
              </button>
            </div>

            {/* Filter Drawer Trigger */}
            <button
              type="button"
              onClick={onOpenFilterDrawer}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[var(--color-surface)] hover:bg-[var(--color-background-alt)] text-[var(--color-text)] border border-[var(--color-border)] rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
            >
              <SlidersHorizontal size={14} className="text-[var(--color-primary)]" />
              <span>{translations[language].hero.moreFilters}</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[var(--color-primary)] text-white text-[10px] flex items-center justify-center font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Quick Segmented Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 text-xs font-medium no-scrollbar">
          <button
            type="button"
            onClick={() => handleQuickTab('ALL')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.city === '' && filters.type === ''
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterAll}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('Marrakech')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.city === 'Marrakech'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterMarrakech}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('Casablanca')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.city === 'Casablanca'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterCasablanca}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('Rabat')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.city === 'Rabat'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterRabat}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('Villa')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.type === 'Villa'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterVillas}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('Riad')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.type === 'Riad'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterRiads}
          </button>
          <button
            type="button"
            onClick={() => handleQuickTab('OFF Market')}
            className={`px-4 py-2 rounded-sm border whitespace-nowrap transition-colors uppercase tracking-wider ${
              filters.type === 'OFF Market'
                ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t.filterOffMarket}
          </button>

          {activeFiltersCount > 0 && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="ml-auto inline-flex items-center gap-1.5 text-xs text-[var(--color-primary)] hover:underline whitespace-nowrap pl-2"
            >
              <RotateCcw size={12} />
              <span>{translations[language].filterDrawer.reset}</span>
            </button>
          )}
        </div>

        {/* Results Count Line */}
        <div className="flex items-center justify-between text-xs text-[var(--color-text-muted)] mb-8">
          <span>
            {filteredProperties.length} {t.showing}
          </span>
          {activeFiltersCount > 0 && (
            <span className="text-[11px] text-[var(--color-primary)]">
              Filtres actifs: {filters.city && `${filters.city} `}
              {filters.type && `· ${filters.type} `}
              {filters.options.length > 0 &&
                `· ${filters.options.length} équipement(s)`}
            </span>
          )}
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProperties.map((prop) => (
              <PropertyCard
                key={prop.id}
                property={prop}
                language={language}
                currency={currency}
                onViewProperty={onViewProperty}
              />
            ))}
          </div>
        ) : (
          /* Empty Results State */
          <div className="py-20 text-center bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-8 max-w-xl mx-auto">
            <h3 className="font-serif-luxury text-2xl text-[var(--color-heading)] mb-2">
              {t.noResults}
            </h3>
            <p className="text-xs text-[var(--color-text-muted)] mb-6 max-w-md mx-auto">
              {language === 'FR'
                ? 'Nos conseillers disposent également d’adresses confidentielles correspondant à vos critères.'
                : 'Our private advisors also maintain confidential unlisted properties matching your requirements.'}
            </p>
            <div className="flex justify-center gap-4">
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-[var(--color-button)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-[var(--color-button-hover)] transition-colors"
              >
                {t.resetFilters}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
