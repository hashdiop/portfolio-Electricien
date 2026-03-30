import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../data/translations';
import DevisForm from './DevisForm';

export default function DevisSection() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <section id="devis" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-volt text-sm tracking-widest">{t['devis-sub']}</span>
          <h2 className="font-display text-5xl md:text-6xl text-white mt-2 mb-4">{t['devis-title']}</h2>
          <div className="circuit-line w-32 mx-auto mb-6" />
          <p className="text-gray-400">{t['devis-desc']}</p>
        </div>
        <DevisForm />
      </div>
    </section>
  );
}
