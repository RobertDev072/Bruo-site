import { useState, useEffect, useRef } from 'react'
import Logo from './Logo.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  useEffect(() => {
    const desktop = matchMedia('(min-width: 901px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return <header onKeyDown={e => {
    if (open && e.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
  }}>
    <div className="container bar">
      <a href="/" aria-label="BN Elektra home"><Logo /></a>
      <button ref={toggle} aria-controls="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'Sluiten' : 'Menu'} <span aria-hidden="true" />
      </button>
      <nav id="menu" className={open ? 'open' : ''} onClick={() => setOpen(false)} aria-label="Hoofdmenu">
        <a href="/#diensten">Diensten</a>
        <a href="/galerij">Projecten</a>
        <a href="/#werkgebied">Werkgebied</a>
        <a href="#contact">Contact</a>
        <a className="btn" href="#offerte">Offerte aanvragen <span aria-hidden="true" className="arrow" /></a>
      </nav>
    </div>
  </header>
}
