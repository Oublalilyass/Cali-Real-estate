'use client';

import React, { useState } from 'react';
import { X, Lock, CheckCircle, Send, KeyRound } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface OffMarketModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export default function OffMarketModal({
  isOpen,
  onClose,
  language,
}: OffMarketModalProps) {
  const t = translations[language].offMarketModal;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Villas & Domaines Confidentiels',
    budget: 'Plus de 3 000 000 €',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      interest: 'Villas & Domaines Confidentiels',
      budget: 'Plus de 3 000 000 €',
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-[#1c1917] text-[#f1ece2] rounded-sm shadow-2xl overflow-hidden z-10 border border-[var(--color-primary)]/40 my-auto">
        {/* Header */}
        <div className="px-6 py-5 bg-[#292524] border-b border-stone-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-[var(--color-primary)]" />
            <span className="text-xs uppercase tracking-widest font-bold text-stone-200">
              Cali Signature Private Office
            </span>
          </div>

          <button
            onClick={handleResetAndClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-full hover:bg-stone-700/50 transition-colors"
            aria-label={language === 'FR' ? 'Fermer' : 'Close'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-secondary)] flex items-center justify-center mx-auto">
                <CheckCircle size={32} />
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white">
                {language === 'FR' ? 'Demande Enregistrée' : 'Request Received'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto leading-relaxed">
                {t.sentSuccess}
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-6 px-6 py-2.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] text-xs uppercase tracking-widest font-semibold rounded-sm transition-colors"
              >
                {language === 'FR' ? 'Fermer' : 'Close'}
              </button>
            </div>
          ) : (
            <>
              {/* Title & Discretion Notice */}
              <div className="mb-6">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-white mb-2">
                  {t.title}
                </h3>
                <p className="text-xs text-stone-300 font-light leading-relaxed mb-4">
                  {t.subtitle}
                </p>

                <div className="bg-[#292524] border border-amber-500/30 p-3 rounded-sm flex items-start gap-3 text-xs text-amber-200/90 font-light">
                  <KeyRound size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <span>{t.ndaNotice}</span>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-semibold mb-1">
                    {t.name} *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-[#141210] border border-stone-700 rounded-sm px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)] placeholder-stone-500"
                    placeholder="Nom complet"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      {t.email} *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[#141210] border border-stone-700 rounded-sm px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)] placeholder-stone-500"
                      placeholder="email@domaine.com"
                    />
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-stone-400 font-semibold mb-1">
                      {t.phone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full bg-[#141210] border border-stone-700 rounded-sm px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)] placeholder-stone-500"
                      placeholder="+212 6... / +33 6..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-semibold mb-1">
                    {t.interest}
                  </label>
                  <select
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-[#141210] border border-stone-700 rounded-sm px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)]"
                  >
                    <option value="Villas & Domaines Confidentiels">
                      Villas & Domaines Confidentiels (Palmeraie / Atlas)
                    </option>
                    <option value="Riads Historiques d'Art">
                      Riads Historiques d’Art (Médina)
                    </option>
                    <option value="Penthouses & Front de Mer">
                      Penthouses & Front de Mer (Casablanca)
                    </option>
                    <option value="Résidences Diplomatiques">
                      Résidences Diplomatiques (Rabat Souissi)
                    </option>
                    <option value="Mandat de Vente Confidentiel">
                      Confier un bien en vente Off-Market
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block uppercase tracking-wider text-stone-400 font-semibold mb-1">
                    {t.budget}
                  </label>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className="w-full bg-[#141210] border border-stone-700 rounded-sm px-3.5 py-2.5 text-white focus:outline-none focus:border-[var(--color-primary)]"
                  >
                    <option value="1 000 000 € – 2 500 000 €">
                      1 000 000 € – 2 500 000 €
                    </option>
                    <option value="2 500 000 € – 5 000 000 €">
                      2 500 000 € – 5 000 000 €
                    </option>
                    <option value="Plus de 5 000 000 €">
                      Plus de 5 000 000 €
                    </option>
                    <option value="Plus de 10 000 000 €">
                      Plus de 10 000 000 € (Domaines Singuliers)
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-4 py-3.5 bg-[var(--color-button)] hover:bg-[var(--color-button-hover)] text-[var(--color-button-text)] uppercase tracking-widest font-semibold rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send size={13} />
                  <span>{isSubmitting ? (language === 'FR' ? 'Transmission sécurisée...' : 'Transmitting...') : t.submit}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
