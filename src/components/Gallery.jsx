import { useRef, useState } from 'react'
import { CONFIG, instagramUrl } from '../data/config.js'
import { gallery, preview, original, postUrl } from '../data/gallery.js'
import { IconInstagram } from './icons.jsx'

const categories = [
  { title: 'Alles', items: gallery },
  { title: 'Foto’s', items: gallery.filter(item => !item.duration) },
  { title: 'Video’s', items: gallery.filter(item => item.duration) },
]

export default function Gallery() {
  const [category, setCategory] = useState(categories[0])
  const [index, setIndex] = useState(null)
  const viewer = useRef(null)
  const { items } = category
  const current = items[index]
  const move = step => setIndex(i => (i + step + items.length) % items.length)

  function open(event, i) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer.current?.showModal) return
    event.preventDefault()
    setIndex(i)
    viewer.current.showModal()
  }

  return <section className="container section gallery">
    <div className="gallery-head">
      <div>
        <p className="label">BN Elektra · Projecten</p>
        <h1>Werk in beeld</h1>
      </div>
      <a className="btn" href={instagramUrl} target="_blank" rel="noreferrer">
        <IconInstagram aria-hidden="true" /> @{CONFIG.instagram} <span className="arrow" aria-hidden="true" />
      </a>
    </div>
    <div className="filters" role="group" aria-label="Filter de galerij">
      {categories.map(group =>
        <button key={group.title} aria-pressed={group === category} onClick={() => setCategory(group)}>
          {group.title} <small>{group.items.length}</small>
        </button>
      )}
    </div>
    <div className="media-grid">
      {items.map((item, i) =>
        <a key={item.id} href={original(item)} onClick={event => open(event, i)} aria-haspopup="dialog">
          <span className="media-frame">
            <img src={preview(item)} loading={i < 4 ? 'eager' : 'lazy'} alt={item.title} />
            {item.duration && <span className="duration"><i aria-hidden="true" />{item.duration}</span>}
          </span>
          <span className="caption" aria-hidden="true">{item.title}</span>
        </a>
      )}
    </div>
    <dialog ref={viewer} className="viewer" aria-label="Project bekijken" onClose={() => setIndex(null)}
      onClick={event => { if (event.target === viewer.current) viewer.current.close() }}
      onKeyDown={event => {
        if (event.target.tagName === 'VIDEO') return
        if (event.key === 'ArrowLeft') move(-1)
        if (event.key === 'ArrowRight') move(1)
      }}>
      <div className="viewer-head">
        <span aria-live="polite">{index + 1} / {items.length}</span>
        <button aria-label="Sluiten" onClick={() => viewer.current.close()}>×</button>
      </div>
      {current && <>
        <div className="stage" key={current.id}>
          {current.duration
            ? <video src={original(current)} poster={preview(current)} controls playsInline autoPlay aria-label={current.title} />
            : <img src={original(current)} alt={current.title} />}
        </div>
        <div className="viewer-foot">
          <div aria-live="polite">
            <strong>{current.title}</strong>
            <a href={postUrl(current)} target="_blank" rel="noreferrer">
              Bekijk op Instagram{current.credit && ' · @' + current.credit}
            </a>
          </div>
          <button aria-label="Vorige" onClick={() => move(-1)}>←</button>
          <button aria-label="Volgende" onClick={() => move(1)}>→</button>
        </div>
      </>}
    </dialog>
  </section>
}
