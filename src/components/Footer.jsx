import { CONFIG, whatsappUrl, mailtoUrl, instagramUrl } from '../data/config.js'
import Logo from './Logo.jsx'

export default function Footer() {
  const jaar = new Date().getFullYear()
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <p className="footer-tag">Slimme elektriciteit, energie voor de toekomst.</p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul className="footer-links">
            <li><a href={whatsappUrl('Hallo Bruno,')} target="_blank" rel="noreferrer">WhatsApp {CONFIG.telefoonWeergave}</a></li>
            <li><a href={mailtoUrl('Vraag via website', '')}>{CONFIG.email}</a></li>
            <li><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram @{CONFIG.instagram}</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Diensten</h4>
          <ul className="footer-links">
            <li><a href="#diensten">Zonnepanelen</a></li>
            <li><a href="#diensten">Thuisbatterijen</a></li>
            <li><a href="#diensten">Laadpalen</a></li>
            <li><a href="#diensten">Meterkast &amp; verlichting</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Aan de slag</h4>
          <ul className="footer-links">
            <li><a href="#werk">Ons werk</a></li>
            <li><a href="#offerte">Gratis offerte</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>&copy; {jaar} {CONFIG.bedrijf} — Alle rechten voorbehouden.</p>
        {CONFIG.kvk && <p>KvK {CONFIG.kvk}</p>}
      </div>
    </footer>
  )
}
