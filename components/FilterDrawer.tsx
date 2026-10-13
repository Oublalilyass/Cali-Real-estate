'use client';

import React, { useState, useEffect } from 'react';
import { X, RotateCcw, Check } from 'lucide-react';
import { Language, translations } from '@/lib/translations';
import { SearchFilters, City, PropertyType } from '@/types/property';
import { ALL_OPTIONS } from '@/lib/data/properties';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  filters: SearchFilters;
  onApply: (updated: SearchFilters) => void;
  onReset: () => void;
  language: Language;
}

export default function FilterDrawer({
  isOpen,
  onClose,
  filters,
  onApply,
  onReset,
  language,
}: FilterDrawerProps) {
  const t = translations[language].filterDrawer;

  // Local draft state
  const [draft, setDraft] = useState<SearchFilters>(filters);

  if (!isOpen) return null;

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

  const toggleOption = (opt: string) => {
    setDraft((prev) => {
      const exists = prev.options.includes(opt);
      return {
        ...prev,
        options: exists
          ? prev.options.filter((o) => o !== opt)
          : [...prev.options, opt],
      };
    });
  };

  const handleApply = () => {
    onApply(draft);
    onClose();
  };

  const handleReset = () => {
    const emptyFilters: SearchFilters = {
      city: '',
      type: '',
      minPrice: 0,
      maxPrice: 10000000,
      minBedrooms: 0,
      minSurface: 0,
      maxSurface: 5000,
      options: [],
    };
    setDraft(emptyFilters);
    onReset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end animate-in fade-in duration-300">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <div className="relative w-full max-w-xl bg-[var(--color-surface)] text-[var(--color-text)] h-full shadow-2xl flex flex-col z-10 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[var(--color-border)] flex items-center justify-between bg-[var(--color-background-alt)]">
          <div>
            <h2 className="font-serif-luxury text-xl md:text-2xl font-semibold tracking-wide text-[var(--color-heading)]">
              {t.title}
            </h2>
            <p className="text-xs text-[var(--color-primary)] uppercase tracking-widest mt-0.5">
              Cali Signature Private Selection
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-text)] rounded-full hover:bg-[var(--color-border)]/50 transition-colors"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
          {/* LOCALISATION */}
          <section>
            <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)] mb-3">
              {t.location}
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft({ ...draft, city: '' })}
                className={`px-4 py-2 text-xs tracking-wider uppercase transition-all rounded-sm border ${
                  draft.city === ''
                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                }`}
              >
                {language === 'FR' ? 'Toutes' : 'All'}
              </button>
              {cities.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      city: draft.city === c ? '' : c,
                    })
                  }
                  className={`px-4 py-2 text-xs tracking-wider uppercase transition-all rounded-sm border ${
                    draft.city === c
                      ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </section>

          {/* TYPES DE PROPRIÉTÉS */}
          <section>
            <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)] mb-3">
              {t.propertyTypes}
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft({ ...draft, type: '' })}
                className={`px-3.5 py-2 text-xs tracking-wider uppercase transition-all rounded-sm border ${
                  draft.type === ''
                    ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                    : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                }`}
              >
                {language === 'FR' ? 'Tous types' : 'All types'}
              </button>
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      type: draft.type === type ? '' : type,
                    })
                  }
                  className={`px-3.5 py-2 text-xs tracking-wider uppercase transition-all rounded-sm border ${
                    draft.type === type
                      ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </section>

          {/* BUDGET */}
          <section>
            <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)] mb-3">
              {t.budget}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-[var(--color-text-muted)] block mb-1">
                  {t.budgetMin}
                </label>
                <input
                  type="number"
                  placeholder="Min €"
                  value={draft.minPrice || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      minPrice: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)] text-[var(--color-text)]"
                />
              </div>
              <div>
                <label className="text-[11px] text-[var(--color-text-muted)] block mb-1">
                  {t.budgetMax}
                </label>
                <input
                  type="number"
                  placeholder="Max €"
                  value={draft.maxPrice >= 10000000 ? '' : draft.maxPrice}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      maxPrice: Number(e.target.value) || 10000000,
                    })
                  }
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)] text-[var(--color-text)]"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-2 text-[11px] text-[var(--color-text-muted)]">
              <span
                onClick={() => setDraft({ ...draft, minPrice: 1000000, maxPrice: 3000000 })}
                className="cursor-pointer underline decoration-dotted hover:text-[var(--color-primary)]"
              >
                1M€ - 3M€
              </span>
              <span>·</span>
              <span
                onClick={() => setDraft({ ...draft, minPrice: 3000000, maxPrice: 6000000 })}
                className="cursor-pointer underline decoration-dotted hover:text-[var(--color-primary)]"
              >
                3M€ - 6M€
              </span>
              <span>·</span>
              <span
                onClick={() => setDraft({ ...draft, minPrice: 5000000, maxPrice: 10000000 })}
                className="cursor-pointer underline decoration-dotted hover:text-[var(--color-primary)]"
              >
                +5M€
              </span>
            </div>
          </section>

          {/* NOMBRE DE CHAMBRES */}
          <section>
            <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)] mb-3">
              {t.bedrooms}
            </h3>
            <div className="flex gap-2">
              {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setDraft({ ...draft, minBedrooms: num })}
                  className={`flex-1 py-2 text-xs tracking-wider transition-all rounded-sm border ${
                    draft.minBedrooms === num
                      ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                      : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                  }`}
                >
                  {num === 0 ? 'Tous' : `${num}+`}
                </button>
              ))}
            </div>
          </section>

          {/* SURFACE M2 */}
          <section>
            <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)] mb-3">
              {t.surface}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] text-[var(--color-text-muted)] block mb-1">
                  {t.surfaceMin}
                </label>
                <input
                  type="number"
                  placeholder="Min m²"
                  value={draft.minSurface || ''}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      minSurface: Number(e.target.value) || 0,
                    })
                  }
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)] text-[var(--color-text)]"
                />
              </div>
              <div>
                <label className="text-[11px] text-[var(--color-text-muted)] block mb-1">
                  {t.surfaceMax}
                </label>
                <input
                  type="number"
                  placeholder="Max m²"
                  value={draft.maxSurface >= 5000 ? '' : draft.maxSurface}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      maxSurface: Number(e.target.value) || 5000,
                    })
                  }
                  className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm px-3 py-2 text-sm focus:outline-none focus:border-[var(--color-primary)] text-[var(--color-text)]"
                />
              </div>
            </div>
          </section>

          {/* OPTIONS CHECKLIST (all 22+ from prompt) */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs tracking-widest uppercase font-bold text-[var(--color-primary)]">
                {t.options}
              </h3>
              <span className="text-[11px] text-[var(--color-text-muted)]">
                {draft.options.length} sélectionnée(s)
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {ALL_OPTIONS.map((opt) => {
                const checked = draft.options.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleOption(opt)}
                    className={`flex items-center gap-2 text-left p-2 rounded-sm border text-xs transition-colors ${
                      checked
                        ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] text-[var(--color-primary)] font-medium'
                        : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-primary)]'
                    }`}
                  >
                    <div
                      className={`w-3.5 h-3.5 rounded-sm flex items-center justify-center border transition-colors ${
                        checked
                          ? 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white'
                          : 'border-stone-400 bg-[var(--color-surface)]'
                      }`}
                    >
                      {checked && <Check size={10} strokeWidth={3} />}
                    </div>
                    <span className="truncate">{opt}</span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer actions: Supprimer, Appliquer */}
        <div className="p-5 border-t border-[var(--color-border)] bg-[var(--color-background-alt)] flex items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="flex-1 py-3 px-4 border border-[var(--color-border)] text-[var(--color-text)] hover:text-[var(--color-button)] hover:border-[var(--color-button)] rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw size={14} />
            <span>{t.reset}</span>
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex-1 py-3 px-4 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] rounded-sm text-xs font-semibold uppercase tracking-widest transition-colors shadow-sm"
          >
            {t.apply}
          </button>
        </div>
      </div>
    </div>
  );
}
