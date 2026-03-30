import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';
import ContactForm from './ContactForm';

export default function Contact() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  const scrollToDevis = () => document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="contact" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-volt text-sm tracking-widest">{t['contact-sub']}</span>
          <h2 className="font-display text-5xl md:text-6xl text-white mt-2 mb-4">{t['contact-title']}</h2>
          <div className="circuit-line w-32 mx-auto mb-6" />
          <p className="text-gray-400">{t['contact-desc']}</p>
        </div>

        <div className="bg-wire/50 border border-volt/20 rounded-2xl p-6 md:p-8 electric-glow-hover max-w-2xl mx-auto">
          <h3 className="text-xl font-display text-volt mb-4">{t['contact-form-title']}</h3>
          <ContactForm />
        </div>

        <p className="text-center text-gray-400 mt-6">
          {lang === 'en' ? 'Need a detailed quote? ' : 'Besoin d\'un devis détaillé ? '}
          <button type="button" onClick={scrollToDevis} className="text-volt hover:underline font-medium">
            {lang === 'en' ? 'Request quote' : 'Demander un devis détaillé'}
          </button>
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center text-gray-400">
          <a href="tel:+33000000000" className="flex items-center gap-2 hover:text-volt transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            06 00 00 00 00
          </a>
          <a href="mailto:contact@electriquepro.fr" className="flex items-center gap-2 hover:text-volt transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            contact@electriquepro.fr
          </a>
        </div>
      </div>
    </section>
  );
}
