# BN Elektra

React 18, Vite en statische HTML voor https://www.bnelektra.nl/.

## Ontwikkeling

Gebruik `npm ci` en `npm run dev`. Draai `npm run build` voor productie.
De build genereert in `dist/` de homepage, dienstenpagina’s, sitemap en llms.txt.
De tijdelijke React-serverbundel in `dist-ssr/` is alleen nodig tijdens de build.
Vercel serveert de HTML-bestanden op URL’s zonder extensie en zonder afsluitende slash.

## Onderhoud

- Contactgegevens en werkgebied staan in `src/data/config.js`. Bevestig het e-mailadres bij Bruno. Voeg alleen een gecontroleerd KvK-nummer toe.
- Beheer de teksten, vragen, foto’s en pagina-URL’s in `src/data/pages.js`. Bij nieuwe diensten ook een icoon en formulieroptie toevoegen.
- De sitemap en metadata volgen de paginagegevens via `scripts/generate.js`. Pas bij een domeinwijziging ook `public/robots.txt` aan.
- De offerteknop opent een concept in WhatsApp. De klant verstuurt dat zelf.
- Test na publicatie de URL’s in https://www.bnelektra.nl/sitemap.xml en een onbekende URL die een 404 moet geven.

## Google

Laat de eigenaar de website verifiëren in Google Search Console en dien daar
https://www.bnelektra.nl/sitemap.xml in. Controleer het indexeringsrapport en
koppel de site aan het juiste Google Bedrijfsprofiel. Bij werk op locatie kan
de eigenaar een servicegebied opgeven en een privéadres verborgen houden.

## Projectgalerij

De pagina `/galerij` is een momentopname van het Instagramprofiel. Voeg nieuwe
berichten handmatig toe aan `src/data/gallery.js`. Het veld `post` bevat de
Instagramcode en `id` is de bestandsnaam zonder extensie. Onder
`public/media/instagram/` staat per item een WebP-foto of een MP4-video en
onder `thumbs/` een WebP-voorbeeld. Geef voor video’s de speelduur op in
`duration` en voor samenwerkingen de oorspronkelijke auteur in `credit`.
