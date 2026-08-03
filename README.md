# bnelektra

Website voor **bnelektra** — _slimme elektriciteit, energie voor de toekomst_.
Zonnepanelen, thuisbatterijen, laadpalen, verlichting en meterkast/groepenkast-werk.

## Stack

- [Vite](https://vite.dev/) + [React 18](https://react.dev/)
- Eén-pagina site, volledig responsive, WhatsApp-offerteformulier (geen backend nodig)

## Lokaal draaien

```bash
npm install
npm run dev
```

Bouwen voor productie:

```bash
npm run build      # output in dist/
npm run preview    # dist/ lokaal bekijken
```

## Aanpassen

Alle bedrijfsgegevens (WhatsApp-nummer, e-mail, Instagram, werkgebied, KvK) staan
op één plek in [`src/data/config.js`](src/data/config.js).

Het logo: zet een `logo.png` in `public/media/` en die verschijnt automatisch;
tot die tijd toont de site een SVG-wordmark in de huisstijl.

## SEO

De belangrijkste SEO staat statisch in [`index.html`](index.html): keyword-titel,
meta-description, Open Graph/Twitter-preview en **structured data** (schema.org
`Electrician`). Verder: [`public/robots.txt`](public/robots.txt) en
[`public/sitemap.xml`](public/sitemap.xml), plus een crawlbare `<noscript>`-fallback.

**Nog doen voor maximale vindbaarheid:**

1. Vervang overal `https://www.bnelektra.nl` door de echte domeinnaam
   (`index.html`, `robots.txt`, `sitemap.xml`, `config.js`).
2. Vul `plaats` en `regio` in [`src/data/config.js`](src/data/config.js) — lokale
   SEO ("zonnepanelen + plaatsnaam") levert de meeste klanten op.
3. Meld de site aan bij **Google Search Console** en zet een **Google Bedrijfsprofiel**
   op — cruciaal voor een lokale ZZP.

## Instagram-feed automatisch op de site

De site kan Bruno's nieuwste Instagram-posts automatisch tonen. Instagram staat geen
directe koppeling toe zonder tussenstap, daarom gebruiken we een gratis feed-dienst:

1. Ga naar [behold.so](https://behold.so) en maak een gratis account.
2. Koppel Bruno's Instagram-account (eenmalig) en maak een feed aan.
3. Kopieer de **JSON feed-URL** en plak die in `instagramFeedUrl` in
   [`src/data/config.js`](src/data/config.js).

Nieuwe posts verschijnen daarna vanzelf op de site. Zolang het veld leeg is, toont de
site netjes een "Volg ons"-knop. (De feed-component leest elke JSON-feed met dezelfde
opbouw, dus een eigen serverless-oplossing via de Meta Graph API kan later ook.)

## Structuur

```
public/media/     foto's, video's, favicon en (optioneel) logo.png
src/
  data/config.js  centrale bedrijfsgegevens
  components/      Header, Hero, Diensten, Werk, Waarom, Werkgebied, Offerte, Footer, ...
  hooks/           scroll-reveal animatie
  index.css        huisstijl (zwart + oranje/geel gradient)
```
