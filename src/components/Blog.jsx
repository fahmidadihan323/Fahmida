import { useApp } from '../context/AppContext'
import Section from './Section'
import Reveal from './Reveal'

// Replace the topics with real articles later (add a posts array and links).
export default function Blog() {
  const { c } = useApp()
  const b = c.blog
  return (
    <Section id="blog" title={b.title} sub={b.sub} alt>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {b.topics.map((t, i) => (
          <Reveal key={t} delay={(i % 3) * 0.05}>
            <article className="card h-full border-dashed p-6">
              <span className="rounded-full border border-purple/50 px-3 py-1 text-xs text-muted">{b.sample}</span>
              <h3 className="mt-4 font-display text-lg font-semibold">{t}</h3>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
