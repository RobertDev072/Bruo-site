import { instagramUrl } from '../data/config.js'
import Carousel from './Carousel.jsx'

const FOTOS = [
  { src: '/media/werk-collage-panelen.jpg', alt: 'Montage van zonnepanelen op een plat dak — voor en na', cap: 'Zonnepanelen · plaatsing op plat dak' },
  { src: '/media/panelen-dak.jpg', alt: 'Full-black zonnepanelen op een plat dak', cap: 'Zonnepanelen · full-black' },
  { src: '/media/batterij-solax-hal.jpg', alt: 'SolaX Power thuisbatterij', cap: 'Thuisbatterij · SolaX Power' },
  { src: '/media/batterij-buiten-alpha.jpg', alt: 'Alpha ESS thuisbatterijen buiten', cap: 'Thuisbatterijen · Alpha ESS' },
  { src: '/media/meterkast.jpg', alt: 'Nieuwe groepenkast netjes aangesloten', cap: 'Groepenkast · uitgebreid' },
  { src: '/media/batterij-solax-kamer.jpg', alt: 'SolaX Power thuisbatterij met aansluiting', cap: 'Thuisbatterij · installatie' },
  { src: '/media/batterij-solax-zolder.jpg', alt: 'SolaX Power thuisbatterij op zolder', cap: 'Thuisbatterij · SolaX' },
]

export default function Werk() {
  return (
    <section className="section section-alt" id="werk">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="section-eyebrow">Ons werk</p>
          <h2 className="section-title">Recent geïnstalleerd</h2>
          <p className="section-lead">Een greep uit recente projecten. Netjes weggewerkt, veilig aangesloten en klaar voor de toekomst.</p>
        </div>

        <div data-reveal="zoom">
          <Carousel slides={FOTOS} />
        </div>

        <h3 className="video-head" data-reveal>Bekijk het in beweging</h3>
        <div className="video-grid video-grid-3" data-stagger="120">
          <div className="video-card" data-reveal="up">
            <video controls preload="metadata" playsInline poster="/media/panelen-dak.jpg">
              <source src="/media/werk-video-1.mp4" type="video/mp4" />
              Je browser ondersteunt geen video.
            </video>
          </div>
          <div className="video-card" data-reveal="up">
            <video controls preload="metadata" playsInline poster="/media/batterij-buiten-alpha.jpg">
              <source src="/media/werk-video-2.mp4" type="video/mp4" />
              Je browser ondersteunt geen video.
            </video>
          </div>
          <div className="video-card" data-reveal="up">
            <video controls preload="metadata" playsInline>
              <source src="/media/werk-video-3.mp4" type="video/mp4" />
              Je browser ondersteunt geen video.
            </video>
          </div>
        </div>
        <p className="video-note" data-reveal>
          Meer projecten volgen op{' '}
          <a className="ig-inline" href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a>.
        </p>
      </div>
    </section>
  )
}
