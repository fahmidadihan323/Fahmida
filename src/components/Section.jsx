import Reveal from './Reveal'
export default function Section({ id, title, sub, alt, children }) {
  return (
    <section id={id} className={`py-20 md:py-28 ${alt ? 'bg-bg2/60' : ''}`}>
      <div className="wrap">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
          <span className="mt-4 block h-0.5 w-12 bg-gold" aria-hidden="true" />
          {sub && <p className="mt-4 text-muted">{sub}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
