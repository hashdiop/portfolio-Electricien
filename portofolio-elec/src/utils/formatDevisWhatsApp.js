/**
 * Formate les données du devis en message WhatsApp
 * Basé sur le processus devis process.md
 */
export function formatDevisForWhatsApp(data, lang = 'fr') {
  const labels = {
    fr: {
      title: '📋 DEMANDE DE DEVIS - Installation Électrique',
      section1: '1️⃣ INFORMATIONS GÉNÉRALES',
      section2: '2️⃣ NATURE DE L\'INTERVENTION',
      section3: '3️⃣ TABLEAU ÉLECTRIQUE',
      section4: '4️⃣ POINTS ÉLECTRIQUES',
      section5: '5️⃣ USAGES PARTICULIERS',
      section6: '6️⃣ CONTRAINTES ET ATTENTES',
      section7: '7️⃣ PIÈCES JOINTES',
      name: 'Nom', address: 'Adresse', building: 'Type bâtiment', surface: 'Surface (m²)', floors: 'Étages',
      type: 'Type', state: 'État actuel', panel: 'Tableau', location: 'Emplacement',
      plugs: 'Prises', lights: 'Points lumineux',
      clim: 'Climatisation', chauffe: 'Chauffe-eau', four: 'Four/électroménager', domo: 'Domotique',
      secu: 'Sécurité', reseau: 'Réseau', ext: 'Extérieur',
      normes: 'Normes', finition: 'Finition', delais: 'Délais', pj: 'Pièces jointes',
      finitions: { standard: 'Standard', hautGamme: 'Haut de gamme', encastre: 'Encastré', apparent: 'Apparent' },
    },
    en: {
      title: '📋 QUOTE REQUEST - Electrical Installation',
      section1: '1️⃣ GENERAL INFORMATION',
      section2: '2️⃣ TYPE OF WORK',
      section3: '3️⃣ ELECTRICAL PANEL',
      section4: '4️⃣ ELECTRICAL POINTS',
      section5: '5️⃣ SPECIFIC USES',
      section6: '6️⃣ CONSTRAINTS',
      section7: '7️⃣ ATTACHMENTS',
      name: 'Name', address: 'Address', building: 'Building type', surface: 'Surface (m²)', floors: 'Floors',
      type: 'Type', state: 'Current state', panel: 'Panel', location: 'Location',
      plugs: 'Outlets', lights: 'Light points',
      clim: 'AC', chauffe: 'Water heater', four: 'Oven/appliances', domo: 'Home automation',
      secu: 'Security', reseau: 'Network', ext: 'Outdoor',
      normes: 'Standards', finition: 'Finish', delais: 'Timeline', pj: 'Attachments',
      finitions: { standard: 'Standard', hautGamme: 'High-end', encastre: 'Recessed', apparent: 'Surface-mounted' },
    },
  };
  const L = labels[lang] || labels.fr;

  const interventionLabel = data.intervention === 'complete' ? (lang === 'fr' ? 'Installation complète' : 'Full installation') : (data.intervention === 'partial' ? (lang === 'fr' ? 'Rénovation partielle' : 'Partial renovation') : '-');
  const panelLabel = data.panelType === 'monophase' ? (lang === 'fr' ? 'Monophasé' : 'Single-phase') : (data.panelType === 'triphase' ? (lang === 'fr' ? 'Triphasé' : 'Three-phase') : '-');

  const lines = [
    L.title,
    '',
    L.section1,
    `${L.name}: ${data.name || '-'}`,
    `${L.address}: ${data.address || '-'}`,
    `${L.building}: ${data.buildingType || '-'}`,
    `${L.surface}: ${data.surface || '-'}`,
    `${L.floors}: ${data.floors || '-'}`,
    '',
    L.section2,
    `${L.type}: ${interventionLabel}`,
    `${L.state}: ${data.currentState || '-'}`,
    '',
    L.section3,
    `${L.panel}: ${panelLabel}`,
    `${L.location}: ${data.panelLocation || '-'}`,
    '',
    L.section4,
    `${L.plugs}: ${data.plugs || '-'}`,
    `${L.lights}: ${data.lights || '-'}`,
    '',
    L.section5,
    `• ${L.clim}: ${data.climatisation ? (data.climatisationUnits ? `${data.climatisationUnits} unités` : 'Oui') : 'Non'}`,
    `• ${L.chauffe}: ${data.chauffeEau ? 'Oui' : 'Non'}`,
    `• ${L.four}: ${data.four ? 'Oui' : 'Non'}`,
    `• ${L.domo}: ${data.domotique ? 'Oui' : 'Non'}`,
    `• ${L.secu}: ${data.securite ? 'Oui' : 'Non'}`,
    `• ${L.reseau}: ${data.reseau ? 'Oui' : 'Non'}`,
    `• ${L.ext}: ${data.exterieur ? 'Oui' : 'Non'}`,
    '',
    L.section6,
    `${L.normes}: ${data.normes || '-'}`,
    `${L.finition}: ${(L.finitions && L.finitions[data.finition]) || data.finition || '-'}`,
    `${L.delais}: ${data.delais || '-'}`,
    '',
    L.section7,
    ...(lang === 'fr'
      ? [
          `${data.planArchitectural ? '☑' : '☐'} Plan architectural`,
          `${data.croquisAnnotes ? '☑' : '☐'} Croquis annotés`,
          `${data.photosExistant ? '☑' : '☐'} Photos de l'existant`,
          `${data.listeEquipements ? '☑' : '☐'} Liste des équipements avec puissance`,
        ]
      : [
          `${data.planArchitectural ? '☑' : '☐'} Architectural plan`,
          `${data.croquisAnnotes ? '☑' : '☐'} Annotated sketches`,
          `${data.photosExistant ? '☑' : '☐'} Photos of existing`,
          `${data.listeEquipements ? '☑' : '☐'} Equipment list with power`,
        ]),
  ];

  return lines.join('\n');
}

export const WHATSAPP_PHONE = '33000000000'; // À remplacer par le vrai numéro
