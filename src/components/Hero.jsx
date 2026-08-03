export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-inner">
        <p className="hero-eyebrow" data-reveal>
          <span className="pulse-dot" /> Slimme elektriciteit &middot; Energie voor de toekomst
        </p>
        <h1 className="hero-title" data-reveal>
          Zonnepanelen, thuisbatterijen &amp;<br />
          <span className="grad-text">laadpalen</span> — vakkundig geïnstalleerd
        </h1>
        <p className="hero-sub" data-reveal>
          Je persoonlijke elektricien voor duurzame energie in en om het huis.
          Van zonnepanelen en thuisaccu's tot laadpalen, verlichting en de meterkast —
          netjes, veilig en met kwaliteitsmerken zoals SolaX en Alpha&nbsp;ESS.
        </p>
        <div className="hero-actions" data-reveal>
          <a href="#offerte" className="btn btn-primary btn-lg">Gratis offerte aanvragen</a>
          <a href="#werk" className="btn btn-ghost btn-lg">Bekijk ons werk</a>
        </div>

        <ul className="hero-stats" aria-label="Kerncijfers" data-reveal>
          <li><strong>100%</strong><span>Vrijblijvende offerte</span></li>
          <li><strong>A-merken</strong><span>SolaX &amp; Alpha ESS</span></li>
          <li><strong>Vakwerk</strong><span>Net &amp; veilig geïnstalleerd</span></li>
        </ul>
      </div>
    </section>
  )
}
