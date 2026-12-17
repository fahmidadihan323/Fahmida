import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content'

const Ctx = createContext(null)
const read = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }
const write = (k, v) => { try { localStorage.setItem(k, v) } catch { /* storage unavailable */ } }

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => read('lang', 'en'))
  const [theme, setTheme] = useState(() => read('theme', 'dark'))

  useEffect(() => {
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en'
    write('lang', lang)
  }, [lang])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    write('theme', theme)
  }, [theme])

  const value = {
    lang, theme, c: content[lang],
    toggleLang: () => setLang((l) => (l === 'en' ? 'bn' : 'en')),
    toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useApp = () => useContext(Ctx)
