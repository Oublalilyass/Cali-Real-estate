'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Scale, CheckCircle2, Globe, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Language } from '@/lib/translations';

export default function BaremeHonorairesPage() {
  const [language, setLanguage] = useState<Language>('FR');
  const isFR = language === 'FR';

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] flex flex-col font-montserrat">
      <Header
        language={language}
        onLanguageChange={setLanguage}
      />

      <main className="flex-1 pt-40 sm:pt-44 pb-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          {/* Back Navigation & Breadcrumb */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-[var(--color-border)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-semibold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{isFR ? 'Retour à l’accueil' : 'Back to Home'}</span>
            </Link>

            {/* Language Switcher */}
            <div className="flex items-center border border-[var(--color-border)] rounded-full px-2.5 py-1 text-xs font-semibold">
              <Globe size={12} className="mr-1.5 text-[var(--color-primary)]" />
              <button
                type="button"
                onClick={() => setLanguage('FR')}
                className={`px-1.5 py-0.5 transition-colors ${
                  isFR ? 'text-[var(--color-primary)] underline' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                FR
              </button>
              <span className="text-[var(--color-border)]">/</span>
              <button
                type="button"
                onClick={() => setLanguage('ENG')}
                className={`px-1.5 py-0.5 transition-colors ${
                  !isFR ? 'text-[var(--color-primary)] underline' : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                ENG
              </button>
            </div>
          </div>

          {/* Page Title with h1 in #A37409 */}
          <div className="mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] font-semibold text-[var(--color-primary)] mb-3">
              <span className="w-6 h-[1px] bg-[var(--color-border)]" />
              <span>{isFR ? 'TRANSPARENCE & USAGES AU MAROC' : 'TRANSPARENCY & MOROCCAN REGULATIONS'}</span>
            </div>
            <h1 className="font-caudex text-3xl sm:text-5xl font-normal text-[#A37409] tracking-tight leading-tight">
              {isFR ? 'Barème des Honoraires de Vente' : 'Sales Commission & Fee Schedule'}
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-[var(--color-text-muted)] font-light max-w-2xl">
              {isFR
                ? 'Conformément aux usages professionnels régissant les transactions immobilières de prestige au Royaume du Maroc et au Dahir des Obligations et des Contrats (DOC).'
                : 'In accordance with luxury real estate practice in the Kingdom of Morocco, regulated notarial authentication, and the Moroccan Code of Obligations and Contracts.'}
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6 sm:p-10 shadow-lg space-y-10 text-xs sm:text-sm text-[var(--color-text)] leading-relaxed font-light">
            {/* Intro Notice */}
            <div className="p-5 bg-[var(--color-background-alt)] border-l-3 border-[#A37409] rounded-xs space-y-2">
              <p className="font-semibold text-[var(--color-heading)]">
                {isFR
                  ? 'CALI SIGNATURE REAL ESTATE SARL — Barème des Honoraires de Transaction'
                  : 'CALI SIGNATURE REAL ESTATE SARL — Property Transaction Fee Scale'}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {isFR
                  ? 'Toutes les transactions sont soumises à la TVA marocaine au taux de 20%. Les honoraires comprennent l’avis de valeur patrimoniale, la constitution du dossier de vente, la vérification des titres auprès de l’ANCFCC, la commercialisation confidentielle et l’assistance juridique jusqu’à la signature de l’acte notarié authentique (Loi 32-09).'
                  : 'All property transactions are subject to Moroccan VAT at the statutory rate of 20%. Commissions cover valuation, title deeds audits at the ANCFCC, confidential marketing, and full legal support until authentic deed execution before a Moroccan Notary (Law 32-09).'}
              </p>
            </div>

            {/* 1. General Rule */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '1. Règle Générale de Répartition au Maroc' : '1. Standard Moroccan Distribution Rule'}</span>
              </h2>
              <p>
                {isFR
                  ? 'Sauf convention expresse contraire insérée dans le mandat, les honoraires de transaction au Maroc sont partagés équitablement entre les parties :'
                  : 'Unless specifically provided otherwise in the agency agreement, brokerage fees in Morocco are split equally between buyer and seller:'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs shadow-2xs">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold">
                    {isFR ? 'Part Vendeur' : 'Seller Share'}
                  </p>
                  <p className="font-caudex text-2xl sm:text-3xl font-normal text-[#A37409] mt-1">
                    2,5% HT <span className="text-sm text-[var(--color-text-muted)] font-sans">(3% TTC)</span>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {isFR ? 'À la charge du propriétaire vendeur' : 'Payable by vendor upon completion'}
                  </p>
                </div>

                <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs shadow-2xs">
                  <p className="text-[10px] uppercase tracking-widest text-[var(--color-primary)] font-semibold">
                    {isFR ? 'Part Acquéreur' : 'Buyer Share'}
                  </p>
                  <p className="font-caudex text-2xl sm:text-3xl font-normal text-[#A37409] mt-1">
                    2,5% HT <span className="text-sm text-[var(--color-text-muted)] font-sans">(3% TTC)</span>
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1">
                    {isFR ? 'À la charge de l’acquéreur' : 'Payable by purchaser upon completion'}
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Detailed Table */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '2. Barème par Typologie de Propriété' : '2. Fee Scale by Property Typology'}</span>
              </h2>

              <div className="overflow-x-auto border border-[var(--color-border)] rounded-xs bg-[var(--color-surface)] shadow-2xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[var(--color-background-alt)] border-b border-[var(--color-border)] text-[var(--color-heading)] uppercase tracking-wider text-[10px] font-semibold">
                    <tr>
                      <th className="py-3.5 px-4">{isFR ? 'Typologie du Bien' : 'Property Type'}</th>
                      <th className="py-3.5 px-4">{isFR ? 'Tranche de Valeur (MAD / €)' : 'Value Bracket'}</th>
                      <th className="py-3.5 px-4 text-right">{isFR ? 'Honoraires Maximum' : 'Maximum Commission'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 font-light">
                    <tr>
                      <td className="py-4 px-4 font-medium text-[var(--color-heading)]" rowSpan={4}>
                        {isFR ? 'Villas, Palais, Riads d’Art & Penthouses' : 'Villas, Palaces, Riads & Penthouses'}
                      </td>
                      <td className="py-4 px-4">{isFR ? 'Jusqu’à 3 000 000 MAD (~280 000 €)' : 'Up to 3,000,000 MAD (~€280k)'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? 'Forfait minimum 150 000 MAD TTC (ou 5% HT)' : 'Flat min. 150,000 MAD incl. VAT (or 5% excl.)'}
                      </td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4">{isFR ? 'De 3 000 001 à 15 000 000 MAD' : '3,000,001 to 15,000,000 MAD'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4">{isFR ? 'De 15 000 001 à 35 000 000 MAD' : '15,000,001 to 35,000,000 MAD'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">4,5% HT (5,4% TTC)</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4">{isFR ? 'Au-delà de 35 000 000 MAD (~3,2M €)' : 'Over 35,000,000 MAD (~€3.2M)'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '4% HT (4,8% TTC) ou convention sur mesure' : '4% excl. VAT (4.8% incl.) or bespoke fee'}
                      </td>
                    </tr>

                    <tr className="bg-[var(--color-background)]/50">
                      <td className="py-4 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Appartements & Résidences de Prestige' : 'Luxury Apartments & Residences'}
                      </td>
                      <td className="py-4 px-4">{isFR ? 'Toutes tranches de prix' : 'All price categories'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>

                    <tr>
                      <td className="py-4 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Terrains Constructibles Titrés (Palmeraie, Anfa, Souissi)' : 'Titled Building Plots (Palmeraie, Anfa, Souissi)'}
                      </td>
                      <td className="py-4 px-4">{isFR ? 'Toutes surfaces' : 'All plot surfaces'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">5% HT (6% TTC)</td>
                    </tr>

                    <tr className="bg-[var(--color-background)]/50">
                      <td className="py-4 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Domaines Agricoles & Terrains sous VNA (Non-Marocains)' : 'Agricultural Estates & VNA Land (Non-Moroccans)'}
                      </td>
                      <td className="py-4 px-4">{isFR ? 'Ourika, Amizmiz, Régions rurales' : 'Ourika, Amizmiz, Rural countryside'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '6% HT (7,2% TTC) avec suivi VNA' : '6% excl. VAT (7.2% incl.) with VNA support'}
                      </td>
                    </tr>

                    <tr>
                      <td className="py-4 px-4 font-medium text-[var(--color-heading)]">
                        {isFR ? 'Murs Commerciaux, Riads d’Hôtes & Hôtels' : 'Commercial Assets, Boutique Hotels & Guest Riads'}
                      </td>
                      <td className="py-4 px-4">{isFR ? 'Actifs hôteliers & maisons d’hôtes agréées' : 'Licensed hospitality businesses'}</td>
                      <td className="py-4 px-4 text-right font-medium text-[#A37409]">
                        {isFR ? '6% à 8% HT selon montage juridique' : '6% to 8% excl. VAT depending on structure'}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Notarial & Legal Notice */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '3. Dispositions Notariées & Séquestre Légal' : '3. Notarial Provisions & Legal Escrow'}</span>
              </h2>
              <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs space-y-3 text-xs">
                <p>
                  <strong>{isFR ? '1. Sécurité Notariée (Loi 32-09) :' : '1. Notarial Security (Law 32-09):'}</strong>{' '}
                  {isFR
                    ? 'Toutes les transactions immobilières au Maroc sont instrumentées par acte authentique par-devant Notaire. Les fonds de la vente sont déposés sur le compte séquestre de la Caisse de Dépôt et de Gestion (CDG).'
                    : 'All real estate conveyances in Morocco are executed in authentic notarial form before an accredited Notary Public. Transaction funds are strictly held in escrow with the Caisse de Dépôt et de Gestion (CDG).'}
                </p>
                <p>
                  <strong>{isFR ? '2. Frais d’acquisition à la charge de l’acquéreur :' : '2. Closing Costs payable by purchaser:'}</strong>{' '}
                  {isFR
                    ? 'En sus des honoraires d’agence, l’acquéreur s’acquitte des droits fiscaux : Droits d’enregistrement (4% pour le bâti, 5% pour le non-bâti), Conservation Foncière ANCFCC (1,5% + 200 MAD), honoraires de notaire (environ 1% HT) et débours divers.'
                    : 'In addition to agency commissions, the purchaser pays statutory government duties: Registration tax (4% built, 5% vacant), Land Registry ANCFCC (1.5% + 200 MAD), statutory notarial fees (~1% excl. tax) and disbursements.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
