import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { site } from '../config/site'

export default function NotFound() {
  const { c } = useApp()
  useEffect(() => {
    document.title = `404 | ${site.name}`
    const m = document.createElement('meta')
    m.name = 'robots'; m.content = 'noindex'
    document.head.appendChild(m)
    return () => { document.head.removeChild(m); document.title = 'Fahmida Begum | Professional Graphic Designer & Digital Marketer' }
  }, [])
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <img src={site.logo} alt="" width="64" height="64" className="mx-auto mb-6 h-16 w-16" />
        <p className="font-display text-7xl font-extrabold text-gold">404</p>
        <h1 className="mt-3 font-display text-2xl font-bold">{c.nf.title}</h1>
        <p className="mt-2 text-muted">{c.nf.text}</p>
        <Link to="/" className="btn-primary mt-8">{c.nf.back}</Link>
      </div>
    </main>
  )
}
