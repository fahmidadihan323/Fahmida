import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, Palette, X, ZoomIn } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { categoryIds } from '../data/content'
import { projects } from '../data/projects'
import { site } from '../config/site'
import { activeSocialLinks } from '../config/socialLinks'
import Section from './Section'

function Thumb({ p, label, note, className = '' }) {
  return p.image ? (
    <img src={p.image} alt={`${p.title} (${label})`} loading="lazy" decoding="async" className={className} />
  ) : (
    <div className={`grid place-items-center bg-gradient-to-br from-bg to-bg2 text-center ${className}`} role="img" aria-label={`${p.title}. ${note}`}>
      <div className="px-4 text-muted"><Palette className="mx-auto mb-2 text-gold" size={28} aria-hidden="true" /><span className="text-xs">{note}</span></div>
    </div>
  )
}

function Modal({ p, c, onClose }) {
  const [zoom, setZoom] = useState(false)
  const closeRef = useRef(null)
  const label = c.portfolio.filters[p.category]
  useEffect(() => {
    closeRef.current?.focus()
    const k = (e) => { if (e.key === 'Escape') (zoom ? setZoom(false) : onClose()) }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [zoom, onClose])

  return (
    <motion.div className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <motion.div className="card max-h-[90vh] w-full max-w-3xl overflow-auto" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          {p.image ? (
            <button className="group relative block w-full" onClick={() => setZoom(true)} aria-label={c.portfolio.zoom}>
              <Thumb p={p} label={label} note={c.portfolio.placeholder} className="max-h-[55vh] w-full object-contain bg-bg" />
              <span className="absolute bottom-3 right-3 flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs text-white"><ZoomIn size={14} />{c.portfolio.zoom}</span>
            </button>
          ) : <Thumb p={p} label={label} note={c.portfolio.placeholder} className="aspect-video w-full" />}
          <button ref={closeRef} onClick={onClose} aria-label={c.ui.close} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/70 text-white"><X size={18} /></button>
        </div>
        <div className="p-6">
          <span className="text-xs font-medium text-gold">{label}</span>
          <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
          <p className="mt-3 text-muted">{p.description || c.portfolio.noDetails}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.link && <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={16} />{c.portfolio.open}</a>}
            <a href={site.driveFolder} target="_blank" rel="noopener noreferrer" className="btn-ghost">{c.portfolio.drive}</a>
          </div>
        </div>
      </motion.div>
      {zoom && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/95 p-4" onClick={(e) => { e.stopPropagation(); setZoom(false) }}>
          <button className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white" aria-label={c.portfolio.closeZoom}><X /></button>
          <img src={p.image} alt={p.title} className="max-h-full max-w-full object-contain" />
        </div>
      )}
    </motion.div>
  )
}

export default function Portfolio() {
  const { c } = useApp()
  const [filter, setFilter] = useState('all')
  const [active, setActive] = useState(null)
  const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const behance = activeSocialLinks.find((s) => s.id === 'behance')

  return (
    <Section id="portfolio" title={c.portfolio.title} sub={c.portfolio.sub}>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label={c.portfolio.title}>
        {categoryIds.map((id) => (
          <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}
            className={`rounded-full border px-4 py-2 text-sm transition ${filter === id ? 'border-gold bg-gold text-onGold' : 'border-line text-muted hover:border-gold hover:text-gold'}`}>
            {c.portfolio.filters[id]}
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.li layout key={p.id} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <button onClick={() => setActive(p)} className="card group block w-full overflow-hidden text-left transition hover:border-gold" aria-label={`${c.portfolio.view}: ${p.title}`}>
                <div className="overflow-hidden">
                  <Thumb p={p} label={c.portfolio.filters[p.category]} note={c.portfolio.placeholder} className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <span className="text-xs font-medium text-gold">{c.portfolio.filters[p.category]}</span>
                    <h3 className="font-display font-semibold">{p.title}</h3>
                  </div>
                  <span className="shrink-0 text-sm text-muted transition group-hover:text-gold">{c.portfolio.view}</span>
                </div>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {list.length === 0 && <p className="py-12 text-center text-muted">{c.portfolio.empty}</p>}

      <div className="mt-12 flex flex-wrap gap-3">
        <a href={site.driveFolder} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={16} />{c.portfolio.drive}</a>
        {behance && <a href={behance.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">{c.portfolio.behance}</a>}
      </div>
      <AnimatePresence>{active && <Modal key={active.id} p={active} c={c} onClose={() => setActive(null)} />}</AnimatePresence>
    </Section>
  )
}
