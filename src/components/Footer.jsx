import { Mail, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { site, whatsappLink } from '../config/site'
import SocialIcons from './SocialIcons'

export default function Footer() {
  const { c } = useApp()
  const f = c.footer
  const nav = ['about', 'skills', 'portfolio', 'faq', 'contact']
  return (
    <footer className="border-t border-line bg-bg2/60 py-14">
      <div className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <div className="flex items-center gap-3"><img src={site.logo} alt="" width="40" height="40" className="h-10 w-10" /><span className="font-display font-bold">{c.hero.name}</span></div>
          <p className="mt-3 text-gold">{c.hero.tagline}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{f.brand}</p>
          <SocialIcons className="mt-5" />
        </div>
        <nav aria-label={f.nav}>
          <h3 className="font-display font-semibold">{f.nav}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">{nav.map((id) => <li key={id}><a href={`/#${id}`} className="hover:text-gold">{c.nav[id]}</a></li>)}</ul>
        </nav>
        <div>
          <h3 className="font-display font-semibold">{f.services}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">{c.services.items.filter((i) => ['s1', 's2', 's4', 's5'].includes(i.id)).map((i) => <li key={i.id}><a href="/#services" className="hover:text-gold">{i.title}</a></li>)}</ul>
        </div>
        <div className="space-y-3 text-sm">
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-muted hover:text-gold"><Mail size={16} aria-hidden="true" />{site.email}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted hover:text-gold"><MessageCircle size={16} aria-hidden="true" />{site.whatsappDisplay}</a>
        </div>
      </div>
      <p className="wrap mt-10 border-t border-line pt-6 text-sm text-muted">© {new Date().getFullYear()} {site.name}. {f.rights}</p>
    </footer>
  )
}
