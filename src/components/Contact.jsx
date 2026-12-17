import { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, MessageCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { content } from '../data/content'
import { site, whatsappLink } from '../config/site'
import Section from './Section'
import SocialIcons from './SocialIcons'

const empty = { name: '', email: '', subject: '', service: '', budget: '', message: '', company: '' } // company = honeypot
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export default function Contact() {
  const { c } = useApp()
  const t = c.contact
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error | unconfigured

  useEffect(() => {
    const h = (e) => setForm((f) => ({ ...f, service: e.detail }))
    window.addEventListener('select-service', h)
    return () => window.removeEventListener('select-service', h)
  }, [])

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: '' }) }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = t.v.name
    if (!emailOk(form.email.trim())) e.email = t.v.email
    if (form.subject.trim().length < 3) e.subject = t.v.subject
    if (!form.service) e.service = t.v.service
    if (form.message.trim().length < 10) e.message = t.v.message
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) return
    if (form.company) return // bot
    if (!site.formEndpoint) { setStatus('unconfigured'); return }
    setStatus('loading')
    const svc = content.en.services.items.find((s) => s.id === form.service)?.title || 'Other'
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, _subject: form.subject, service: svc, budget: form.budget, message: form.message })
      })
      if (!res.ok) throw new Error('bad status')
      setStatus('success'); setForm(empty)
    } catch { setStatus('error') }
  }

  const Field = ({ id, label, children, optional }) => (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}{optional ? '' : <span className="text-gold" aria-hidden="true"> *</span>}</label>
      {children}
      {errors[id] && <p id={`${id}-err`} className="mt-1 text-sm text-red-400" role="alert">{errors[id]}</p>}
    </div>
  )
  const a11y = (id) => ({ id, 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-err` : undefined })

  return (
    <Section id="contact" title={t.title} sub={t.sub}>
      <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
        <div className="space-y-5">
          <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-gold"><Mail className="text-gold" size={20} aria-hidden="true" />{site.email}</a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-gold"><MessageCircle className="text-gold" size={20} aria-hidden="true" />{site.whatsappDisplay}</a>
          <p className="flex items-center gap-3"><MapPin className="text-gold" size={20} aria-hidden="true" /><span><span className="sr-only">{t.locationT}: </span>{site.location}</span></p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href={`mailto:${site.email}`} className="btn-ghost"><Mail size={16} />{t.emailMe}</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle size={16} />{t.whatsapp}</a>
          </div>
          <SocialIcons className="pt-2" />
        </div>

        <form onSubmit={submit} noValidate className="card space-y-5 p-6 md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label={t.name}><input {...a11y('name')} className="field" value={form.name} onChange={set('name')} autoComplete="name" /></Field>
            <Field id="email" label={t.email}><input {...a11y('email')} type="email" className="field" value={form.email} onChange={set('email')} autoComplete="email" /></Field>
          </div>
          <Field id="subject" label={t.subject}><input {...a11y('subject')} className="field" value={form.subject} onChange={set('subject')} /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="service" label={t.service}>
              <select {...a11y('service')} className="field" value={form.service} onChange={set('service')}>
                <option value="">{t.choose}</option>
                {c.services.items.filter((i) => !site.hiddenServices.includes(i.id)).map((i) => <option key={i.id} value={i.id}>{i.title}</option>)}
                <option value="other">{t.other}</option>
              </select>
            </Field>
            <Field id="budget" label={t.budget} optional><input {...a11y('budget')} className="field" value={form.budget} onChange={set('budget')} /></Field>
          </div>
          <Field id="message" label={t.message}><textarea {...a11y('message')} rows="5" className="field resize-y" value={form.message} onChange={set('message')} /></Field>
          <input type="text" name="company" value={form.company} onChange={set('company')} tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />

          <button type="submit" disabled={status === 'loading'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
            {status === 'loading' ? <><Loader2 size={16} className="animate-spin" />{t.sending}</> : t.send}
          </button>

          <div aria-live="polite">
            {status === 'success' && <p className="flex items-start gap-2 text-sm text-green-500"><CheckCircle2 size={18} className="mt-0.5 shrink-0" />{t.success}</p>}
            {status === 'error' && <p className="flex items-start gap-2 text-sm text-red-400"><AlertCircle size={18} className="mt-0.5 shrink-0" />{t.error}</p>}
            {status === 'unconfigured' && <p className="flex items-start gap-2 text-sm text-red-400"><AlertCircle size={18} className="mt-0.5 shrink-0" />{t.unconfigured}</p>}
          </div>
        </form>
      </div>
    </Section>
  )
}
