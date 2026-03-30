/**
 * Formate les données du formulaire de contact en message WhatsApp
 */
export function formatContactForWhatsApp(data, lang = 'fr') {
  const labels = lang === 'en'
    ? { title: '📩 CONTACT REQUEST', name: 'Name', email: 'Email', phone: 'Phone', message: 'Message' }
    : { title: '📩 DEMANDE DE CONTACT', name: 'Nom', email: 'Email', phone: 'Téléphone', message: 'Message' };

  const lines = [
    labels.title,
    '',
    `${labels.name}: ${data.name || '-'}`,
    `${labels.email}: ${data.email || '-'}`,
    `${labels.phone}: ${data.phone || '-'}`,
    '',
    labels.message + ':',
    data.message || '-',
  ];

  return lines.join('\n');
}

export { WHATSAPP_PHONE } from './formatDevisWhatsApp';
