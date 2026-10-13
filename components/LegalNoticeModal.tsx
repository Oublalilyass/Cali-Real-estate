'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Building2, Lock, Scale, UserCheck, Globe } from 'lucide-react';
import { Language } from '@/lib/translations';

interface LegalNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onLanguageChange?: (lang: Language) => void;
}

export default function LegalNoticeModal({
  isOpen,
  onClose,
  language,
  onLanguageChange,
}: LegalNoticeModalProps) {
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
                <ShieldCheck size={18} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--color-primary)] font-semibold">
                  {isFR ? 'Informations Juridiques & Réglementaires' : 'Legal & Regulatory Information'}
                </p>
                <h1 className="font-caudex text-xl sm:text-2xl font-normal text-[#A37409] tracking-wide">
                  {isFR ? 'Mentions Légales' : 'Legal Notice'}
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
            {/* 1. Identification de l'entreprise */}
            <div className="space-y-4">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '1. Identification de l’Entreprise' : '1. Corporate Identification'}
                </span>
              </h2>

              <div className="p-5 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs grid grid-cols-1 md:grid-cols-2 gap-4 text-xs shadow-2xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Dénomination sociale' : 'Legal Company Name'}
                  </p>
                  <p className="font-semibold text-[var(--color-heading)] mt-0.5">
                    CALI SIGNATURE REAL ESTATE SARL
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Forme juridique' : 'Legal Status'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    {isFR
                      ? 'Société à Responsabilité Limitée (SARL)'
                      : 'Limited Liability Company under Moroccan Law (SARL)'}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Capital social' : 'Share Capital'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">500 000,00 MAD (entièrement libéré)</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Fondatrice & Direction Générale' : 'Founder & Managing Director'}
                  </p>
                  <p className="font-semibold text-[#A37409] mt-0.5">Ahlam HAMZAOUI</p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Siège social (Marrakech)' : 'Registered Head Office (Marrakech)'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    Angle Avenue Mohammed VI et Rue du Temple, Résidence Les Jardins de Guéliz, 40000 Marrakech, Royaume du Maroc
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Bureaux de représentation' : 'Representative Branches'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    Casablanca (Boulevard d’Anfa) &middot; Rabat (Souissi)
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Registre du Commerce (RC)' : 'Commercial Registry (RC)'}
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
                    {isFR ? 'Identifiant Fiscal (IF) & Taxe Professionnelle (TP)' : 'Tax ID & Business Tax'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    IF : 52894120 &middot; TP : 45210985
                  </p>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-muted)] font-semibold">
                    {isFR ? 'Contacts Directs' : 'Direct Contact'}
                  </p>
                  <p className="text-[var(--color-text)] mt-0.5">
                    +33 7 45 03 12 94 &middot; contact@calisignature.com
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Activité Professionnelle & Cadre Juridique */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '2. Activité Professionnelle & Réglementation Marocaine' : '2. Professional Scope & Moroccan Legal Framework'}
                </span>
              </h2>
              <div className="space-y-2 text-[var(--color-text)]">
                <p>
                  <strong>{isFR ? 'Objet social :' : 'Corporate Purpose:'}</strong>{' '}
                  {isFR
                    ? 'Conseil et intermédiation en transactions immobilières et commerciales, négociation, mise en relation, évaluation de domaines et demeures de prestige, mandats de vente et de recherche confidentiels Off-Market, ingénierie patrimoniale au Royaume du Maroc.'
                    : 'Advisory and intermediation in luxury residential and commercial property transactions, asset valuation, confidential Off-Market mandates, and high-net-worth real estate wealth advisory across the Kingdom of Morocco.'}
                </p>
                <p>
                  <strong>{isFR ? 'Cadre légal :' : 'Statutory Framework:'}</strong>{' '}
                  {isFR
                    ? 'Activité exercée conformément au Dahir du 9 Ramadan 1331 (12 août 1913) formant Code des Obligations et des Contrats (DOC), à la Loi n° 31-08 édictant des mesures de protection du consommateur et aux textes régissant la profession d’intermédiaire immobilier au Maroc.'
                    : 'Activity conducted pursuant to the Moroccan Dahir of Obligations and Contracts (DOC), Consumer Protection Law No. 31-08, and regulations governing property agency practice in Morocco.'}
                </p>
                <p>
                  <strong>{isFR ? 'Authentification Notariée :' : 'Notarial Authentication:'}</strong>{' '}
                  {isFR
                    ? 'Toutes les conventions de vente immobilière font l’objet d’un acte authentique rédigé par un Notaire assermenté au Maroc (Loi n° 32-09 relative à la profession de notaire) garantissant la publication foncière auprès de l’Agence Nationale de la Conservation Foncière, du Cadastre et de la Cartographie (ANCFCC - Loi n° 14-07).'
                    : 'All sale deeds are executed exclusively in authentic form before a Moroccan Notary (Law 32-09), ensuring immediate title registration with the National Land Registry Agency (ANCFCC - Law 14-07).'}
                </p>
                <p>
                  <strong>{isFR ? 'Assurance Responsabilité Civile Professionnelle :' : 'Professional Indemnity Insurance:'}</strong>{' '}
                  {isFR
                    ? 'Police n° RCP-MA-45892019 souscrite auprès de Wafa Assurance Maroc, garantissant la couverture des activités d’intermédiation immobilière.'
                    : 'Policy No. RCP-MA-45892019 underwritten by Wafa Assurance Morocco, guaranteeing professional indemnity coverage for all brokerage activities.'}
                </p>
              </div>
            </div>

            {/* 3. Protection des Données Personnelles (CNDP / Loi 09-08) */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '3. Protection des Données Personnelles (Loi n° 09-08 & CNDP)' : '3. Personal Data Protection (Law No. 09-08 & CNDP)'}
                </span>
              </h2>
              <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs space-y-2 text-xs">
                <p>
                  {isFR
                    ? 'Les informations recueillies sur le site calisignature.com font l’objet d’un traitement informatique destiné à la gestion des demandes de contact, aux propositions de biens confidentiels Off-Market et à l’envoi de dossiers de présentation.'
                    : 'Information gathered on calisignature.com is processed electronically for inquiry management, confidential Off-Market introductions, and sending architectural dossiers.'}
                </p>
                <p>
                  {isFR
                    ? 'Conformément à la Loi marocaine n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel, ce traitement a fait l’objet d’une déclaration auprès de la Commission Nationale de contrôle de la protection des Données à caractère Personnel (CNDP) sous le n° D-W-847/2026.'
                    : 'In compliance with Moroccan Law No. 09-08 on the protection of individuals regarding the processing of personal data, this processing is formally notified to the National Commission for Data Protection (CNDP) under notification No. D-W-847/2026.'}
                </p>
                <p>
                  {isFR
                    ? 'Vous bénéficiez d’un droit d’accès, de rectification et d’opposition aux données qui vous concernent, que vous pouvez exercer en adressant un email à dpo@calisignature.com ou par courrier à l’adresse du siège social.'
                    : 'You hold a statutory right to access, rectify, and object to personal data concerning you, exercisable by emailing dpo@calisignature.com or by post to our Marrakech registered office.'}
                </p>
              </div>
            </div>

            {/* 4. Propriété Intellectuelle (OMPIC & Loi n° 2-00) */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '4. Propriété Intellectuelle (OMPIC & Loi n° 2-00)' : '4. Intellectual Property (OMPIC & Moroccan Copyright Law)'}
                </span>
              </h2>
              <p>
                {isFR
                  ? 'La marque "Cali Signature Real Estate", les logos associés, les photographies d’architecture, prises de vues par drone, créations vidéo, textes descriptifs et éléments graphiques sont la propriété exclusive de CALI SIGNATURE REAL ESTATE SARL, protégés au titre des dépôts auprès de l’Office Marocain de la Propriété Industrielle et Commerciale (OMPIC) et par la Loi n° 2-00 relative aux droits d’auteur et droits voisins au Maroc.'
                  : 'The brand "Cali Signature Real Estate", associated marks, architectural imagery, aerial cinematography, descriptive copy and digital designs are the exclusive property of CALI SIGNATURE REAL ESTATE SARL, registered with the Moroccan Office of Industrial and Commercial Property (OMPIC) and protected under Moroccan Law No. 2-00 on copyright.'}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {isFR
                  ? 'Toute reproduction intégrale ou partielle, diffusion, altération ou exploitation à des fins commerciales sans accord écrit préalable de la gérance est constitutive de contrefaçon passible de poursuites judiciaires.'
                  : 'Any unauthorized reproduction, modification, broadcast or commercial use without prior written consent constitutes trademark and copyright infringement subject to legal action.'}
              </p>
            </div>

            {/* 5. Hébergement & Réalisation Technique */}
            <div className="space-y-3">
              <h2 className="font-caudex text-lg sm:text-xl font-normal text-[var(--color-heading)] uppercase tracking-wider flex items-center gap-2">
                <span className="w-5 h-[1.5px] bg-[#A37409]" />
                <span>
                  {isFR ? '5. Hébergement du Site Web' : '5. Web Hosting Infrastructure'}
                </span>
              </h2>
              <div className="p-4 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xs text-xs space-y-1">
                <p>
                  <strong>{isFR ? 'Prestataire d’hébergement :' : 'Cloud Host:'}</strong> Vercel Inc. &middot; 340 S Lemon Ave #4133 Walnut, CA 91789, USA
                </p>
                <p>
                  <strong>{isFR ? 'Sécurité des protocoles :' : 'Security Protocol:'}</strong> Chiffrement TLS 1.3 avec certificat SSL certifié &middot; Surveillance continue 24/7
                </p>
              </div>
            </div>

            {/* Sign-off */}
            <div className="pt-4 border-t border-[var(--color-border)] text-[var(--color-text-muted)] text-[11px] flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>
                {isFR
                  ? 'Cali Signature Real Estate SARL &middot; Registre du Commerce de Marrakech n° 112 458'
                  : 'Cali Signature Real Estate SARL &middot; Marrakech Commercial Register No. 112 458'}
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
