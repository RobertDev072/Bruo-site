import { IconBolt, IconPanelen, IconBatterij, IconLaadpaal } from './icons.jsx'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" aria-hidden="true" data-parallax="-0.12" />
      <div className="hero-glow" aria-hidden="true" />

      {/* zwevende energie-vormen */}
      <span className="orb orb-1" aria-hidden="true" data-parallax="0.18" />
      <span className="orb orb-2" aria-hidden="true" data-parallax="0.28" />
      <span className="hero-icon hi-1" aria-hidden="true" data-parallax="0.4"><IconPanelen /></span>
      <span className="hero-icon hi-2" aria-hidden="true" data-parallax="0.55"><IconBatterij /></span>
      <span className="hero-icon hi-3" aria-hidden="true" data-parallax="0.32"><IconLaadpaal /></span>
      <span className="hero-icon hi-4" aria-hidden="true" data-parallax="0.48"><IconBolt /></span>

      <div className="container hero-inner">
        <p className="hero-eyebrow" data-reveal>
          <span className="pulse-dot" /> BN Elektra · Regio Alkmaar
        </p>
        <h1 className="hero-title" data-reveal="up">
          Zonnepanelen, thuisbatterijen &amp;{" "}
          <span className="accent-text">laadpalen</span>
        </h1>
        <p className="hero-sub" data-reveal="up">
          Bruno installeert zonnepanelen, thuisbatterijen en laadpalen in Alkmaar, Heerhugowaard en omgeving. Ook voor je meterkast en verlichting kun je bij hem terecht.
        </p>
        <div className="hero-actions" data-reveal="up">
          <a href="#offerte" className="btn btn-primary btn-lg">Gratis offerte aanvragen</a>
          <a href="#werk" className="btn btn-ghost btn-lg">Bekijk ons werk</a>
        </div>

        <ul className="hero-stats" aria-label="Kerncijfers" data-stagger="120">
          <li data-reveal="up"><strong>100%</strong><span>Vrijblijvende offerte</span></li>
          <li data-reveal="up"><strong>A-merken</strong><span>SolaX &amp; Alpha ESS</span></li>
          <li data-reveal="up"><strong>Vakwerk</strong><span>Net &amp; veilig geïnstalleerd</span></li>
        </ul>
      </div>

      <a href="#diensten" className="scroll-cue" aria-label="Scroll naar beneden">
        <span></span>
      </a>
    </section>
  )
}
