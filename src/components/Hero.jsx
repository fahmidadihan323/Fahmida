import { motion } from 'framer-motion'
import { useApp } from '../context/AppContext'
import { site } from '../config/site'
import { whatsappLink } from '../config/site'
import SocialIcons from './SocialIcons'

export default function Hero() {
  const { c } = useApp()
  const h = c.hero
  return (
    <section id="home" className="relative overflow-hidden pb-20 pt-28 md:pb-28 md:pt-36">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.15fr_.85fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.9 }}>
          <p className="text-sm font-medium text-gold">{h.since}</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.05] md:text-7xl">{h.name}</h1>
          <p className="mt-4 font-display text-xl font-semibold md:text-2xl">{h.title}</p>
          <p className="mt-2 text-lg text-gold">{h.tagline}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{h.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/#portfolio" className="btn-primary">{h.cta1}</a>
            <a href="/#contact" className="btn-ghost">{h.cta2}</a>
          </div>
          <SocialIcons className="mt-8" />
        </motion.div>

        <motion.div className="relative mx-auto w-full max-w-sm" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 1 }}>
          <div className="absolute -right-4 -top-4 h-full w-full rounded-t-[999px] rounded-b-3xl border border-gold" aria-hidden="true" />
          <img src={site.profileImage} alt={h.photoAlt} width="1254" height="1254" fetchPriority="high"
            className="relative aspect-[4/5] w-full rounded-t-[999px] rounded-b-3xl bg-bg2 object-cover object-top" />
        </motion.div>
      </div>
    </section>
  )
}
