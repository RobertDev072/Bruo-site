import { useState } from 'react'
import { IconBolt } from './icons.jsx'

// Toont /media/logo.png zodra dat bestand bestaat; anders een nette
// SVG-wordmark in de bnelektra-huisstijl (oranje→geel gradient + bliksem).
export default function Logo({ className = '' }) {
  const [imgOk, setImgOk] = useState(true)

  if (imgOk) {
    return (
      <img
        src="/media/logo.png"
        alt="bnelektra logo"
        className={`brand-img ${className}`}
        onError={() => setImgOk(false)}
      />
    )
  }

  return (
    <span className={`brand-wordmark ${className}`}>
      <IconBolt className="brand-bolt" aria-hidden="true" />
      <span className="brand-text">bnelektra</span>
    </span>
  )
}
