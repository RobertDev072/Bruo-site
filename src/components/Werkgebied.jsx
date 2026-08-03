import { CONFIG } from '../data/config.js'
import { IconPin } from './icons.jsx'

export default function Werkgebied() {
  const heeftRegio = CONFIG.regio && CONFIG.regio !== 'Nederland'
  return (
    <section className="section section-alt" id="werkgebied">
      <div className="container werkgebied-inner" data-reveal>
        <div className="werkgebied-ic"><IconPin /></div>
        <h2 className="section-title">
          Werkgebied{heeftRegio ? ` — ${CONFIG.regio}` : ''}
        </h2>
        <p className="section-lead">{CONFIG.werkgebied}</p>
        <a href="#offerte" className="btn btn-ghost">Check jouw adres</a>
      </div>
    </section>
  )
}
