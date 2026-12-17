import { useApp } from '../context/AppContext'
import { serviceIcons } from '../data/content'
import { site } from '../config/site'
import Section from './Section'
import Reveal from './Reveal'

export default function Services() {
  const { c } = useApp()
  const s = c.services
  const items = s.items.filter((i) => !site.hiddenServices.includes(i.id))
  const pick = (id) => window.dispatchEvent(new CustomEvent('select-service', { detail: id }))
  return (
    <Section id="services" title={s.title} sub={s.sub} alt>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const Icon = serviceIcons[it.id]
          return (
            <Reveal key={it.id} delay={(i % 3) * 0.05}>
              <article className="card group flex h-full flex-col p-6 transition hover:border-gold">
                <Icon size={24} className="text-gold" aria-hidden="true" />
                <h3 className="mt-4 font-display text-lg font-semibold">{it.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{it.desc}</p>
                <a href="/#contact" onClick={() => pick(it.id)} className="mt-5 text-sm font-semibold text-gold underline-offset-4 hover:underline">{s.cta}</a>
              </article>
            </Reveal>
          )
        })}
      </div>
      <div className="mt-16 grid gap-12 md:grid-cols-2">
        <Reveal>
          <h3 className="font-display text-xl font-semibold">{s.clientsT}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">{s.clients.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2 text-sm">{x}</li>)}</ul>
        </Reveal>
        <Reveal>
          <h3 className="font-display text-xl font-semibold">{s.whyT}</h3>
          <dl className="mt-4 space-y-3">
            {s.why.map(([t, d]) => (<div key={t}><dt className="font-semibold text-gold">{t}</dt><dd className="text-sm text-muted">{d}</dd></div>))}
          </dl>
        </Reveal>
      </div>
    </Section>
  )
}
