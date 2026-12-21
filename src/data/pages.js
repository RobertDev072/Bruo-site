export const photos = [
  ['panelen-dak', 'Zonnepanelen op een plat dak'],
  ['batterij-solax-zolder', 'SolaX thuisbatterij op zolder'],
  ['batterij-buiten-alpha', 'Alpha ESS batterijen in de tuin'],
  ['meterkast', 'Uitbreiding van de groepenkast'],
  ['batterij-solax-kamer', 'SolaX met omvormer aan de wand'],
  ['werk-collage-panelen', 'Van montagerails tot zonnepanelen'],
  ['batterij-solax-hal', 'Thuisbatterij in de hal'],
]

export const home = {
  slug: '',
  title: 'Elektricien in Alkmaar en Heerhugowaard | BN Elektra',
  description: 'Bruno van BN Elektra installeert zonnepanelen, thuisbatterijen, laadpalen en groepenkasten in Alkmaar en Heerhugowaard. Bel of vraag een gratis offerte aan.',
  photo: 0,
  questions: [
    ['Wat kost een installatie bij BN Elektra?', 'De prijs hangt onder meer af van het materiaal, de afstand tot de meterkast en de aanpassingen aan je groepenkast. Stuur Bruno je woonplaats, een korte omschrijving en eventueel een foto. Een offerte aanvragen is gratis en vrijblijvend.'],
    ['Kan ik een thuisbatterij combineren met mijn zonnepanelen?', 'Dat kan vaak. Het type omvormer, de beschikbare ruimte en je verbruik bepalen welke opstelling past. Geef het merk en model van je omvormer door voor gericht advies.'],
    ['Welke foto’s helpen bij een aanvraag?', 'Een overzicht van de groepenkast met de afdekplaten op hun plek en een foto van de gewenste installatieplek zijn een goed begin. Je kunt ze in WhatsApp toevoegen. Laat je adres en meternummer buiten beeld.'],
  ],
}

