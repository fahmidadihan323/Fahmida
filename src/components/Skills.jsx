import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { skillBars } from '../data/content'
import Section from './Section'

const otherTools = ['VS Code', 'GitHub', 'WordPress']

export default function Skills() {
  const { c } = useApp()
  const s = c.skills
  return (
    <Section id="skills" title={s.title} sub={s.sub}>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-6">
          {skillBars.map(([name, pct]) => (
            <div key={name}>
              <div className="mb-2 flex justify-between text-sm font-medium"><span>{name}</span><span className="text-gold">{pct}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-label={name} aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
                <motion.div className="h-full rounded-full bg-gold" initial={{ width: 0 }} whileInView={{ width: `${pct}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: 'easeOut' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="font-display font-semibold">{s.expertiseT}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.expertise.map((e) => <li key={e} className="rounded-full border border-line px-4 py-2 text-sm">{e}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold">{s.toolsT}</h3>
            <p className="mt-1 text-sm text-muted">{s.toolsNote}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {otherTools.map((e) => <li key={e} className="rounded-full border border-purple/50 px-4 py-2 text-sm">{e}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
