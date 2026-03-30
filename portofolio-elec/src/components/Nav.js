import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';

export default function Nav({ onDevisClick }) {
  const { theme, toggleTheme, lang, setLang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-circuit/90 backdrop-blur-md border-b border-volt/20 nav-light">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#accueil" className="font-display text-2xl text-volt tracking-wider">
          {t['nav-logo']}<span className="text-white">PRO</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#accueil" className="text-gray-300 hover:text-volt transition-colors">{t['nav-home']}</a>
          <a href="#services" className="text-gray-300 hover:text-volt transition-colors">{t['nav-services']}</a>
          <a href="#realisations" className="text-gray-300 hover:text-volt transition-colors">{t['nav-works']}</a>
          <button type="button" onClick={onDevisClick} className="text-gray-300 hover:text-volt transition-colors">{t['nav-devis']}</button>
          <a href="#contact" className="text-gray-300 hover:text-volt transition-colors">{t['nav-contact']}</a>
          <button onClick={onDevisClick} className="px-4 py-2 bg-volt text-dark-circuit font-semibold rounded-lg hover:bg-spark transition-all">
            {t['hero-cta1']}
          </button>
          <div className="flex items-center gap-1 border-l border-volt/30 pl-6">
            <button onClick={() => setLang('fr')} className={`px-2 py-1 rounded text-sm font-medium ${lang === 'fr' ? 'text-volt' : 'opacity-60'}`}>FR</button>
            <span className="text-gray-500">/</span>
            <button onClick={() => setLang('en')} className={`px-2 py-1 rounded text-sm font-medium ${lang === 'en' ? 'text-volt' : 'opacity-60'}`}>EN</button>
          </div>
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-volt/10 transition-colors" aria-label="Theme">
            {theme === 'dark' ? (
              <svg className="w-5 h-5 text-volt" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
            ) : (
              <svg className="w-5 h-5 text-volt" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
