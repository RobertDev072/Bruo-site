import { useEffect } from 'react'

// Eén hook voor alle "beweging" op de pagina:
//  1. Reveal-on-scroll (met richting-varianten + stagger)
//  2. Parallax voor [data-parallax] elementen
//  3. Scroll-voortgang als CSS-variabele --scroll (0 → 1)
export default function useMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cleanupFns = []

    // ---- 1. Reveal + stagger ----------------------------------
    const revealEls = document.querySelectorAll('[data-reveal]')

    // Stagger: kinderen binnen een [data-stagger] krijgen oplopende vertraging
    document.querySelectorAll('[data-stagger]').forEach((group) => {
      const step = Number(group.getAttribute('data-stagger')) || 90
      group.querySelectorAll('[data-reveal]').forEach((child, i) => {
        child.style.transitionDelay = `${i * step}ms`
      })
    })

    if (reduce || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('in'))
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in')
              io.unobserve(e.target)
            }
          })
        },
        { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
      )
      revealEls.forEach((el) => io.observe(el))
      // opruimen gebeurt onderaan
      cleanupFns.push(() => io.disconnect())
    }

    // ---- 2 + 3. Parallax + scroll-voortgang -------------------
    const parallaxEls = [...document.querySelectorAll('[data-parallax]')]
    const root = document.documentElement
    let ticking = false

    const onScrollFrame = () => {
      const h = root.scrollHeight - root.clientHeight
      const progress = h > 0 ? Math.min(1, root.scrollTop / h) : 0
      root.style.setProperty('--scroll', String(progress))

      if (!reduce) {
        const vh = window.innerHeight
        parallaxEls.forEach((el) => {
          const speed = Number(el.getAttribute('data-parallax')) || 0.15
          const rect = el.getBoundingClientRect()
          const offset = (rect.top + rect.height / 2 - vh / 2) * -speed
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
        })
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(onScrollFrame)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScrollFrame()

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cleanupFns.forEach((fn) => fn())
    }
    // eslint-disable-next-line
  }, [])
}
