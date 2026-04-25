import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/components/language-provider';

export const metadata: Metadata = {
  title: 'Quốc Sách Driver | Private Driver in Da Nang, Hue, Hoi An',
  description: 'Book a private driver with itinerary planning and transparent pricing for central Vietnam travel.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
