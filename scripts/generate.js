import { access, readFile, writeFile } from 'node:fs/promises'
import { gallery, preview, original, postUrl } from '../src/data/gallery.js'
import { render } from '../dist-ssr/render.js'
import { CONFIG, instagramUrl } from '../src/data/config.js'
import { pages, services, photos, home, galleryPage } from '../src/data/pages.js'

const base = CONFIG.domein
const url = page => base + '/' + page.slug
const image = page => base + '/media/' + photos[page.photo][0] + '.jpg'
const areaServed = CONFIG.plaatsen.map(name => ({ '@type': 'Place', name }))
const provider = { '@id': base + '/#bedrijf' }
const website = { '@id': base + '/#website' }
const business = {
  ...provider, '@type': 'Electrician', name: CONFIG.bedrijf,
  url: url(home), logo: base + '/media/logo.svg', image: image(home),
  telephone: '+' + CONFIG.whatsapp, sameAs: [instagramUrl], areaServed,
  identifier: CONFIG.kvk ? {
    '@type': 'PropertyValue', propertyID: 'KVK', name: 'KvK-nummer', value: CONFIG.kvk,
  } : undefined,
  description: home.description,
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Elektrotechnische diensten',
    itemListElement: services.map(s => ({
      '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': url(s) + '#dienst', name: s.name, url: url(s), provider }
    }))
  }
}

function schema(page) {
  const isGallery = page === galleryPage
  const isService = services.includes(page)
  const graph = [
    business,
    { ...website, '@type': 'WebSite', url: url(home), name: CONFIG.bedrijf, publisher: provider, inLanguage: 'nl-NL' },
    {
      '@type': isGallery ? 'ImageGallery' : 'WebPage', '@id': url(page) + '#pagina', isPartOf: website, url: url(page),
      name: page.title, description: page.description, inLanguage: 'nl-NL',
      about: isService ? { '@id': url(page) + '#dienst' } : provider,
      image: isGallery ? gallery.filter(item => !item.duration).map(item => ({
        '@type': 'ImageObject', caption: item.title, isBasedOn: postUrl(item), contentUrl: base + original(item)
      })) : undefined,
      hasPart: page.questions?.map(([name, text]) => ({
        '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text }
      }))
    }
  ]
  if (isService) graph.push({
    '@type': 'Service', '@id': url(page) + '#dienst', provider, areaServed,
    name: page.name, serviceType: page.name, description: page.intro, url: url(page)
  })
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}

const escape = s => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
function head(page) {
  const title = escape(page.title)
  const description = escape(page.description)
  return `<title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">
    <link rel="canonical" href="${url(page)}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="nl_NL">
    <meta property="og:site_name" content="BN Elektra">
    <meta property="og:url" content="${url(page)}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image(page)}">
    <meta property="og:image:alt" content="${escape(photos[page.photo][1])}">
    <meta name="twitter:card" content="summary_large_image">
    <script type="application/ld+json">${schema(page)}</script>`
}

for (const item of gallery) {
  await access('dist' + original(item))
  await access('dist' + preview(item))
}

const template = await readFile('dist/index.html', 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('Controleer de HTML-template voor statische generatie')
}
for (const page of pages) {
  const html = template.replace('<!--head-->', () => head(page))
    .replace('<div id="root"></div>', () => `<div id="root">${render(page)}</div>`)
  await writeFile(`dist/${page.slug || 'index'}.html`, html)
}

await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(p => `  <url>
    <loc>${url(p)}</loc>
    ${(p === galleryPage
      ? gallery.filter(item => !item.duration).map(item => base + original(item))
      : [image(p)]).map(src => `<image:image><image:loc>${src}</image:loc></image:image>`).join('\n    ')}
  </url>`).join('\n')}
</urlset>
`)

await writeFile('dist/llms.txt', `# BN Elektra

> ${home.description}

- [Website](${url(home)})
- [Foto’s en video’s van projecten](${url(galleryPage)})
- [Instagram van BN Elektra](${instagramUrl})
- [Offerte aanvragen](${url(home)}#offerte)
- Telefoon en WhatsApp +${CONFIG.whatsapp}
${CONFIG.kvk ? `- KvK-nummer ${CONFIG.kvk}\n` : ''}- Werkgebied in Noord-Holland omvat ${CONFIG.plaatsen.join(', ')}.

## Diensten

${services.map(p => `- [${p.name}](${url(p)}) — ${p.intro}`).join('\n')}
`)
