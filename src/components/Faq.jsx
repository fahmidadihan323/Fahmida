import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Section from './Section'

export default function Faq() {
  const { c } = useApp()
  const [open, setOpen] = useState(0)
  return (
    <Section id="faq" title={c.faq.title}>
      <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
        {c.faq.items.map(([q, a], i) => {
          const isOpen = open === i
          return (
            <div key={q}>
              <h3>
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} aria-controls={`faq-${i}`} id={`faq-btn-${i}`}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left font-display font-semibold transition hover:text-gold">
                  {q}
                  <ChevronDown size={18} className={`shrink-0 transition ${isOpen ? 'rotate-180 text-gold' : ''}`} aria-hidden="true" />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-btn-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="pb-5 leading-relaxed text-muted">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
