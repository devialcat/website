'use client';

import Link from 'next/link';
import { useLanguage } from './language-provider';
import { Locale } from '@/lib/types';

export function Navbar() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:px-8">
        <div>
          <p className="text-lg font-bold text-sky-700">Quốc Sách Driver</p>
          <p className="text-xs text-slate-500">{t.brandTagline}</p>
        </div>
        <nav className="hidden gap-5 text-sm font-medium md:flex">
          <a href="#home">{t.nav.home}</a>
          <a href="#destinations">{t.nav.destinations}</a>
          <a href="#itinerary">{t.nav.itinerary}</a>
          <a href="#contact">{t.nav.contact}</a>
          <Link href="/admin">{t.nav.admin}</Link>
        </nav>
        <select
          value={locale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-sm"
        >
          <option value="en">English</option>
          <option value="vi">Tiếng Việt</option>
          <option value="ko">한국어</option>
        </select>
      </div>
    </header>
  );
}
