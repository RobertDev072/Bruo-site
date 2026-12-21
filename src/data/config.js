// =============================================================
//  bnelektra — centrale bedrijfsgegevens
//  Pas hieronder alles aan; de hele site gebruikt deze waarden.
// =============================================================

export const CONFIG = {
  bedrijf: 'BN Elektra',
  eigenaar: 'Bruno',                    // TODO: volledige naam invullen

  // WhatsApp: internationaal formaat, ZONDER + of spaties
  whatsapp: '31642473022',
  telefoonWeergave: '+31 6 42473022',

  email: 'info@bnelektra.nl',           // TODO: echte e-mail invullen
  instagram: 'bnelektra',               // handle (zonder @)

  plaats: 'Alkmaar',
  regio: 'Alkmaar & Heerhugowaard e.o.',
  domein: 'https://www.bnelektra.nl',

  plaatsen: [
    'Alkmaar', 'Heerhugowaard', 'Langedijk', 'Broek op Langedijk', 'Sint Pancras',
    'Heiloo', 'Bergen', 'Egmond', 'Castricum', 'Uitgeest', 'Akersloot',
    'Schagen', 'Warmenhuizen', 'Obdam', 'Hoorn',
  ],

  kvk: '',                              // TODO: KvK-nummer (leeg = niet tonen)

}

// ---- Afgeleide links (niet aanpassen) ----------------------

export const instagramUrl = `https://www.instagram.com/${CONFIG.instagram}/`

export const whatsappUrl = (text = '') =>
  `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailtoUrl = (subject = '', body = '') =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
