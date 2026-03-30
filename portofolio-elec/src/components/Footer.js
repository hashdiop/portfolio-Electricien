import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <footer className="relative py-12 border-t border-volt/20 z-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-display text-xl text-volt">{t['footer-logo']}<span className="text-white">PRO</span></p>
        <p className="text-gray-500 text-sm">{t['footer-copy']}</p>
        <div className="flex gap-6">
          <a href="#devis" className="text-gray-500 hover:text-volt transition-colors">{t['nav-devis']}</a>
          <a href="#" className="text-gray-500 hover:text-volt transition-colors">{t['footer-legal']}</a>
        </div>
      </div>
    </footer>
  );
}
