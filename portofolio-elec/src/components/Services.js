import React from 'react';
import { translations } from '../data/translations';
import { useApp } from '../context/AppContext';

const services = [
  { id: 'svc1', icon: 'M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v2a1 1 0 01-1 1h-1v2a2 2 0 01-2 2h-1v2a2 2 0 01-2-2v-1H7a2 2 0 01-2-2v-2a2 2 0 01-2-2V9a2 2 0 012-2h1V5a1 1 0 011-1h3a1 1 0 001-1V4z' },
  { id: 'svc2', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
  { id: 'svc3', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 'svc4', icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z' },
  { id: 'svc5', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
  { id: 'svc6', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' },
];

export default function Services() {
  const { lang } = useApp();
  const t = translations[lang] || translations.fr;

  return (
    <section id="services" className="relative py-24 z-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-volt text-sm tracking-widest">{t['services-sub']}</span>
          <h2 className="font-display text-5xl md:text-6xl text-white mt-2 mb-4">{t['services-title']}</h2>
          <div className="circuit-line w-32 mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-3d">
          {services.map((s, i) => (
            <div key={s.id} className="card-3d bg-wire/50 border border-volt/20 rounded-xl p-8 hover:border-volt/50 electric-glow-hover group">
              <div className="w-12 h-12 mb-4 text-volt">
                <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon}/></svg>
              </div>
              <h3 className="text-xl font-semibold text-volt mb-3">{t[`${s.id}-title`]}</h3>
              <p className="text-gray-400">{t[`${s.id}-desc`]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