export const services = [
  {
    slug: 'zonnepanelen', name: 'Zonnepanelen', form: 'Zonnepanelen', photo: 0,
    title: 'Zonnepanelen laten plaatsen in Alkmaar | BN Elektra',
    description: 'BN Elektra plaatst zonnepanelen in Alkmaar, Heerhugowaard en omgeving. Bekijk een installatie op een plat dak en vraag Bruno om een offerte.',
    intro: 'Hoeveel panelen passen er op je dak en waar kan de kabel naar binnen? Bruno bekijkt met je hoe de panelen, omvormer en groepenkast op elkaar aansluiten.',
    heading: 'Van dakindeling tot meterkast',
    body: 'Op een plat dak nemen ook de afstand tussen de rijen, schaduw van een schoorsteen en ruimte langs de dakrand een deel van het oppervlak in. Voor het legplan telt dus meer dan het aantal vierkante meters. Bij het kiezen van de plek voor de omvormer spelen ventilatie en de route van de bekabeling mee.',
    questions: [
      ['Wat heb je nodig voor een eerste inschatting?', 'Stuur de geschatte dakmaten, het type dak en je jaarlijkse stroomverbruik. Een foto vanaf de grond kan helpen om obstakels en de kabelroute te bespreken.'],
      ['Kan ik later een thuisbatterij toevoegen?', 'Vaak wel. Vertel het alvast als je opslag overweegt. Dan kan Bruno bij de keuze van de omvormer rekening houden met de gewenste batterij.'],
    ],
  },
  {
    slug: 'thuisbatterij', name: 'Thuisbatterijen', form: 'Thuisbatterij', photo: 1,
    title: 'Thuisbatterij installeren in Alkmaar | BN Elektra',
    description: 'Bekijk installaties met SolaX en Alpha ESS. BN Elektra helpt bij de keuze en plaatsing van een thuisbatterij in Alkmaar en Heerhugowaard.',
    intro: 'Met een thuisbatterij kun je zonnestroom van overdag ook ’s avonds gebruiken. Bruno installeert onder meer systemen van SolaX Power en Alpha ESS.',
    heading: 'Hoeveel stroom gebruik je na zonsondergang?',
    body: 'Je jaarverbruik alleen zegt weinig over de opslag die je nodig hebt. Kijk in je energie-app hoeveel stroom je op een doorsneedag teruglevert en hoeveel je later op de dag afneemt. Dat verschil helpt bij het kiezen van de capaciteit. Ook het vermogen van de batterij is belangrijk als je meerdere apparaten tegelijk gebruikt.',
    questions: [
      ['Past een thuisaccu bij mijn bestaande omvormer?', 'Dat hangt af van merk, model en aansluitmogelijkheden. Stuur een foto van het typeplaatje zonder serienummer. Soms is een aparte batterijomvormer nodig.'],
      ['Kan een thuisbatterij buiten staan?', 'Alleen als het model en de instructies van de fabrikant dat toelaten. Bescherming tegen vocht, temperatuur, bereikbaarheid en de ondergrond spelen mee.'],
      ['Heb ik bij stroomuitval automatisch stroom?', 'Nee. Daarvoor moet het systeem een noodstroomfunctie hebben en moet de installatie daarvoor zijn ingericht. Bespreek vooraf welke apparaten je dan wilt gebruiken.'],
    ],
  },
  {
    slug: 'laadpaal', name: 'Laadpalen', form: 'Laadpaal', photo: 3,
    title: 'Laadpaal thuis installeren in Alkmaar | BN Elektra',
    description: 'Een laadpunt op je oprit in Alkmaar of Heerhugowaard? BN Elektra bekijkt het laadvermogen, de kabelroute en de aansluiting in de meterkast.',
    intro: 'Voor een laadpaal aan huis kijkt Bruno naar je auto, de parkeerplek en de ruimte in de meterkast. Zo weet je vooraf welke aanpassingen nodig zijn.',
    heading: 'Laden terwijl je kookt',
    body: 'Als de auto laadt terwijl de inductiekookplaat en warmtepomp aanstaan, kan de vraag naar stroom hoog oplopen. Met dynamische load balancing past een geschikt laadpunt het laadvermogen aan het overige verbruik in huis aan. Zodra er ruimte vrijkomt, kan de auto weer sneller laden.',
    questions: [
      ['Is een driefasenaansluiting nodig?', 'Niet altijd. Het gewenste laadvermogen, de boordlader van je auto en de huisaansluiting bepalen wat mogelijk is. Een krachtiger laadpunt maakt een auto met een beperkte boordlader niet sneller.'],
      ['Wat bepaalt de kosten van een laadpaal?', 'Naast het laadpunt wegen de kabellengte, eventueel graafwerk, de bevestiging aan een muur of op een paal en het werk aan de groepenkast mee. Geef bij je aanvraag de afstand tot de oprit door.'],
    ],
  },
  {
    slug: 'groepenkast', name: 'Groepenkasten', form: 'Meterkast / groepenkast', photo: 3,
    title: 'Groepenkast vervangen of uitbreiden in Alkmaar | BN Elektra',
    description: 'Extra groep nodig voor een laadpaal, keuken of zonnepanelen? BN Elektra breidt groepenkasten uit en vervangt ze in Alkmaar, Heerhugowaard en omgeving.',
    intro: 'Een nieuwe keuken of laadpaal vraagt soms meer van je groepenkast dan er nu mogelijk is. Bruno beoordeelt of uitbreiding volstaat of vervanging verstandiger is.',
    heading: 'Wat verandert er in huis?',
    body: 'Een vrije plek op de rail zegt nog niet of een extra apparaat kan worden aangesloten. De belasting per fase, de beveiliging van de groepen en de capaciteit van de hoofdaansluiting tellen ook mee. Geef daarom aan welke apparaten je nu gebruikt en wat er binnenkort bij komt.',
    questions: [
      ['Wat is het verschil tussen de meterkast en de groepenkast?', 'De meterkast is de ruimte met de aansluitingen en meters. De groepenkast verdeelt de elektriciteit over de verschillende groepen in huis en bevat de beveiligingen.'],
      ['Wie verzwaart de netaansluiting?', 'Een wijziging van de hoofdaansluiting vraag je aan bij de netbeheerder. Bruno kan beoordelen welke aanpassingen aan je eigen groepenkast daarvoor nodig zijn.'],
    ],
  },
  {
    slug: 'verlichting', name: 'Verlichting', form: 'Verlichting', photo: 3,
    title: 'Verlichting laten installeren in Alkmaar | BN Elektra',
    description: 'BN Elektra installeert ledverlichting binnen en buiten in Alkmaar en Heerhugowaard. Bespreek lichtpunten, dimmers en slimme bediening met Bruno.',
    intro: 'Van een extra lichtpunt boven de eettafel tot buitenverlichting langs de oprit. Bruno verzorgt de aansluiting en bediening van je verlichting.',
    heading: 'Begin bij de plek van de schakelaar',
    body: 'Waar loop je de kamer binnen, waar werk je en vanaf welke plek wil je het licht uitdoen? Met een eenvoudige plattegrond kun je lichtpunten en schakelaars samen plannen. Voor buiten is ook van belang of het armatuur onder een afdak hangt of direct in de regen komt.',
    questions: [
      ['Kan ik mijn ledlampen dimmen?', 'De lamp of driver moet dimbaar zijn en geschikt zijn voor de gekozen dimmer. Geef het type lamp en het aantal lichtpunten door om de combinatie te beoordelen.'],
      ['Wat stuur ik mee voor tuinverlichting?', 'Een foto van de tuin, een schets van de gewenste plekken en de afstand tot een bestaande aansluiting helpen om de kabelroute te bepalen.'],
    ],
  },
  {
    slug: 'storingen-onderhoud', name: 'Storingen en onderhoud', form: 'Storing / onderhoud', photo: 3,
    title: 'Elektrische storing of onderhoud in Alkmaar | BN Elektra',
    description: 'Valt een groep steeds uit? BN Elektra onderzoekt elektrische storingen en verzorgt onderhoud aan huisinstallaties rond Alkmaar en Heerhugowaard.',
    intro: 'Valt een deel van je woning zonder stroom of schakelt een groep telkens uit? Bruno kan de oorzaak in de huisinstallatie onderzoeken.',
    heading: 'Welke informatie helpt bij een storing?',
    body: 'Noteer wanneer het probleem begon, welke kamers geen stroom hebben en welke apparaten op dat moment aanstonden. Laat de afdekplaten zitten en schakel een beveiliging die steeds uitvalt niet telkens opnieuw in. Raak beschadigde onderdelen niet aan.',
    questions: [
      ['Wat als de hele straat zonder stroom zit?', 'Bij een vermoedelijke netstoring bel je het landelijke storingsnummer 0800-9009. Bel bij brand of direct gevaar 112 en breng jezelf eerst in veiligheid.'],
      ['Kan ik ook onderhoud laten uitvoeren?', 'Ja. Geef aan om welk deel van de installatie het gaat en of er klachten zijn. Een foto van de buitenkant van de groepenkast helpt bij de voorbereiding.'],
    ],
  },
]

export const galleryPage = {
  slug: 'galerij',
  title: 'Projectgalerij met foto’s en video’s | BN Elektra',
  description: 'Bekijk het werk van BN Elektra, van zonnepanelen op het dak tot thuisbatterijen en groepenkasten. Met foto’s, installatievideo’s en de originele Instagramberichten.',
  photo: 0,
}

export const pages = [home, ...services, galleryPage]
