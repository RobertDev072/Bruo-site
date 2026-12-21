import { instagramUrl } from '../data/config.js'
import { photos } from '../data/pages.js'

export default function Werk() {
  return <section id="werk" className="dark">
    <div className="container section">
      <p className="label">Projecten</p>
      <div className="project-title"><h2>Bij mensen thuis</h2><a href={instagramUrl} target="_blank" rel="noreferrer">Volg @bnelektra op Instagram</a></div>
      <div className="projects">
        {[2, 4, 3].map(i => {
          const [src, caption] = photos[i]
          return <figure key={src}>
            <a href={'/media/' + src + '.jpg'}>
              <img loading="lazy" src={'/media/' + src + '.jpg'} alt={caption} />
            </a>
            <figcaption>{caption}</figcaption>
          </figure>
        })}
      </div>
      <a className="btn gallery-link" href="/galerij">Bekijk alle foto’s en video’s <span aria-hidden="true">→</span></a>
      <details>
        <summary>Bekijk drie installatievideo’s</summary>
        <div className="projects">
          {['SolaX in de hal', 'Batterij buiten', 'SolaX binnenshuis'].map((title, i) =>
            <video key={title} aria-label={title} controls playsInline preload="none"
              poster={`/media/project-${i + 1}.jpg`} src={`/media/werk-video-${i + 1}.mp4`} />
          )}
        </div>
      </details>
    </div>
  </section>
}
