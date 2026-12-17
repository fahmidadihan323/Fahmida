import { GraduationCap, Award, Target, Download, Briefcase } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { site } from '../config/site'
import Section from './Section'
import Reveal from './Reveal'

export default function About() {
  const { c } = useApp()
  const a = c.about
  const items = [[Briefcase, a.journeyT, a.journey], [Target, a.goalT, a.goal], [GraduationCap, a.eduT, a.edu], [Award, a.trainT, a.train]]
  return (
    <Section id="about" title={a.title} alt>
      <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
        <Reveal>
          <p className="font-display text-2xl font-semibold leading-snug">{a.lead}</p>
          <h3 className="mt-8 font-display font-semibold text-gold">{a.philT}</h3>
          <p className="mt-2 leading-relaxed text-muted">{a.phil}</p>
          {site.cvFile && <a href={site.cvFile} download className="btn-primary mt-8"><Download size={16} />{a.cv}</a>}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.06}>
              <div className="card h-full p-6">
                <Icon size={20} className="text-gold" aria-hidden="true" />
                <h3 className="mt-3 font-display font-semibold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
