import { whatsappUrl } from '../data/config.js'
import { IconWhatsApp } from './icons.jsx'

export default function FloatingWhatsApp() {
  return (
    <a
      className="fab-whatsapp"
      href={whatsappUrl('Hallo Bruno, ik heb een vraag.')}
      target="_blank"
      rel="noreferrer"
      aria-label="App direct met bnelektra"
    >
      <IconWhatsApp aria-hidden="true" />
    </a>
  )
}
