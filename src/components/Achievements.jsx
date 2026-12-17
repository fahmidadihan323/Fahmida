import { useEffect, useState } from 'react'
import { Upload } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { site } from '../config/site'
import Section from './Section'

export default function Achievements() {
  const { c } = useApp()
  const a = c.achievements
  const [preview, setPreview] = useState('')
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])
  const src = site.certificateImage || preview
  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (f && f.type.startsWith('image/')) setPreview(URL.createObjectURL(f))
  }
  return (
    <Section id="achievements" title={a.title} sub={a.sub}>
      <div className="card mx-auto max-w-2xl overflow-hidden">
        {src ? (
          <img src={src} alt={a.alt} loading="lazy" className="w-full bg-bg object-contain" />
        ) : (
          <label className="grid min-h-[260px] cursor-pointer place-items-center p-8 text-center transition hover:bg-bg">
            <span>
              <Upload className="mx-auto mb-3 text-gold" aria-hidden="true" />
              <span className="block font-semibold">{a.upload}</span>
              <span className="mx-auto mt-2 block max-w-sm text-sm text-muted">{a.hint}</span>
            </span>
            <input type="file" accept="image/*" onChange={onFile} className="sr-only" />
          </label>
        )}
      </div>
    </Section>
  )
}
