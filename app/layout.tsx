import type { Metadata } from 'next';
import { Caudex, Montserrat } from 'next/font/google';
import './globals.css';

const caudex = Caudex({
  subsets: ['latin'],
  variable: '--font-caudex',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cali Signature Real Estate | Immobilier de Prestige & Art de Vivre',
  description:
    'L’art de vivre et l’immobilier d’exception au Maroc. Une collection privée de propriétés d’exception à Marrakech, Casablanca, Rabat et trésors confidentiels Off-Market.',
  openGraph: {
    title: 'Cali Signature Real Estate | Immobilier de Prestige & Art de Vivre',
    description:
      'L’art de vivre et l’immobilier d’exception au Maroc. Une collection privée de propriétés d’exception à Marrakech, Casablanca, Rabat et trésors confidentiels Off-Market.',
    type: 'website',
    locale: 'fr_FR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cali Signature Real Estate | Immobilier de Prestige & Art de Vivre',
    description:
      'L’art de vivre et l’immobilier d’exception au Maroc. Une collection privée de propriétés d’exception à Marrakech, Casablanca, Rabat et trésors confidentiels Off-Market.',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${caudex.variable} ${montserrat.variable}`}>
      <body
        className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)] font-montserrat selection:bg-[var(--color-primary)] selection:text-white"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
