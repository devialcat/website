'use client';

import { motion } from 'framer-motion';
import { useLanguage } from './language-provider';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="section-container pt-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass grid gap-8 overflow-hidden p-8 md:grid-cols-2"
      >
        <div className="space-y-4">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">Private Driver Service</span>
          <h1 className="text-3xl font-bold leading-tight text-slate-900 md:text-5xl">{t.hero.title}</h1>
          <p className="text-slate-600">{t.hero.subtitle}</p>
          <a href="#booking" className="inline-flex rounded-xl bg-sky-600 px-5 py-3 text-white transition hover:bg-sky-700">
            {t.hero.cta}
          </a>
        </div>
        <div className="min-h-72 rounded-2xl bg-[url('https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1400&q=80')] bg-cover bg-center" />
      </motion.div>
    </section>
  );
}
