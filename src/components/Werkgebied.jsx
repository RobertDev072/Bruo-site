import { CONFIG, whatsappUrl } from '../data/config.js'

export default function Werkgebied() {
  return <section className="container section split" id="werkgebied">
    <div>
      <p className="label">Werkgebied</p>
      <h2>Alkmaar, Heerhugowaard en omgeving</h2>
    </div>
    <div className="copy">
      <p>Ik werk in Noord-Holland, onder andere in {CONFIG.plaatsen.slice(0, -1).join(', ')} en {CONFIG.plaatsen.at(-1)}.</p>
      <a href={whatsappUrl('Hoi Bruno, werk je ook in ')}>Vraag of ik in jouw woonplaats kom</a>
    </div>
  </section>
}
