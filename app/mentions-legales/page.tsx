'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Globe, Building2 } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Language } from '@/lib/translations';

export default function MentionsLegalesPage() {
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
              <span>{isFR ? 'INFORMATIONS JURIDIQUES & RÉGLEMENTATION' : 'LEGAL & REGULATORY FRAMEWORK'}</span>
            </div>
            <h1 className="font-caudex text-3xl sm:text-5xl font-normal text-[#A37409] tracking-tight leading-tight">
              {isFR ? 'Mentions Légales' : 'Legal Notice'}
            </h1>
            <p className="mt-3 text-xs sm:text-sm text-[var(--color-text-muted)] font-light max-w-2xl">
              {isFR
                ? 'Informations légales et réglementaires relatives à la société CALI SIGNATURE REAL ESTATE SARL et à l’utilisation du site calisignature.com.'
                : 'Corporate, regulatory and statutory notice regarding CALI SIGNATURE REAL ESTATE SARL and the use of calisignature.com.'}
            </p>
          </div>

          {/* Content Card */}
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-sm p-6 sm:p-10 shadow-lg space-y-10 text-xs sm:text-sm text-[var(--color-text)] leading-relaxed font-light">
            {/* 1. Identification de l'entreprise */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '1. Identification de l’Éditeur' : '1. Publisher Identification'}</span>
              </h2>

              <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs grid grid-cols-1 md:grid-cols-2 gap-4 text-xs shadow-2xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Dénomination sociale' : 'Legal Entity Name'}
                  </p>
                  <p className="font-semibold text-[var(--color-heading)] mt-0.5">
                    CALI SIGNATURE REAL ESTATE SARL
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Forme juridique' : 'Corporate Form'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    {isFR ? 'Société à Responsabilité Limitée (SARL)' : 'Limited Liability Company under Moroccan Law (SARL)'}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Capital social' : 'Registered Capital'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">500 000,00 MAD (entièrement libéré)</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Fondatrice & Directrice Générale' : 'Founder & Managing Director'}
                  </p>
                  <p className="font-semibold text-[#A37409] mt-0.5">Ahlam HAMZAOUI</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Siège social (Marrakech)' : 'Registered Office (Marrakech)'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    Angle Avenue Mohammed VI et Rue du Temple, Guéliz, 40000 Marrakech, Royaume du Maroc
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Bureaux de représentation' : 'Branches'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    Casablanca (Boulevard d’Anfa) &middot; Rabat (Souissi)
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Registre du Commerce (RC)' : 'Commercial Register (RC)'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">Tribunal de Commerce de Marrakech n° 112 458</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Identifiant Commun de l’Entreprise (ICE)' : 'Common Enterprise Identifier (ICE)'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5 font-mono">002849173000045</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Identifiant Fiscal (IF) & Taxe Professionnelle (TP)' : 'Tax Number & Business Tax'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    IF : 52894120 &middot; TP : 45210985
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Contacts Directs' : 'Direct Inquiries'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    +33 7 45 03 12 94 &middot; contact@calisignature.com
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Réglementation marocaine */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '2. Cadre Juridique & Réglementaire' : '2. Legal & Regulatory Framework'}</span>
              </h2>
              <div className="space-y-2 text-[var(--color-text)]">
                <p>
                  <strong>{isFR ? 'Cadre légal :' : 'Statutory Code:'}</strong>{' '}
                  {isFR
                    ? 'Activité exercée conformément au Dahir du 9 Ramadan 1331 (12 août 1913) formant Code des Obligations et des Contrats (DOC), à la Loi n° 31-08 édictant des mesures de protection du consommateur au Maroc, et aux règles professionnelles d’intermédiation immobilière.'
                    : 'Real estate advisory and transactions conducted under the Moroccan Dahir of Obligations and Contracts (DOC), Consumer Protection Law No. 31-08, and standards established by the Moroccan real estate brokerage profession.'}
                </p>
                <p>
                  <strong>{isFR ? 'Transactions Notariées :' : 'Notarial Conveyancing:'}</strong>{' '}
                  {isFR
                    ? 'Chaque transaction immobilière de vente fait obligatoirement l’objet d’un acte authentique reçu par un Notaire au Maroc (Loi 32-09) et d’une inscription au titre foncier à l’Agence Nationale de la Conservation Foncière, du Cadastre et de la Cartographie (ANCFCC - Loi 14-07).'
                    : 'Every conveyance is executed under authentic seal by an accredited Moroccan Notary (Law 32-09) with title registration at the National Land Registry Agency (ANCFCC - Law 14-07).'}
                </p>
                <p>
                  <strong>{isFR ? 'Assurance Responsabilité Civile Professionnelle :' : 'Professional Indemnity Insurance:'}</strong>{' '}
                  {isFR
                    ? 'Police d’assurance n° 45892019 souscrite auprès de Wafa Assurance Maroc, couvrant les activités d’intermédiation et de conseil en immobilier.'
                    : 'Insurance policy No. 45892019 underwritten by Wafa Assurance Morocco.'}
                </p>
              </div>
            </div>

            {/* 3. Protection des données (CNDP) */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '3. Protection des Données Personnelles (CNDP & Loi 09-08)' : '3. Personal Data Protection (CNDP & Law 09-08)'}</span>
              </h2>
              <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs space-y-2 text-xs">
                <p>
                  {isFR
                    ? 'Conformément à la Loi marocaine n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel, ce site a fait l’objet d’une déclaration auprès de la Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP) sous le n° D-W-847/2026.'
                    : 'In compliance with Moroccan Law No. 09-08 on the protection of individuals with regard to personal data processing, this site is registered with the National Commission for Data Protection (CNDP) under declaration No. D-W-847/2026.'}
                </p>
                <p>
                  {isFR
                    ? 'Vous disposez d’un droit d’accès, de modification, de rectification et de suppression des données qui vous concernent en écrivant à : dpo@calisignature.com.'
                    : 'You hold a right of access, rectification, and deletion regarding your personal records by writing to: dpo@calisignature.com.'}
                </p>
              </div>
            </div>

            {/* 4. Propriété intellectuelle */}
            <div className="space-y-4">
              <h2 className="font-caudex text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-6 h-[1.5px] bg-[#A37409]" />
                <span>{isFR ? '4. Propriété Intellectuelle (OMPIC & Droits d’Auteur)' : '4. Intellectual Property (OMPIC & Copyright)'}</span>
              </h2>
              <p>
                {isFR
                  ? 'La marque "Cali Signature Real Estate", les éléments graphiques, photographies de domaines, captations vidéo et contenus rédactionnels sont protégés par la législation marocaine (Loi n° 2-00 relative aux droits d’auteur) et les dépôts de marques auprès de l’OMPIC. Toute utilisation ou reproduction non autorisée est rigoureusement interdite.'
                  : 'The mark "Cali Signature Real Estate", trademarks, aerial footage, property imagery and editorial texts are protected by Moroccan copyright law (Law No. 2-00) and trademark registrations with the OMPIC. Any unauthorized duplication is strictly prohibited.'}
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
