import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';

export default function Hero({ onDevisClick }) {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 border border-volt/50 rounded-full text-volt text-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          {t['hero-badge']}
        </div>
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-wider mb-4">{t['hero-title1']}</h1>
        <h2 className="font-display text-4xl md:text-6xl text-volt tracking-wider mb-6">{t['hero-title2']}</h2>
        <div className="circuit-line w-64 mx-auto my-8" />
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">{t['hero-desc']}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onDevisClick} className="px-8 py-4 bg-volt text-dark-circuit font-semibold rounded-lg hover:bg-spark transition-all electric-glow-hover hover:scale-105">
            {t['hero-cta1']}
          </button>
          <a href="#services" className="px-8 py-4 border border-volt text-volt rounded-lg hover:bg-volt/10 transition-all hover:scale-105 text-center">
            {t['hero-cta2']}
          </a>
        </div>
      </div>
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-16 h-16 text-volt opacity-50 animate-pulse">
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
      </div>
    </section>
  );
}
