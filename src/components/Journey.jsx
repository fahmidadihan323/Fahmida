import { Briefcase, GraduationCap, Award } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Section from './Section'
import Reveal from './Reveal'

export default function Journey() {
  const { c } = useApp()
  const j = c.journey
  const rows = [
    { icon: Briefcase, group: j.expT, title: j.exp, meta: j.expWhen },
    { icon: GraduationCap, group: j.eduT, title: j.edu1 },
    { icon: GraduationCap, group: j.eduT, title: j.edu2, meta: j.edu2d },
    { icon: Award, group: j.trainT, title: j.train, meta: j.trainOrg }
  ]
  return (
    <Section id="journey" title={j.title} alt>
      <ol className="relative ml-4 max-w-2xl border-l border-line">
        {rows.map((r, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <li className="relative pb-10 pl-8 last:pb-0">
              <span className="absolute -left-[17px] top-0 grid h-8 w-8 place-items-center rounded-full border border-gold bg-bg"><r.icon size={15} className="text-gold" aria-hidden="true" /></span>
              <p className="text-xs font-medium text-gold">{r.group}</p>
              <h3 className="mt-1 font-display text-lg font-semibold">{r.title}</h3>
              {r.meta && <p className="text-sm text-muted">{r.meta}</p>}
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
