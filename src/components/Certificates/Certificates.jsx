import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Certificates.css'

gsap.registerPlugin(ScrollTrigger)

export default function Certificates() {
  const { t, certificates } = useLanguage()
  const ref = useRef(null)
  const [year, setYear] = useState('all')
  // ponytail: urut terlama -> terbaru; stabil (setahun ikut urutan data).
  // Sort di render biar nambah data baru nggak perlu mikir urutan file.
  const ordered = [...certificates].sort((a, b) => a.year.localeCompare(b.year))
  const years = ['all', ...new Set(ordered.map((c) => c.year))]
  const shown = year === 'all' ? ordered : ordered.filter((c) => c.year === year)

  // ponytail: baris rise + stagger scrub, seirama teks project
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.cert-list li', {
        y: 32,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.cert-list', start: 'top 85%', end: 'top 50%', scrub: 1 },
      })
    }, ref)
    return () => ctx.revert()
  }, [certificates])

  // ponytail: filter ubah tinggi list -> refresh trigger di bawahnya
  useLayoutEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()))
    return () => cancelAnimationFrame(raf)
  }, [year, certificates])

  return (
    <section id="certificates" aria-labelledby="cert-title" className="section" ref={ref}>
      <h2 id="cert-title">{t.certificates.heading}</h2>
      <div className="filter-pills" role="group" aria-label={t.certificates.heading}>
        {years.map((y) => (
          <button
            key={y}
            type="button"
            onClick={() => setYear(y)}
            aria-pressed={year === y}
            className={year === y ? 'is-active' : ''}
          >
            {y === 'all' ? t.certificates.filterAll : y}
          </button>
        ))}
      </div>
      <ol className="cert-list">
        {shown.map((c) => (
          <li key={c.id}>
            <p className="cert-year">{c.year}</p>
            <div>
              <h3>{c.title}</h3>
              <p>{c.issuer} · <a href={c.url} target="_blank" rel="noopener noreferrer">{t.certificates.view} <ArrowUpRight size={14} aria-hidden="true" /></a></p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
