'use client'

import { useLang } from '@/context/LangContext'

export default function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <button
      type="button"
      className="nav-toggle"
      onClick={() => setLang(lang === 'pt' ? 'en' : 'pt')}
      aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para português'}
    >
      <span className={lang === 'pt' ? 'active' : ''}>PT</span>
      <span> / </span>
      <span className={lang === 'en' ? 'active' : ''}>EN</span>
    </button>
  )
}
