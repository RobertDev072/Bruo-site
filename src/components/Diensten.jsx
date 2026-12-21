import { services } from '../data/pages.js'
import { IconPanelen, IconBatterij, IconLaadpaal, IconMeterkast, IconVerlichting, IconOnderhoud } from './icons.jsx'

const icons = [IconPanelen, IconBatterij, IconLaadpaal, IconMeterkast, IconVerlichting, IconOnderhoud]

export default function Diensten() {
  return <section className="container section split" id="diensten">
    <div><p className="label">Diensten</p><h2>Wat wil je laten doen?</h2></div>
    <div className="services">
      {services.map(({ slug, name }, i) => {
        const Icon = icons[i]
        return <a key={slug} href={'/' + slug}>
          <Icon aria-hidden="true" />{name}<span aria-hidden="true" className="arrow" />
        </a>
      })}
    </div>
  </section>
}
