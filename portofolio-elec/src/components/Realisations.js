import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';

const works = [
  { id: 'work1', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', grad: 'from-volt/20' },
  { id: 'work2', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', grad: 'from-spark/20' },
  { id: 'work3', icon: 'M13 10V3L4 14h7v7l9-11h-7z', grad: 'from-current/20' },
];

export default function Realisations() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <section id="realisations" className="relative py-24 bg-wire/30 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-volt text-sm tracking-widest">{t['works-sub']}</span>
          <h2 className="font-display text-5xl md:text-6xl text-white mt-2 mb-4">{t['works-title']}</h2>
          <div className="circuit-line w-32 mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((w) => (
            <div key={w.id} className="rounded-xl overflow-hidden border border-volt/20 electric-glow-hover">
              <div className={`h-48 bg-gradient-to-br ${w.grad} to-dark-circuit flex items-center justify-center`}>
                <svg className="w-20 h-20 text-volt/70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={w.icon}/></svg>
              </div>
              <div className="p-6 bg-wire/50">
                <h3 className="text-volt font-semibold mb-2">{t[`${w.id}-title`]}</h3>
                <p className="text-gray-400 text-sm">{t[`${w.id}-desc`]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
