import { CONFIG, whatsappUrl, instagramUrl } from '../data/config.js'
import { services } from '../data/pages.js'
import Logo from './Logo.jsx'

export default function Footer() {
  return <footer className="dark" id="contact">
    <div className="container section">
      <div><a href="/"><Logo /></a>
        <p>Elektricien in regio Alkmaar</p>
        {CONFIG.kvk && <p>{`KvK-nummer ${CONFIG.kvk}`}</p>}
        <a href="/galerij">Projectgalerij</a>
      </div>
      <div>
        <h3>Contact met Bruno</h3>
        <a href={'tel:+' + CONFIG.whatsapp}>{CONFIG.telefoonWeergave}</a>
        <a href={whatsappUrl()}>WhatsApp</a>
        <a href={'mailto:' + CONFIG.email}>{CONFIG.email}</a>
        <a href={instagramUrl} target="_blank" rel="noreferrer">Instagram @{CONFIG.instagram}</a>
      </div>
      <div><h3>Diensten</h3>
        {services.map(s => <a key={s.slug} href={'/' + s.slug}>{s.name}</a>)}
      </div>
    </div>
  </footer>
}
