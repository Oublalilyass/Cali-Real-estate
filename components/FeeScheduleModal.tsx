'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, FileText, CheckCircle2, ShieldCheck, Scale, Info } from 'lucide-react';
import { Language } from '@/lib/translations';

interface FeeScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange?: (lang: Language) => void;
}

export default function FeeScheduleModal({
  isOpen,
  onClose,
  language,
  onLanguageChange,
}: FeeScheduleModalProps) {
  if (!isOpen) return null;

  const isFR = language === 'FR';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md">
        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[var(--color-surface)] text-[var(--color-text)] rounded-sm border border-[var(--color-border)] shadow-2xl overflow-hidden flex flex-col font-montserrat my-auto"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[var(--color-border)] bg-[var(--color-background-alt)]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#A37409]/10 border border-[#A37409]/30 flex items-center justify-center text-[#A37409]">
                <Scale size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-primary)] font-semibold">
                  {isFR ? 'Réglementation & Transparence' : 'Regulations & Transparency'}
                </p>
                <h1 className="font-caudex text-xl sm:text-2xl font-normal text-[#A37409] tracking-wide">
                  {isFR ? 'Barème des Honoraires de Vente' : 'Sales Commission & Fee Schedule'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Switcher inside modal */}
              {onLanguageChange && (
                <div className="hidden sm:flex items-center border border-[var(--color-border)] rounded-full px-2 py-0.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => onLanguageChange('FR')}
                    className={`px-1.5 py-0.5 transition-colors ${
                      isFR ? 'text-[var(--color-primary)] underline' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    FR
                  </button>
                  <span className="text-[var(--color-border)]">/</span>
                  <button
                    type="button"
                    onClick={() => onLanguageChange('ENG')}
                    className={`px-1.5 py-0.5 transition-colors ${
                      !isFR ? 'text-[var(--color-primary)] underline' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    ENG
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)] flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-xs sm:text-sm text-[var(--color-text)] leading-relaxed font-light">
            {/* Intro Notice */}
            <div className="p-4 sm:p-5 bg-[var(--color-background)] border-l-2 border-[#A37409] rounded-xs space-y-2">
              <p className="font-semibold text-[var(--color-heading)]">
                {isFR
                  ? 'CALI SIGNATURE REAL ESTATE SARL — Barème applicable aux transactions immobilières au Maroc'
                  : 'CALI SIGNATURE REAL ESTATE SARL — Fee Schedule applicable to property transactions in Morocco'}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {isFR
                  ? 'Les honoraires sont exprimés Hors Taxes (HT) et Toutes Taxes Comprises (TTC), incluant la Taxe sur la Valeur Ajoutée (TVA) marocaine au taux légal en vigueur de 20%. Ils couvrent l’ensemble des prestations de recherche, de sélection exclusive, de valorisation patrimoniale, de vérification des titres fonciers auprès de l’ANCFCC, de négociation et d’accompagnement jusqu’à la signature de l’acte notarié authentique (Loi 32-09).'
                  : 'Fees are quoted exclusive of tax (HT) and inclusive of tax (TTC), incorporating Moroccan Value Added Tax (VAT) at the legal statutory rate of 20%. They cover bespoke property sourcing, valuation, title deed verification with the National Land Registry (ANCFCC), negotiations, and comprehensive support until deed execution before a Moroccan Notary Public (Law 32-09).'}
              </p>
            </div>

            {/* General Rule in Morocco */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '1. Règle Générale de Répartition au Maroc' : '1. Standard Distribution of Fees in Morocco'}
                </span>
              </h2>
              <p>
                {isFR
                  ? 'Conformément aux usages professionnels reconnus au Royaume du Maroc et au Dahir formant Code des Obligations et des Contrats (DOC), les honoraires d’agence pour les transactions immobilières résidentielles s’élèvent à un total de 5% HT (soit 6% TTC), répartis équitablement :'
                  : 'In accordance with established real estate practice in the Kingdom of Morocco and the Moroccan Code of Obligations and Contracts (DOC), standard residential brokerage fees total 5% excl. tax (6% incl. 20% VAT), shared equally between parties:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs shadow-2xs">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold">
                    {isFR ? 'Quote-part Vendeur' : 'Vendor Share'}
                  </p>
                  <p className="font-caudex text-2xl font-normal text-[#A37409] mt-1">
                    2,5% HT <span className="text-sm text-[var(--color-text-muted)] font-sans">(3% TTC)</span>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {isFR ? 'À la charge du propriétaire vendeur' : 'Payable by the seller upon authentic deed'}
                  </p>
                </div>

                <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs shadow-2xs">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold">
                    {isFR ? 'Quote-part Acquéreur' : 'Buyer Share'}
                  </p>
                  <p className="font-caudex text-2xl font-normal text-[#A37409] mt-1">
                    2,5% HT <span className="text-sm text-[var(--color-text-muted)] font-sans">(3% TTC)</span>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {isFR ? 'À la charge de l’acquéreur' : 'Payable by the buyer upon authentic deed'}
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Table by Property Type */}
            <div className="space-y-4">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '2. Barème Détaillé des Ventes par Typologie' : '2. Detailed Sales Commission Scale'}
                </span>
              </h2>

              <div className="overflow-x-auto border border-[var(--color-border)] rounded-xs bg-[var(--color-surface)] shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[var(--color-background-alt)] border-b border-[var(--color-border)] text-[var(--color-heading)] uppercase tracking-wider text-[10px] font-semibold">
                    <tr>
                      <th className="py-3 px-4">{isFR ? 'Typologie du Bien' : 'Property Category'}</th>
                      <th className="py-3 px-4">{isFR ? 'Tranche de Prix (MAD / €)' : 'Price Bracket'}</th>
                      <th className="py-3 px-4 text-right">{isFR ? 'Taux d’Honoraires Maximum' : 'Maximum Commission'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-light">
                    <tr>
                      <td className="py-3.5 px-4 font-medium text-stone-900" rowSpan={4}>
                        {isFR ? 'Villas, Riads d’Art, Penthouses & Demeures de Maître' : 'Villas, Heritage Riads, Penthouses & Estates'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Jusqu’à 3 000 000 MAD (~280 000 €)' : 'Up to 3,000,000 MAD (~€280,000)'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? 'Forfait minimum 150 000 MAD TTC (ou 5% HT)' : 'Flat min. 150,000 MAD incl. VAT (or 5% excl.)'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4">{isFR ? 'De 3 000 001 à 15 000 000 MAD' : '3,000,001 to 15,000,000 MAD'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4">{isFR ? 'De 15 000 001 à 35 000 000 MAD' : '15,000,001 to 35,000,000 MAD'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">4,5% HT (5,4% TTC)</td>
                    </tr>
                    <tr>
                      <td className="py-3.5 px-4">{isFR ? 'Au-delà de 35 000 000 MAD (~3,2M €)' : 'Over 35,000,000 MAD (~€3.2M)'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '4% HT (4,8% TTC) ou convention sur mesure' : '4% excl. VAT (4.8% incl.) or tailored agreement'}
                      </td>
                    </tr>

                    <tr className="bg-[var(--color-background)]/50">
                      <td className="py-3.5 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Appartements Résidentiels & Pied-à-terre' : 'Luxury Apartments & Pied-à-terre'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Toutes tranches de prix' : 'All price ranges'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>

                    <tr>
                      <td className="py-3.5 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Terrains Constructibles Titrés (Villas & Résidentiel)' : 'Titled Building Land (Villas & Residential)'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Toutes surfaces' : 'All plot sizes'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>

                    <tr className="bg-[var(--color-background)]/50">
                      <td className="py-3.5 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Terrains Agricoles / Procédure VNA (Vocation Non Agricole)' : 'Agricultural & VNA Land (Non-Moroccan status)'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Palmeraie, Ourika, Régions rurales' : 'Palmeraie, Ourika, Rural regions'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '6% HT (7,2% TTC) avec suivi VNA' : '6% excl. VAT (7.2% incl.) with VNA oversight'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-3.5 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Murs Commerciaux, Riads d’Hôtes & Établissements Touristiques' : 'Commercial Walls, Guest Riads & Boutique Hotels'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Actifs hôteliers & maisons d’hôtes classées' : 'Hospitality assets & licensed guest palaces'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '6% à 8% HT selon la structure d’exploitation' : '6% to 8% excl. VAT depending on operating structure'}
                      </td>
                    </tr>

                    <tr className="bg-[var(--color-background)]/50">
                      <td className="py-3.5 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Cession de Droit au Bail / Fonds de Commerce' : 'Commercial Lease Transfer / Business Assets'}
                      </td>
                      <td className="py-3.5 px-4">{isFR ? 'Locaux commerciaux et emplacements n°1' : 'Prime commercial retail positions'}</td>
                      <td className="py-3.5 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '10% HT du montant de la cession (min. 60 000 MAD HT)' : '10% excl. VAT of transfer amount (min. 60,000 MAD excl.)'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Rentals Scale */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '3. Barème des Locations Longue Durée de Prestige' : '3. Long-term Luxury Rentals Scale'}
                </span>
              </h2>
              <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--color-border)] pb-2">
                  <span className="font-medium text-[var(--color-heading)]">
                    {isFR ? 'Honoraires à la charge du Preneur (Locataire)' : 'Fee payable by Tenant'}
                  </span>
                  <span className="font-semibold text-[#A37409]">
                    {isFR ? '1 mois de loyer mensuel HT (+ 20% TVA)' : '1 month rent excl. VAT (+ 20% VAT)'}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  <span className="font-medium text-[var(--color-heading)]">
                    {isFR ? 'Honoraires à la charge du Bailleur (Propriétaire)' : 'Fee payable by Landlord'}
                  </span>
                  <span className="font-semibold text-[#A37409]">
                    {isFR ? '1 mois de loyer mensuel HT (+ 20% TVA)' : '1 month rent excl. VAT (+ 20% VAT)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Moroccan Legal Conditions */}
            <div className="space-y-3 pt-2">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '4. Dispositions Légales & Notariées au Maroc' : '4. Legal & Notarial Provisions in Morocco'}
                </span>
              </h2>
              <div className="space-y-2 text-xs text-[var(--color-text-muted)] bg-[var(--color-background-alt)] p-4 rounded-xs border border-[var(--color-border)]">
                <p className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#A37409] shrink-0 mt-0.5" />
                  <span>
                    <strong>{isFR ? 'Exigibilité des honoraires :' : 'Due Date:'}</strong>{' '}
                    {isFR
                      ? 'Les honoraires d’agence ne sont exigibles qu’au jour de la signature de l’acte authentique de vente définitif par-devant Notaire (Loi n° 32-09) et après constatation de la disponibilité effective des fonds.'
                      : 'Agency fees become strictly due and payable upon the execution of the final authentic title deed before a Moroccan Notary (Law 32-09) and effective clearance of escrow funds.'}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#A37409] shrink-0 mt-0.5" />
                  <span>
                    <strong>{isFR ? 'Séquestre notarié (CDG) :' : 'Notarial Escrow:'}</strong>{' '}
                    {isFR
                      ? 'Tous les versements d’acomptes, garanties ou prix de vente transitent obligatoirement par le compte séquestre notarié à la Caisse de Dépôt et de Gestion (CDG).'
                      : 'All earnest deposits, escrow payments and sale proceeds are deposited exclusively into the notary’s official escrow account with the Caisse de Dépôt et de Gestion (CDG).'}
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-[#A37409] shrink-0 mt-0.5" />
                  <span>
                    <strong>{isFR ? 'Frais d’acquisition annexes :' : 'Additional Closing Costs:'}</strong>{' '}
                    {isFR
                      ? 'Les honoraires de l’agence ne comprennent pas les droits d’enregistrement (4% à 5%), la taxe de conservation foncière (1,5% + 200 MAD), ni les honoraires notariés réglementés (environ 1% HT), qui demeurent à la charge exclusive de l’acquéreur.'
                      : 'Agency fees do not include government registration duties (4% to 5%), land registry transfer taxes (1.5% + 200 MAD), or statutory notarial fees (~1% excl. tax), which remain payable by the purchaser.'}
                  </span>
                </p>
              </div>
            </div>

            {/* Sign-off */}
            <div className="pt-4 border-t border-stone-200 text-stone-500 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>
                {isFR
                  ? 'Cali Signature Real Estate SARL — Document mis à jour le 1er janvier 2026'
                  : 'Cali Signature Real Estate SARL — Updated as of January 1, 2026'}
              </p>
              <p className="text-[#A37409] font-medium">
                Marrakech &middot; Casablanca &middot; Rabat
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
