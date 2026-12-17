import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function ScrollTop() {
  const { c } = useApp()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on)
  }, [])
  if (!show) return null
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={c.ui.top}
      className="fixed bottom-5 right-5 z-40 grid h-11 w-11 place-items-center rounded-full bg-gold text-onGold shadow-lg transition hover:brightness-110">
      <ArrowUp size={18} />
    </button>
  )
}
