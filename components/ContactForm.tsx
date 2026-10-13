'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Linkedin,
  Facebook,
  CheckCircle,
  Send,
  MapPin,
  Clock,
} from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface ContactFormProps {
  language: Language;
}

export default function ContactForm({ language }: ContactFormProps) {
  const t = translations[language].contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Marrakech',
    searchType: 'Acquisition Villa / Domaine',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury confidential dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        city: 'Marrakech',
        searchType: 'Acquisition Villa / Domaine',
        message: '',
      });
    }, 900);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#1c1917] text-[#f1ece2] relative overflow-hidden">
      {/* Background architectural ambiance */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src="/images/luxury_villa.jpg"
          alt=""
          className="w-full h-full object-cover filter blur-sm"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
            <span className="w-6 h-[1px] bg-[var(--color-primary)]" />
            <span>{t.kicker}</span>
          </div>
          <h2
            className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.15] text-white !text-white mb-6 text-balance"
            style={{ color: '#FFFFFF' }}
          >
            {t.title}
          </h2>
          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl text-balance">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Premium Contact Form */}
          <div className="lg:col-span-7 bg-[#292524]/90 backdrop-blur-md p-8 sm:p-10 rounded-sm border border-stone-700/60 shadow-2xl">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center"
              >
                <div className="w-14 h-14 bg-[var(--color-primary)]/20 text-[var(--color-secondary)] rounded-full flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-medium text-white mb-3">
                  {t.successTitle}
                </h3>
                <p className="text-stone-300 text-sm max-w-md mx-auto leading-relaxed mb-8">
                  {t.successText}
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-6 py-2.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
                >
                  {language === 'FR' ? 'Envoyer une autre demande' : 'Submit another inquiry'}
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Nom */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                      {t.name} *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={language === 'FR' ? 'Ex: Charles de Montmirail' : 'Ex: Johnathan Sterling'}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                      {t.email} *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="nom@domaine.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Téléphone */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                      {t.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+212 6... / +33 6..."
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                  </div>

                  {/* Ville */}
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                      {t.city}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                    >
                      <option value="Marrakech">Marrakech</option>
                      <option value="Casablanca">Casablanca</option>
                      <option value="Rabat">Rabat</option>
                      <option value="Autre région / Off-Market">
                        {language === 'FR' ? 'Autre région / Off-Market' : 'Other region / Off-Market'}
                      </option>
                    </select>
                  </div>
                </div>

                {/* Type de recherche */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                    {t.searchType}
                  </label>
                  <select
                    value={formData.searchType}
                    onChange={(e) =>
                      setFormData({ ...formData, searchType: e.target.value })
                    }
                    className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 focus:outline-none focus:border-[var(--color-primary)] transition-colors cursor-pointer"
                  >
                    <option value="Acquisition Villa / Domaine">
                      {language === 'FR' ? 'Acquisition Villa / Domaine' : 'Acquiring Villa / Estate'}
                    </option>
                    <option value="Acquisition Riad Historique">
                      {language === 'FR' ? 'Acquisition Riad Historique' : 'Acquiring Historic Riad'}
                    </option>
                    <option value="Acquisition Penthouse / Appartement de Luxe">
                      {language === 'FR' ? 'Acquisition Penthouse / Appartement de Luxe' : 'Acquiring Penthouse / Luxury Apartment'}
                    </option>
                    <option value="Mandat de Vente Confidentiel">
                      {language === 'FR' ? 'Vente / Mandat Exclusif' : 'Listing / Exclusive Mandate'}
                    </option>
                    <option value="Accès Collection Off-Market">
                      {language === 'FR' ? 'Accès Collection Privée Off-Market' : 'Off-Market Private Collection'}
                    </option>
                    <option value="Investissement & Conseil Patrimonial">
                      {language === 'FR' ? 'Investissement & Conseil Patrimonial' : 'Investment & Wealth Advisory'}
                    </option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-stone-400 font-semibold mb-2">
                    {t.message}
                  </label>
                  <textarea
                    rows={4}
                    placeholder={
                      language === 'FR'
                        ? 'Décrivez votre projet, vos critères de recherche ou l’adresse que vous souhaitez confier...'
                        : 'Describe your requirements, preferred timing, or the property you wish to entrust...'
                    }
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#1c1917]/80 border border-stone-700 rounded-sm px-4 py-3 text-sm text-stone-100 placeholder-stone-600 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                  />
                </div>

                {/* Submit button (Primary Deep Terracotta) */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer disabled:opacity-70"
                >
                  <Send size={14} />
                  <span>{isSubmitting ? t.sending : t.submit}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Office Details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <h3
                className="font-serif-luxury text-2xl sm:text-3xl text-white !text-white mb-6"
                style={{ color: '#FFFFFF' }}
              >
                Maison Cali Signature
              </h3>

              <div className="space-y-6 text-sm text-stone-300">
                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.phoneLabel}
                    </p>
                    <a
                      href="tel:+212524432890"
                      className="text-base text-white hover:text-[var(--color-primary)] transition-colors font-medium"
                    >
                      +212 5 24 43 28 90
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.emailLabel}
                    </p>
                    <a
                      href="mailto:contact@calisignature.com"
                      className="text-base text-white hover:text-[var(--color-primary)] transition-colors font-medium"
                    >
                      contact@calisignature.com
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-emerald-400">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      {t.whatsappLabel}
                    </p>
                    <a
                      href="https://wa.me/33745031294?text=Bonjour%20Ahlam,%20je%20souhaite%20des%20renseignements%20sur%20les%20propri%C3%A9t%C3%A9s%20Cali%20Signature."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base text-emerald-300 hover:text-emerald-200 transition-colors font-medium"
                    >
                      +33 7 45 03 12 94 (Ahlam Hamzaoui &middot; Privé)
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4 pt-4 border-t border-stone-800">
                  <div className="w-10 h-10 rounded-sm bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      Siège & Salon Privé
                    </p>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      {t.address}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-sm bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-[var(--color-primary)]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold">
                      Horaires d’Accueil
                    </p>
                    <p className="text-xs text-stone-300">
                      {t.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="pt-6 border-t border-stone-800">
              <p className="text-[10px] uppercase tracking-widest text-stone-400 font-semibold mb-4">
                Suivez Nos Publications Privées
              </p>
              <div className="flex items-center space-x-4">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-sm bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-sm bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-sm bg-stone-800 hover:bg-[var(--color-primary)] text-[#ffffff] hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
