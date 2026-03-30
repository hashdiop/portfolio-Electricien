import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { devisTranslations } from '../data/devisTranslations';
import { formatDevisForWhatsApp, WHATSAPP_PHONE } from '../utils/formatDevisWhatsApp';

const STEPS = 8;

export default function DevisForm() {
  const { lang } = useApp();
  const t = devisTranslations[lang] || devisTranslations.fr;
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: '', address: '', buildingType: '', surface: '', floors: '',
    intervention: '', currentState: '',
    panelType: '', panelLocation: '',
    plugs: '', lights: '',
    climatisation: false, climatisationUnits: '', chauffeEau: false, four: false,
    domotique: false, securite: false, reseau: false, exterieur: false,
    normes: '', finition: '', delais: '',
    planArchitectural: false, croquisAnnotes: false, photosExistant: false, listeEquipements: false,
  });

  const update = (field, value) => setData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = formatDevisForWhatsApp(data, lang);
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div id="devis-form" className="bg-wire/50 border border-volt/20 rounded-2xl p-6 md:p-8 electric-glow-hover max-w-2xl mx-auto scroll-mt-24">
      <h3 className="text-2xl font-display text-volt mb-2">{t.title}</h3>
      <p className="text-gray-400 text-sm mb-6">{t.subtitle}</p>

      <div className="flex gap-1 mb-6">
        {[...Array(STEPS)].map((_, i) => (
          <div key={i} className={`h-1 flex-1 rounded ${i < step ? 'bg-volt' : 'bg-volt/20'}`} />
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step1}</h4>
            <div>
              <label className="block text-volt text-sm mb-1">{t.name}</label>
              <input type="text" value={data.name} onChange={e => update('name', e.target.value)} required
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" />
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.address}</label>
              <input type="text" value={data.address} onChange={e => update('address', e.target.value)} required
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" />
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.buildingType}</label>
              <select value={data.buildingType} onChange={e => update('buildingType', e.target.value)} required
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100">
                <option value="">--</option>
                {Object.entries(t.buildingTypes).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-volt text-sm mb-1">{t.surface}</label>
                <input type="number" value={data.surface} onChange={e => update('surface', e.target.value)}
                  className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" />
              </div>
              <div>
                <label className="block text-volt text-sm mb-1">{t.floors}</label>
                <input type="number" value={data.floors} onChange={e => update('floors', e.target.value)}
                  className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step2}</h4>
            <div>
              <label className="block text-volt text-sm mb-2">{t.intervention}</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="intervention" value="complete" checked={data.intervention === 'complete'} onChange={e => update('intervention', e.target.value)} />
                  {t.fullInstall}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="intervention" value="partial" checked={data.intervention === 'partial'} onChange={e => update('intervention', e.target.value)} />
                  {t.partialInstall}
                </label>
              </div>
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.currentState}</label>
              <select value={data.currentState} onChange={e => update('currentState', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100">
                <option value="">--</option>
                {Object.entries(t.states).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step3}</h4>
            <div>
              <label className="block text-volt text-sm mb-2">{t.panelType}</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="panel" value="monophase" checked={data.panelType === 'monophase'} onChange={e => update('panelType', e.target.value)} />
                  {t.monophase}
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="panel" value="triphase" checked={data.panelType === 'triphase'} onChange={e => update('panelType', e.target.value)} />
                  {t.triphase}
                </label>
              </div>
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.panelLocation}</label>
              <input type="text" value={data.panelLocation} onChange={e => update('panelLocation', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step4}</h4>
            <div>
              <label className="block text-volt text-sm mb-1">{t.plugs}</label>
              <textarea rows="2" value={data.plugs} onChange={e => update('plugs', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100 resize-none" placeholder="Salon: 6, Cuisine: 8..." />
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.lights}</label>
              <textarea rows="2" value={data.lights} onChange={e => update('lights', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100 resize-none" />
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step5}</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={data.climatisation} onChange={e => update('climatisation', e.target.checked)} />
                {t.climatisation}
                {data.climatisation && (
                  <input type="number" value={data.climatisationUnits} onChange={e => update('climatisationUnits', e.target.value)} placeholder="Nb" className="w-16 bg-dark-circuit border border-volt/30 rounded px-2 py-1 text-sm" />
                )}
              </label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.chauffeEau} onChange={e => update('chauffeEau', e.target.checked)} /> {t.chauffeEau}</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.four} onChange={e => update('four', e.target.checked)} /> {t.four}</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.domotique} onChange={e => update('domotique', e.target.checked)} /> {t.domotique}</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.securite} onChange={e => update('securite', e.target.checked)} /> {t.securite}</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.reseau} onChange={e => update('reseau', e.target.checked)} /> {t.reseau}</label>
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={data.exterieur} onChange={e => update('exterieur', e.target.checked)} /> {t.exterieur}</label>
            </div>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step6}</h4>
            <p className="text-gray-400 text-sm">Conditionne le choix des matériaux et le planning</p>
            <div>
              <label className="block text-volt text-sm mb-1">{t.normes}</label>
              <input type="text" value={data.normes} onChange={e => update('normes', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" placeholder="NF C 15-100, etc." />
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.finition}</label>
              <select value={data.finition} onChange={e => update('finition', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100">
                <option value="">--</option>
                {Object.entries(t.finitions).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-volt text-sm mb-1">{t.delais}</label>
              <input type="text" value={data.delais} onChange={e => update('delais', e.target.value)}
                className="w-full bg-dark-circuit border border-volt/30 rounded-lg px-4 py-3 focus:border-volt focus:outline-none text-gray-100" placeholder="Ex: 2 mois" />
            </div>
          </div>
        )}

        {step === 7 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step7}</h4>
            <p className="text-gray-400 text-sm">Permet la validation technique et l&apos;ajustement du devis</p>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={data.planArchitectural} onChange={e => update('planArchitectural', e.target.checked)} />
                {t.planArchitectural}
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={data.croquisAnnotes} onChange={e => update('croquisAnnotes', e.target.checked)} />
                {t.croquisAnnotes}
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={data.photosExistant} onChange={e => update('photosExistant', e.target.checked)} />
                {t.photosExistant}
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={data.listeEquipements} onChange={e => update('listeEquipements', e.target.checked)} />
                {t.listeEquipements}
              </label>
            </div>
          </div>
        )}

        {step === 8 && (
          <div className="space-y-4">
            <h4 className="text-volt font-semibold">{t.step8}</h4>
            <div className="bg-dark-circuit rounded-lg p-4 text-sm text-gray-300 space-y-1 max-h-64 overflow-y-auto">
              <p><strong>{t.name}:</strong> {data.name}</p>
              <p><strong>{t.address}:</strong> {data.address}</p>
              <p><strong>{t.buildingType}:</strong> {data.buildingType}</p>
              <p><strong>{t.intervention}:</strong> {data.intervention}</p>
              <p><strong>{t.panel}:</strong> {data.panelType}</p>
              <p><strong>{t.plugs}:</strong> {data.plugs || '-'}</p>
              <p><strong>{t.lights}:</strong> {data.lights || '-'}</p>
              <p><strong>Pièces jointes:</strong> {[data.planArchitectural && 'Plan', data.croquisAnnotes && 'Croquis', data.photosExistant && 'Photos', data.listeEquipements && 'Liste équipements'].filter(Boolean).join(', ') || 'Aucune'}</p>
              <p className="text-volt mt-2">→ Un lien WhatsApp s&apos;ouvrira avec toutes ces informations pré-remplies.</p>
            </div>
          </div>
        )}

        <div className="flex gap-4 mt-6">
          {step > 1 && (
            <button type="button" onClick={() => setStep(s => s - 1)} className="px-6 py-3 border border-volt text-volt rounded-lg hover:bg-volt/10 transition-all">
              {t.back}
            </button>
          )}
          <div className="flex-1" />
          {step < STEPS ? (
            <button type="button" onClick={() => setStep(s => s + 1)} className="px-6 py-3 bg-volt text-dark-circuit font-semibold rounded-lg hover:bg-spark transition-all">
              {t.next}
            </button>
          ) : (
            <button type="submit" className="px-6 py-3 bg-volt text-dark-circuit font-semibold rounded-lg hover:bg-spark transition-all electric-glow-hover flex items-center gap-2">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              {t.sendWhatsApp}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
