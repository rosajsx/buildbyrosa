'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LangToggle from './LangToggle'
import T from './T'
import { useLang } from '@/context/LangContext'
import { createLocalStore } from '@/lib/localStore'

type Theme = 'system' | 'light' | 'dark'
const CYCLE: Theme[] = ['system', 'light', 'dark']
const isTheme = (v: string | null): v is Theme => v === 'light' || v === 'dark'
const themeStore = createLocalStore<Theme>('theme', 'system', isTheme)
const ICONS: Record<Theme, string> = { system: '⊙', light: '☀︎', dark: '☽' }

function ThemeToggle() {
  const theme = themeStore.useValue()
  const { t } = useLang()

  const cycle = () => {
    const next = CYCLE[(CYCLE.indexOf(theme) + 1) % CYCLE.length]
    const html = document.documentElement
    html.classList.remove('light', 'dark')
    if (next !== 'system') html.classList.add(next)
    themeStore.set(next, next === 'system')
  }
  const label = `${t('theme_label')}: ${t(`theme_${theme}` as const)}`

  return (
    <button
      type="button"
      className="nav-toggle nav-toggle-icon"
      onClick={cycle}
      title={label}
      aria-label={label}
    >
      {ICONS[theme]}
    </button>
  )
}

export default function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { t } = useLang()
  const isHome = pathname === '/'
  const isPost = pathname.startsWith('/blog/')

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  // Section anchors only exist on the home page; everywhere else gets a back link.
  if (!isHome) {
    return (
      <header className="site-nav">
        <Link href="/" className="nav-logo">build by rosa</Link>
        <div className="nav-end">
          <ThemeToggle />
          <LangToggle />
          {isPost
            ? <Link href="/blog" className="nav-link"><T k="nav_back_blog" /></Link>
            : <Link href="/" className="nav-link"><T k="nav_back" /></Link>}
        </div>
      </header>
    )
  }

  return (
    <>
      <header className="site-nav">
        <Link href="/" className="nav-logo">build by rosa</Link>
        <nav aria-label={t('nav_main')}>
          <ul className="nav-links">
            <li><a href="#about" className="nav-link"><T k="nav_about" /></a></li>
            <li><a href="#projects" className="nav-link"><T k="nav_projects" /></a></li>
            <li><a href="#experience" className="nav-link"><T k="nav_experience" /></a></li>
            <li><a href="#stack" className="nav-link"><T k="nav_stack" /></a></li>
            <li><Link href="/blog" className="nav-link"><T k="nav_blog" /></Link></li>
          </ul>
        </nav>
        <div className="nav-end">
          <ThemeToggle />
          <LangToggle />
          <a href="#contact" className="nav-link nav-cta"><T k="nav_contact" /></a>
          <button
            type="button"
            className="nav-burger"
            onClick={() => setMobileOpen(true)}
            aria-label={t('nav_menu')}
            aria-expanded={mobileOpen}
          >
            <span /><span />
          </button>
        </div>
      </header>

      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`} aria-hidden={!mobileOpen}>
        <button type="button" className="mobile-close label" onClick={closeMobile}>
          <T k="nav_close" />
        </button>
        <a href="#about" onClick={closeMobile}><T k="nav_about" /></a>
        <a href="#projects" onClick={closeMobile}><T k="nav_projects" /></a>
        <a href="#experience" onClick={closeMobile}><T k="nav_experience" /></a>
        <a href="#stack" onClick={closeMobile}><T k="nav_stack" /></a>
        <Link href="/blog" onClick={closeMobile}><T k="nav_blog" /></Link>
        <a href="#contact" onClick={closeMobile}><T k="nav_contact" /></a>
      </div>
    </>
  )
}
