// =============================================================
//  bnelektra — centrale bedrijfsgegevens
//  Pas hieronder alles aan; de hele site gebruikt deze waarden.
// =============================================================

export const CONFIG = {
  bedrijf: 'bnelektra',
  eigenaar: 'Bruno',                    // TODO: volledige naam invullen

  // WhatsApp: internationaal formaat, ZONDER + of spaties
  whatsapp: '31642473022',
  telefoonWeergave: '+31 6 42473022',

  email: 'info@bnelektra.nl',           // TODO: echte e-mail invullen
  instagram: 'bnelektra',               // handle (zonder @)

  // Instagram-profiel voor de telefoon-mockup (momentopname; pas gerust aan).
  // Zodra een live feed (behold.so) is gekoppeld, worden de tellers automatisch bijgewerkt.
  instagramProfiel: {
    naam: 'BN ELEKTRA',
    berichten: 7,
    volgers: 56,
    volgend: 11,
    bio: [
      '⚡ Duurzame Energie & Elektrische Oplossingen',
      '☀️ Zonnepanelen',
      '🔋 Thuisbatterijen',
      '💡 Laadpalen',
    ],
    highlights: [
      { emoji: '🔋', label: 'Thuisbatterij' },
      { emoji: '⚡', label: 'Meterkast' },
      { emoji: '☀️', label: 'Zonnepanelen' },
    ],
  },

  // Locatie / SEO — BELANGRIJK voor lokale vindbaarheid in Google.
  plaats: 'Alkmaar',
  regio: 'Alkmaar & Heerhugowaard e.o.',
  domein: 'https://www.bnelektra.nl',   // TODO: definitieve domeinnaam (voor SEO/links)

  // Werkgebied-tekst (footer + sectie)
  werkgebied:
    'Actief in Alkmaar, Heerhugowaard en de hele omgeving in Noord-Holland. Twijfel je of jouw adres binnen het werkgebied valt? Stuur even een appje — dat regelen we zo.',

  // Plaatsen in het werkgebied (tonen als "chips" + goed voor lokale SEO)
  plaatsen: [
    'Alkmaar', 'Heerhugowaard', 'Langedijk', 'Broek op Langedijk', 'Sint Pancras',
    'Heiloo', 'Bergen', 'Egmond', 'Castricum', 'Uitgeest', 'Akersloot',
    'Schagen', 'Warmenhuizen', 'Obdam', 'Hoorn',
  ],

  kvk: '',                              // TODO: KvK-nummer (leeg = niet tonen)

  // Instagram-feed automatisch op de site.
  // Plak hier de JSON-feed-URL van behold.so (gratis; zie README).
  // Leeg = de site toont een nette "Volg ons"-knop i.p.v. een live feed.
  instagramFeedUrl: '',                 // bv. 'https://feeds.behold.so/XXXXXXXXXXXX'
}

// ---- Afgeleide links (niet aanpassen) ----------------------

export const instagramUrl = `https://instagram.com/${CONFIG.instagram}`

export const whatsappUrl = (text = '') =>
  `https://wa.me/${CONFIG.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailtoUrl = (subject = '', body = '') =>
  `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
