import { useEffect, useState } from 'react'
import { CONFIG, instagramUrl } from '../data/config.js'
import { IconInstagram } from './icons.jsx'

// Haalt Bruno's nieuwste Instagram-posts op uit een JSON-feed (bv. behold.so).
// Zonder ingestelde feed-URL toont het component een nette "Volg ons"-knop.
export default function InstaFeed() {
  const [posts, setPosts] = useState(null) // null = laden

  useEffect(() => {
    if (!CONFIG.instagramFeedUrl) {
      setPosts([])
      return
    }
    let alive = true
    fetch(CONFIG.instagramFeedUrl)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status))
        return r.json()
      })
      .then((data) => {
        if (!alive) return
        const list = Array.isArray(data) ? data : data.posts || []
        setPosts(list.slice(0, 8))
      })
      .catch(() => alive && setPosts([]))
    return () => {
      alive = false
    }
  }, [])

  const heeftFeed = Boolean(CONFIG.instagramFeedUrl)

  return (
    <section className="section section-alt" id="instagram">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="section-eyebrow">Instagram</p>
          <h2 className="section-title">Volg ons laatste werk</h2>
          <p className="section-lead">
            Nieuwe projecten en klussen deel ik op Instagram — volg mee voor de nieuwste installaties.
          </p>
        </div>

        {heeftFeed && posts && posts.length > 0 && (
          <div className="insta-grid" data-reveal>
            {posts.map((p) => {
              const img =
                p?.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl
              const isVideo = String(p.mediaType || '').toUpperCase() === 'VIDEO'
              return (
                <a
                  key={p.id || p.permalink}
                  className="insta-item"
                  href={p.permalink || instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Bekijk bericht op Instagram"
                >
                  <img loading="lazy" src={img} alt={p.prunedCaption || p.caption || 'Instagram-bericht van bnelektra'} />
                  {isVideo && <span className="insta-play" aria-hidden="true">▶</span>}
                  <span className="insta-overlay"><IconInstagram /></span>
                </a>
              )
            })}
          </div>
        )}

        <div className="insta-cta" data-reveal>
          <a className="btn btn-primary btn-lg" href={instagramUrl} target="_blank" rel="noreferrer">
            <IconInstagram aria-hidden="true" /> Volg @{CONFIG.instagram}
          </a>
        </div>
      </div>
    </section>
  )
}
