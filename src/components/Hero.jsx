import { useState } from 'react'
import { photos } from '../data/pages.js'
import { CONFIG } from '../data/config.js'

export default function Hero() {
  const [current, setCurrent] = useState(0)
  const [src, caption] = photos[current]
  const move = n => setCurrent(i => (i + n + photos.length) % photos.length)
  return (
    <section className="hero" id="hero">
      <div className="container">
        <div className="intro">
          <p className="label">BN Elektra · Noord-Holland</p>
          <h1>Elektricien in<br /><em>regio Alkmaar</em></h1>
          <p className="lead">Ik ben Bruno. Ik installeer zonnepanelen, thuisbatterijen en laadpalen in Alkmaar, Heerhugowaard en omgeving. Ook voor je groepenkast kun je bij mij terecht.</p>
          <div className="actions">
            <a className="btn" href="#offerte">Gratis offerte <span aria-hidden="true" className="arrow" /></a>
            <a className="tel" href={'tel:+' + CONFIG.whatsapp}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1Q5 19 3 6q-.5-3 1-3Z" />
              </svg>06 42 47 30 22
            </a>
          </div>
        </div>
      </div>
      <figure className="showcase">
        <img src={'/media/' + src + '.jpg'} alt={caption} fetchpriority="high" />
        <figcaption>
          <div aria-live="polite"><small>Project {String(current + 1).padStart(2, '0')} / {String(photos.length).padStart(2, "0")}</small>{caption}</div>
          <button aria-label="Vorige foto" onClick={() => move(-1)}>←</button>
          <button aria-label="Volgende foto" onClick={() => move(1)}>→</button>
        </figcaption>
      </figure>
    </section>
  )
}
