import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'

const LINKS = [
  { href: '#diensten', label: 'Diensten' },
  { href: '#werk', label: 'Ons werk' },
  { href: '#waarom', label: 'Waarom wij' },
  { href: '#werkgebied', label: 'Werkgebied' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  // Voorkom scrollen van de pagina als het mobiele menu open is
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const desktop = window.matchMedia("(min-width: 901px)")
    const close = () => setOpen(false)
    const onKey = (event) => { if (event.key === "Escape") close() }
    desktop.addEventListener("change", close)
    document.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ''
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="site-header" id="top">
      <div className="container header-inner">
        <a href="#hero" className="brand" aria-label="bnelektra home" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav className={`main-nav ${open ? 'open' : ''}`} aria-label="Hoofdmenu">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#offerte" className="nav-cta" onClick={() => setOpen(false)}>Gratis offerte</a>
        </nav>

        <button
          className={`nav-toggle ${open ? 'open' : ''}`}
          aria-label={open ? 'Menu sluiten' : 'Menu openen'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  )
}
