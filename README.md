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

## Structuur

```
public/media/     foto's, video's, favicon en (optioneel) logo.png
src/
  data/config.js  centrale bedrijfsgegevens
  components/      Header, Hero, Diensten, Werk, Waarom, Werkgebied, Offerte, Footer, ...
  hooks/           scroll-reveal animatie
  index.css        huisstijl (zwart + oranje/geel gradient)
```
