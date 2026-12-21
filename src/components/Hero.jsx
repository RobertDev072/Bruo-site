import { useEffect, useRef, useState } from 'react'
import { CONFIG } from '../data/config.js'

const film = '/media/bn-elektra-projecten.mp4'

function ProjectFilm() {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  function play() {
    const video = ref.current
    if (!video.src) video.src = film
    video.muted = true
    video.play().catch(() => setPlaying(false))
  }

  useEffect(() => {
    const video = ref.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      if (motion.matches || navigator.connection?.saveData) video.pause()
      else play()
    }
    let resume = false
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        resume = !video.paused
        video.pause()
      } else if (resume) {
        resume = false
        update()
      }
    })
    update()
    visibility.observe(video)
    motion.addEventListener('change', update)
    return () => {
      visibility.disconnect()
      motion.removeEventListener('change', update)
    }
  }, [])

  return <div className="hero-film">
    <video ref={ref} muted playsInline loop poster="/media/bn-elektra-projecten.webp"
      aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setFailed(true)} />
    {!failed && <button className="film-toggle" aria-label={playing ? 'Achtergrondvideo pauzeren' : 'Achtergrondvideo afspelen'}
      onClick={() => playing ? ref.current.pause() : play()}>
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4v16l13-8z'} />
      </svg>
    </button>}
  </div>
}

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <ProjectFilm />
      <div className="container">
        <div className="intro">
          <p className="label">BN Elektra · Noord-Holland</p>
          <h1>Elektricien in<br /><em>regio Alkmaar</em></h1>
          <p className="lead">Ik ben Bruno. Ik installeer zonnepanelen, thuisbatterijen en laadpalen in Alkmaar, Heerhugowaard en omgeving. Ook voor je groepenkast kun je bij mij terecht.</p>
          <div className="actions">
            <a className="btn" href="#offerte">Gratis offerte <span aria-hidden="true" className="arrow" /></a>
            <a className="tel" href={'tel:+' + CONFIG.whatsapp}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 1Q5 19 3 6q-.5-3 1-3Z" />
              </svg>06 42 47 30 22
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
