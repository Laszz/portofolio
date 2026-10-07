import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'
import './Navbar.css'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#about', label: t.nav.about },
    { href: '#work', label: t.nav.work },
    { href: '#experience', label: t.nav.experience },
    { href: '#certificates', label: t.nav.certificates },
    { href: '#contact', label: t.nav.contact },
  ]

  return (
    <header className="navbar">
      <nav aria-label="Navigasi utama" className="navbar-inner">
        <a href="#home" className="navbar-brand">{t.hero.name}</a>
        <ul className="navbar-links">
          {links.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <div className="navbar-controls">
          <div role="group" aria-label="Pilih bahasa" className="lang-switch">
            <button type="button" onClick={() => setLang('id')} aria-pressed={lang === 'id'} className={lang === 'id' ? 'is-active' : ''}>ID</button>
            <span aria-hidden="true">/</span>
            <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={lang === 'en' ? 'is-active' : ''}>EN</button>
          </div>
          <button type="button" onClick={toggle} aria-label={theme === 'dark' ? 'Ganti ke terang' : 'Ganti ke gelap'} className="icon-btn theme-btn">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? 'Tutup menu' : 'Buka menu'} className="icon-btn navbar-burger">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <nav aria-label="Navigasi seluler" className="navbar-mobile">
          <ul>
            {links.map((l) => (
              <li key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
