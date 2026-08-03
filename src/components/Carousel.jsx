import { useCallback, useEffect, useRef, useState } from 'react'

// Lichtgewicht foto-carrousel: autoplay, pijlen, stippen en swipe op mobiel.
// - Toont de VOLLEDIGE foto (object-fit: contain) met geblurde achtergrondvulling.
// - Slaat foto's die (nog) niet bestaan automatisch over, zodat de UI nooit breekt.
export default function Carousel({ interval = 4500, slides: allSlides = [] }) {
  const [broken, setBroken] = useState(() => new Set())
  const slides = allSlides.filter((s) => !broken.has(s.src))
  const n = slides.length

  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const go = useCallback((i) => setIndex(((i % n) + n) % n), [n])
  const next = useCallback(() => setIndex((v) => (v + 1) % n), [n])
  const prev = useCallback(() => setIndex((v) => (v - 1 + n) % n), [n])

  // Houd de index geldig als het aantal slides verandert
  useEffect(() => { if (index >= n && n > 0) setIndex(0) }, [n, index])

  // Autoplay
  useEffect(() => {
    if (paused || n <= 1) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(next, interval)
    return () => clearTimeout(t)
  }, [index, paused, next, interval, n])

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)()
    touchX.current = null
  }

  if (!n) return null

  return (
    <div
      className="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="region"
      aria-label="Fotocarrousel van projecten"
    >
      <div className="carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {slides.map((s, i) => (
          <figure className="carousel-slide" key={s.src} aria-hidden={i !== index}>
            <div className="cs-bg" style={{ backgroundImage: `url(${s.src})` }} aria-hidden="true" />
            <img
              src={s.src}
              alt={s.alt}
              loading={i === 0 ? 'eager' : 'lazy'}
              onError={() => setBroken((prev) => new Set(prev).add(s.src))}
            />
            <figcaption>{s.cap}</figcaption>
          </figure>
        ))}
      </div>

      {n > 1 && (
        <>
          <button className="carousel-btn prev" onClick={prev} aria-label="Vorige foto">‹</button>
          <button className="carousel-btn next" onClick={next} aria-label="Volgende foto">›</button>
          <div className="carousel-dots" role="tablist">
            {slides.map((s, i) => (
              <button
                key={s.src}
                className={`carousel-dot ${i === index ? 'active' : ''}`}
                onClick={() => go(i)}
                aria-label={`Ga naar foto ${i + 1}`}
                aria-selected={i === index}
                role="tab"
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
