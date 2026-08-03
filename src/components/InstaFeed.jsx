import { useEffect, useState } from 'react'
import { CONFIG, instagramUrl } from '../data/config.js'
import { IconInstagram, IconBolt } from './icons.jsx'

// Fallback-thumbnails (Bruno's werkfoto's) zolang er geen live feed is gekoppeld.
const LOCAL_THUMBS = [
  { img: '/media/panelen-dak.jpg', video: true },
  { img: '/media/batterij-solax-hal.jpg', video: true },
  { img: '/media/batterij-buiten-alpha.jpg', video: true },
  { img: '/media/meterkast.jpg', video: true },
  { img: '/media/batterij-solax-kamer.jpg', video: true },
  { img: '/media/batterij-solax-zolder.jpg', video: false },
]

export default function InstaFeed() {
  const profiel = CONFIG.instagramProfiel || {}
  const [thumbs, setThumbs] = useState(LOCAL_THUMBS)
  const [stats, setStats] = useState({
    berichten: profiel.berichten,
    volgers: profiel.volgers,
    volgend: profiel.volgend,
  })
  const [avatarOk, setAvatarOk] = useState(true)

  useEffect(() => {
    if (!CONFIG.instagramFeedUrl) return
    let alive = true
    fetch(CONFIG.instagramFeedUrl)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json() })
      .then((data) => {
        if (!alive) return
        const list = (Array.isArray(data) ? data : data.posts || []).slice(0, 6)
        if (list.length) {
          setThumbs(list.map((p) => ({
            img: p?.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl,
            video: String(p.mediaType || '').toUpperCase() === 'VIDEO',
            permalink: p.permalink,
          })))
        }
        // Live tellers overnemen als de feed een profiel meestuurt
        const prof = data.profile || data.profileData
        if (prof) {
          setStats((s) => ({
            berichten: prof.mediaCount ?? s.berichten,
            volgers: prof.followersCount ?? s.volgers,
            volgend: prof.followsCount ?? s.volgend,
          }))
        }
      })
      .catch(() => {})
    return () => { alive = false }
  }, [])

  return (
    <section className="section section-alt insta-section" id="instagram">
      <span className="floaty floaty-1" data-parallax="0.25" aria-hidden="true"><IconBolt /></span>
      <span className="floaty floaty-2" data-parallax="0.16" aria-hidden="true"><IconInstagram /></span>

      <div className="container insta-layout">
        <div className="insta-copy" data-reveal="right">
          <p className="section-eyebrow">Instagram</p>
          <h2 className="section-title">Volg ons laatste werk</h2>
          <p className="section-lead">
            Elke klus leggen we vast. Volg <strong>@{CONFIG.instagram}</strong> op Instagram voor
            de nieuwste zonnepanelen, thuisbatterijen en laadpalen — recht uit de praktijk.
          </p>
          <a className="btn btn-primary btn-lg" href={instagramUrl} target="_blank" rel="noreferrer">
            <IconInstagram aria-hidden="true" /> Volg @{CONFIG.instagram}
          </a>
        </div>

        {/* Telefoon-mockup — nagebouwd Instagram-profiel */}
        <div className="phone-wrap" data-reveal="left">
          <div className="phone">
            <span className="phone-notch" aria-hidden="true" />
            <div className="phone-screen">
              <div className="ig-top">
                <span className="ig-back" aria-hidden="true">‹</span>
                <span className="ig-user">{CONFIG.instagram}</span>
                <span className="ig-dots" aria-hidden="true">⋯</span>
              </div>

              <div className="ig-profile">
                <div className="ig-avatar">
                  {avatarOk ? (
                    <img src="/media/logo.png" alt="bnelektra logo" onError={() => setAvatarOk(false)} />
                  ) : (
                    <IconBolt aria-hidden="true" />
                  )}
                </div>
                <div className="ig-stats">
                  <span><strong>{stats.berichten}</strong>berichten</span>
                  <span><strong>{stats.volgers}</strong>volgers</span>
                  <span><strong>{stats.volgend}</strong>volgend</span>
                </div>
              </div>

              <div className="ig-bio">
                <strong>{profiel.naam}</strong>
                {(profiel.bio || []).map((r) => <span key={r}>{r}</span>)}
              </div>

              <div className="ig-actions">
                <a className="ig-follow" href={instagramUrl} target="_blank" rel="noreferrer">Volg ons</a>
                <a className="ig-msg" href={instagramUrl} target="_blank" rel="noreferrer">Bericht</a>
              </div>

              {(profiel.highlights || []).length > 0 && (
                <div className="ig-highlights">
                  {profiel.highlights.map((h) => (
                    <div className="ig-highlight" key={h.label}>
                      <span className="ig-highlight-ring" aria-hidden="true">{h.emoji}</span>
                      <span className="ig-highlight-label">{h.label}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="ig-grid">
                {thumbs.map((t, i) => (
                  <a
                    key={t.img + i}
                    className="ig-cell"
                    href={t.permalink || instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Bekijk op Instagram"
                  >
                    <img src={t.img} alt="" loading="lazy" />
                    {t.video && <span className="ig-reel" aria-hidden="true">▶</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="phone-glow" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
