'use client'

import { useEffect, useRef, useState } from 'react'
import T from './T'

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const easeInOut = (n: number) => (n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2)

/**
 * The wrapper is taller than the viewport; scrolling through it zooms the
 * headline, opens the circular panel over it and then fades in the copy.
 * With reduced motion the CSS lays both out as plain stacked screens.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const travel = rect.height - window.innerHeight
      const p = travel > 0 ? clamp(-rect.top / travel) : 0

      const zoom = clamp(p / 0.6)
      el.style.setProperty('--hero-scale', String(1 + zoom * zoom * zoom * 26))
      el.style.setProperty('--hero-title-o', String(1 - clamp((p - 0.45) / 0.2)))
      el.style.setProperty('--hero-r', `${easeInOut(clamp((p - 0.22) / 0.45)) * 78}%`)
      el.style.setProperty('--hero-copy-o', String(clamp((p - 0.68) / 0.14)))
      el.style.setProperty('--hero-foot-o', String(1 - clamp(p / 0.08)))
      setOpen(p > 0.72)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section className="hero" ref={ref}>
      <div className="hero-sticky">
        <h1 className="hero-title">
          <span className="hero-line"><T k="hero_l1" /></span>{' '}
          <span className="hero-line"><T k="hero_l2" /></span>{' '}
          <span className="hero-line hero-line-sm"><T k="hero_l3" /></span>
        </h1>

        <div className="hero-foot label">
          <span className="hero-scroll">
            <span className="hero-scroll-line" />
            <T k="hero_scroll" />
          </span>
          <span>© 2026</span>
        </div>

        <div className="hero-panel" data-open={open}>
          <div className="hero-panel-inner">
            <p className="hero-desc"><T k="hero_desc" /></p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-solid" tabIndex={open ? 0 : -1}><T k="hero_cta_contact" /></a>
              <a href="#projects" className="btn" tabIndex={open ? 0 : -1}><T k="hero_cta_projects" /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
