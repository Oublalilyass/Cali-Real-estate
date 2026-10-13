'use client';

import React, { useState } from 'react';
import {
  X,
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Calendar,
  Check,
  Phone,
  MessageCircle,
  Share2,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Property } from '@/types/property';
import { Language } from '@/lib/translations';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
  language: Language;
  currency: 'EUR' | 'MAD';
}

export default function PropertyModal({
  property,
  onClose,
  language,
  currency,
}: PropertyModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryContact, setInquiryContact] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCallbackSubmitted(true);
  };

  if (!property) return null;

  const displayTitle = language === 'FR' ? property.title : property.titleEn;
  const displayFull =
    language === 'FR' ? property.fullDescription : property.fullDescriptionEn;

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

  const images =
    property.gallery && property.gallery.length > 0
      ? property.gallery
      : [property.image];

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Bonjour Ahlam, je souhaite recevoir le dossier confidentiel de la propriété "${property.title}" (Réf: ${property.reference}).`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-4xl bg-[var(--color-surface)] text-[var(--color-text)] rounded-sm shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-auto border border-[var(--color-border)]">
        {/* Sticky Top Bar */}
        <div className="px-6 py-4 bg-[var(--color-background-alt)] border-b border-[var(--color-border)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest font-bold text-[var(--color-primary)] bg-[var(--color-primary)]/10 px-2.5 py-1 rounded-sm">
              {property.reference}
            </span>
            <span className="text-xs text-[var(--color-text-muted)] font-medium">
              {property.city} · {property.district}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-[var(--color-text-muted)] hover:text-[var(--color-text)] rounded-full hover:bg-[var(--color-border)]/50 transition-colors"
            aria-label="Fermer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8">
          {/* Main Gallery Carousel */}
          <div className="relative aspect-[16/9] bg-stone-900 rounded-sm overflow-hidden shadow-inner">
            <img
              src={images[activeImageIndex]}
              alt={displayTitle}
              className="w-full h-full object-cover object-center transition-all duration-300"
              referrerPolicy="no-referrer"
            />

            {/* Navigation buttons */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Image précédente"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center backdrop-blur-sm transition-colors"
                  aria-label="Image suivante"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {/* Counter */}
            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-[10px] px-2.5 py-1 rounded-sm tracking-widest backdrop-blur-sm font-mono">
              {activeImageIndex + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnails strip */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-14 rounded-sm overflow-hidden shrink-0 border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[var(--color-primary)] ring-1 ring-[var(--color-primary)]'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Header Info: Title & Price */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-[var(--color-border)]">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-[var(--color-primary)] font-semibold mb-1">
                {property.type} · {property.city}
              </p>
              <h1 className="font-caudex text-2xl sm:text-3xl font-medium text-[#A37409]">
                {displayTitle}
              </h1>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                {property.isOffMarket
                  ? 'Mandat Privé'
                  : language === 'FR'
                  ? 'Prix de Présentation'
                  : 'Listing Price'}
              </p>
              <p className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[var(--color-primary)]">
                {property.isOffMarket
                  ? language === 'FR'
                    ? 'Prix sur demande'
                    : 'Upon Request'
                  : formattedPrice}
              </p>
            </div>
          </div>

          {/* Key Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 bg-[var(--color-background-alt)] p-4 rounded-sm border border-[var(--color-border)] text-center">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                Chambres
              </p>
              <p className="font-serif-luxury text-xl font-semibold text-[var(--color-heading)] mt-0.5">
                {property.bedrooms > 0 ? property.bedrooms : 'Terrain'}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                Salles de bain
              </p>
              <p className="font-serif-luxury text-xl font-semibold text-[var(--color-heading)] mt-0.5">
                {property.bathrooms > 0 ? property.bathrooms : '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                Surface habitable
              </p>
              <p className="font-serif-luxury text-xl font-semibold text-[var(--color-heading)] mt-0.5">
                {property.surface > 0 ? `${property.surface} m²` : '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[var(--color-text-muted)]">
                Terrain / Parc
              </p>
              <p className="font-serif-luxury text-xl font-semibold text-[var(--color-heading)] mt-0.5">
                {property.landSurface ? `${property.landSurface} m²` : '—'}
              </p>
            </div>
          </div>

          {/* Editorial Description */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-primary)] mb-3">
              Description de la Propriété
            </h3>
            <p className="text-sm text-[var(--color-text)] leading-relaxed font-light whitespace-pre-line">
              {displayFull}
            </p>
          </div>

          {/* Options & Equipment list */}
          {property.options && property.options.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-widest font-bold text-[var(--color-primary)] mb-3">
                Prestations & Équipements
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {property.options.map((opt) => (
                  <div
                    key={opt}
                    className="flex items-center gap-2 p-2 bg-[var(--color-background)] rounded-sm border border-[var(--color-border)] text-xs text-[var(--color-text)]"
                  >
                    <Check size={13} className="text-[var(--color-primary)] shrink-0" />
                    <span className="truncate">{opt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Dedicated Advisor Contact Section (Exact Layout of contact.png with Ahlam HAMZAOUI) */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 mt-10">
            {/* Left Column: Ahlam HAMZAOUI Portrait Photo with Name & Role Overlay */}
            <div className="md:col-span-5 relative min-h-[320px] bg-stone-900 overflow-hidden">
              <img
                src="/images/ahlam_hamzaoui.jpg"
                alt="Ahlam HAMZAOUI - Cali Signature Real Estate"
                className="w-full h-full object-cover object-center filter saturate-[105%]"
                referrerPolicy="no-referrer"
              />
              {/* Subtle Dark Gradient at Bottom for Legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

              {/* Name, Title & Location Overlaid on Photo */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h4 className="font-caudex text-2xl font-normal tracking-wide text-white uppercase drop-shadow-md">
                  Ahlam HAMZAOUI
                </h4>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#dfc282] font-semibold mt-1">
                  CONSULTANTE EN IMMOBILIER
                </p>
                <div className="flex items-center gap-1.5 text-xs text-stone-300 font-light mt-2">
                  <MapPin size={12} className="text-[#c5a059]" />
                  <span>{property.city} &middot; Maroc</span>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Lines & Request Callback Form */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[var(--color-background)] space-y-6">
              <div className="space-y-3.5">
                {/* Direct Phone Line */}
                <a
                  href="tel:+33745031294"
                  className="w-full py-3 px-4 bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-primary)] text-[var(--color-text)] rounded-xs flex items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wider transition-colors shadow-2xs"
                >
                  <Phone size={14} className="text-[var(--color-primary)]" />
                  <span>+33 7 45 03 12 94</span>
                </a>

                {/* Direct WhatsApp Action Button to Ahlam */}
                <a
                  href={`https://wa.me/33745031294?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#128C7E] hover:bg-[#075E54] text-white rounded-xs flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-xs"
                >
                  <MessageCircle size={14} />
                  <span>{language === 'FR' ? 'WHATSAPP PRIVÉ (AHLAM)' : 'PRIVATE WHATSAPP (AHLAM)'}</span>
                </a>
              </div>

              {/* Request Call Back Section */}
              <div className="pt-4 border-t border-[var(--color-border)] space-y-3">
                <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-heading)] font-semibold">
                  {language === 'FR' ? 'ÊTRE RAPPELÉ' : 'REQUEST A CALL BACK'}
                </p>

                {callbackSubmitted ? (
                  <div className="p-3 bg-[var(--color-success)]/10 border border-[var(--color-success)]/30 text-[var(--color-success)] text-xs rounded-xs flex items-center gap-2">
                    <Check size={14} className="text-[var(--color-success)]" />
                    <span>
                      {language === 'FR'
                        ? 'Demande bien enregistrée. Ahlam vous contactera très rapidement.'
                        : 'Request registered. Ahlam will get in touch shortly.'}
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleCallbackSubmit} className="space-y-2.5">
                    <input
                      type="tel"
                      required
                      value={callbackPhone}
                      onChange={(e) => setCallbackPhone(e.target.value)}
                      placeholder={
                        language === 'FR'
                          ? 'Entrez votre numéro de téléphone'
                          : 'Enter your phone number'
                      }
                      className="w-full px-3.5 py-2.5 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] text-xs focus:outline-none focus:border-[var(--color-primary)] rounded-xs"
                    />
                    <button
                      type="submit"
                      className="w-full py-3 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-[0.2em] font-semibold transition-colors rounded-xs shadow-xs"
                    >
                      {language === 'FR' ? 'ÊTRE RAPPELÉ' : 'CALL ME BACK'}
                    </button>
                  </form>
                )}
              </div>

              {/* Bottom "En Savoir Plus" link */}
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] hover:text-[var(--color-primary)] uppercase tracking-wider font-semibold transition-colors"
                >
                  <span>{language === 'FR' ? 'EN SAVOIR PLUS' : 'LEARN MORE'}</span>
                  <span>&rarr;</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
