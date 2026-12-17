import { useEffect, useState } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { site } from '../config/site'

const ids = ['about', 'skills', 'services', 'portfolio', 'journey', 'faq', 'blog', 'contact']

export default function Navbar() {
  const { c, lang, theme, toggleLang, toggleTheme } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [])

  const tools = (
    <>
      <button onClick={toggleLang} aria-label={c.ui.lang} className="rounded-full border border-line px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-gold hover:text-gold">
        {lang === 'en' ? 'বাংলা' : 'EN'}
      </button>
      <button onClick={toggleTheme} aria-label={c.ui.theme} className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-gold hover:text-gold">
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </>
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? 'border-b border-line bg-bg/90 backdrop-blur' : ''}`}>
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <a href="/#" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <img src={site.logo} alt="" width="36" height="36" className="h-9 w-9" />
          <span className="font-display text-sm font-bold">{c.hero.name}</span>
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {ids.map((id) => (
            <li key={id}><a href={`/#${id}`} className="text-sm text-muted transition hover:text-gold">{c.nav[id]}</a></li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 lg:flex">{tools}</div>
        <div className="flex items-center gap-2 lg:hidden">
          {tools}
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? c.ui.close : c.ui.menu}
            className="grid h-9 w-9 place-items-center rounded-full border border-line">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap grid gap-1 pb-5 lg:hidden">
          {ids.map((id) => (
            <li key={id}><a href={`/#${id}`} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3 text-ink hover:bg-bg2">{c.nav[id]}</a></li>
          ))}
        </ul>
      )}
    </header>
  )
}
