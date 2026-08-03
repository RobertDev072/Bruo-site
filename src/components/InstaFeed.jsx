import { CONFIG, instagramUrl } from '../data/config.js'
import { IconInstagram, IconBolt } from './icons.jsx'

// Instagram-sectie: de échte profiel-screenshot getoond in een zwevende
// telefoon-mockup. De hele telefoon linkt naar het Instagram-profiel.
export default function InstaFeed() {
  return (
    <section className="section section-alt insta-section" id="instagram">
      <span className="floaty floaty-1" data-parallax="0.25" aria-hidden="true"><IconBolt /></span>
      <span className="floaty floaty-2" data-parallax="0.16" aria-hidden="true"><IconInstagram /></span>

      <div className="container insta-layout">
        <div className="insta-copy" data-reveal="right">
          <p className="section-eyebrow">Instagram</p>
          <h2 className="section-title">Volg ons laatste werk</h2>
          <p className="section-lead">
            Elke klus leggen we vast. Volg <strong>@{CONFIG.instagram}</strong> op Instagram voor
            de nieuwste zonnepanelen, thuisbatterijen en laadpalen — recht uit de praktijk.
          </p>
          <a className="btn btn-primary btn-lg" href={instagramUrl} target="_blank" rel="noreferrer">
            <IconInstagram aria-hidden="true" /> Volg @{CONFIG.instagram}
          </a>
        </div>

        {/* Telefoon-mockup met de echte Instagram-screenshot */}
        <div className="phone-wrap" data-reveal="left">
          <a
            className="phone"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open Instagram @${CONFIG.instagram}`}
          >
            <div className="phone-screen">
              <img className="ig-shot" src="/media/insta-profiel.jpg" alt={`Instagram-profiel van @${CONFIG.instagram}`} />
            </div>
          </a>
          <div className="phone-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
