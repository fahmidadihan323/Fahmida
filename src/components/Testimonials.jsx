import { Quote } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { testimonials } from '../data/projects'
import Section from './Section'

// Hidden until real, verified testimonials are added in src/data/projects.js
export default function Testimonials() {
  const { c } = useApp()
  if (!testimonials.length) return null
  return (
    <Section id="testimonials" title={c.testimonials.title} alt>
      <div className="grid gap-5 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name} className="card p-6">
            <Quote className="text-gold" size={20} aria-hidden="true" />
            <blockquote className="mt-3 text-muted">{t.text}</blockquote>
            <figcaption className="mt-4 font-semibold">{t.name}{t.role && <span className="font-normal text-muted">, {t.role}</span>}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
