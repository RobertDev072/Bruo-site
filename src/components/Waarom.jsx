import { IconCheck } from './icons.jsx'

const USPS = [
  { titel: 'Persoonlijk & betrokken', tekst: 'Eén aanspreekpunt die je installatie door en door kent.' },
  { titel: 'Kwaliteitsmerken', tekst: 'Werkt met betrouwbare A-merken als SolaX Power en Alpha ESS.' },
  { titel: 'Net & veilig', tekst: 'Strak weggewerkte bekabeling en installatie volgens de normen.' },
  { titel: 'Eerlijk advies', tekst: 'Een oplossing die bij jouw huis en verbruik past — zonder verrassingen.' },
]

export default function Waarom() {
  return (
    <section className="section" id="waarom">
      <div className="container waarom-grid">
        <div className="waarom-text" data-reveal>
          <p className="section-eyebrow">Waarom bnelektra</p>
          <h2 className="section-title">Vakwerk van iemand die je gewoon kent</h2>
          <p className="section-lead">
            Geen groot callcenter, maar een vaste vakman die met je meedenkt en het werk netjes achterlaat.
            Persoonlijk contact van offerte tot oplevering.
          </p>
          <a href="#offerte" className="btn btn-primary">Plan je gratis adviesgesprek</a>
        </div>
        <ul className="usp-list" data-stagger="90">
          {USPS.map((u) => (
            <li key={u.titel} data-reveal="left">
              <span className="usp-ic"><IconCheck /></span>
              <div><strong>{u.titel}</strong><p>{u.tekst}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
