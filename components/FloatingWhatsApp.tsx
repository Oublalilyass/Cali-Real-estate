'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { Language } from '@/lib/translations';

interface FloatingWhatsAppProps {
  language?: Language;
}

export default function FloatingWhatsApp({ language = 'FR' }: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false);

  const phoneNumber = '33745031294';
  const messageText =
    language === 'FR'
      ? 'Bonjour Ahlam, je souhaite échanger en toute discrétion concernant les opportunités d’exception Cali Signature.'
      : 'Hello Ahlam, I would like to discreetly inquire regarding Cali Signature luxury properties.';

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageText)}`;

  return (
    <aside
      aria-label="Contact WhatsApp direct"
      className="fixed bottom-6 right-6 z-50 flex items-center group font-montserrat select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Expanded Interactive Label / Tooltip */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: 12, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:flex items-center gap-2 mr-3 px-4 py-2.5 bg-[#141210]/95 backdrop-blur-md border border-[#c5a059]/30 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.35)] text-stone-200"
          >
            <div className="flex flex-col text-left leading-tight">
              <span className="text-[11px] font-medium tracking-wide text-white">
                {language === 'FR' ? 'Discuter avec Ahlam' : 'Chat with Ahlam'}
              </span>
              <span className="text-[9px] uppercase tracking-widest text-[#c5a059]">
                WhatsApp Privé &middot; +33 7 45 03 12 94
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button — Clean Icon without small circle overlay */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter Ahlam sur WhatsApp"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-[0_12px_28px_rgba(18,140,126,0.38)] hover:shadow-[0_16px_36px_rgba(37,211,102,0.48)] border-2 border-white/20 transition-shadow duration-300 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 focus:ring-offset-[#141210]"
      >
        <MessageCircle size={26} className="text-white fill-white/20 drop-shadow-sm" />
      </motion.a>
    </aside>
  );
}
