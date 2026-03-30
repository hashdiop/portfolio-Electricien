import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';

const stats = [
  { value: '15+', key: 'stat1' },
  { value: '500+', key: 'stat2' },
  { value: '100%', key: 'stat3' },
  { value: '24h', key: 'stat4' },
];

export default function About() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-volt text-sm tracking-widest">{t['about-sub']}</span>
            <h2 className="font-display text-5xl text-white mt-2 mb-6">{t['about-title']}</h2>
            <div className="circuit-line w-24 mb-6" />
            <p className="text-gray-400 mb-4">{t['about-desc']}</p>
            <ul className="space-y-3 text-gray-300">
              {[1, 2, 3, 4].map(i => (
                <li key={i} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-volt shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                  {t[`about-li${i}`]}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.key} className="bg-wire/50 border border-volt/20 rounded-xl p-8 text-center electric-glow">
                <span className="font-display text-5xl text-volt block">{s.value}</span>
                <span className="text-gray-400">{t[s.key]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
