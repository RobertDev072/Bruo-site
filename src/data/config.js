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
  instagram: 'bnelektra',               // TODO: echte handle (zonder @)

  // Locatie / SEO — BELANGRIJK voor lokale vindbaarheid in Google.
  // Vul de plaats/regio in waar Bruno werkt (bv. 'Apeldoorn').
  plaats: '',                           // TODO: standplaats, bv. 'Apeldoorn'
  regio: 'Nederland',                   // TODO: werkregio, bv. 'Gelderland' of 'de Veluwe'
  domein: 'https://www.bnelektra.nl',   // TODO: definitieve domeinnaam (voor SEO/links)

  // Werkgebied-tekst (footer + sectie)
  werkgebied:
    'Actief in de regio. Twijfel je of jouw adres binnen het werkgebied valt? Stuur even een appje — dat regelen we zo.',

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
