import { useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Code } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Skills.css'

gsap.registerPlugin(ScrollTrigger)

function SkillIcon({ item }) {
  if (item.svg) {
    return (
      <span
        className="skill-svg"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: item.svg }}
      />
    )
  }
  if (!item.icon) return <Code size={28} aria-hidden="true" />
  // ponytail: warna brand apa adanya; cuma item `light: true` yang diputihkan di dark
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill={`#${item.icon.hex}`}
      aria-hidden="true"
      className={item.light ? 'skill-icon-invert' : ''}
    >
      <path d={item.icon.path} />
    </svg>
  )
}

export default function Skills() {
  const { t, skillGroups } = useLanguage()
  const [cat, setCat] = useState('all')
  // ponytail: 1 grid semua tile; grup cuma jadi sumber label filter
  const tiles = skillGroups
    .filter((g) => cat === 'all' || g.id === cat)
    .flatMap((g) => g.items)

  // ponytail: tile pop di tempat (scale + fade + stagger), scrub reversibel.
  // Sengaja tanpa travel-y: travel bikin tile numpuk divider grup bawahnya
  // di posisi scrub tengah (bug kemarin). Pop tidak keluar dari kotaknya.
  // Tanpa reduced-motion: tile tampil normal.
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      // ponytail: note ikut rise scrub seirama heading
      gsap.from('.skills-note', {
        y: 24,
        opacity: 0,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.skills-note', start: 'top 88%', end: 'top 65%', scrub: 1 },
      })
      gsap.from('.skill-tiles-all li', {
        opacity: 0,
        scale: 0.85,
        ease: 'power2.out',
        stagger: 0.04,
        scrollTrigger: { trigger: '.skill-tiles-all', start: 'top 85%', end: 'top 55%', scrub: 1 },
      })
    })
    return () => ctx.revert()
  }, [skillGroups])

  // ponytail: filter ubah tinggi section -> refresh trigger di bawahnya
  useLayoutEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => ScrollTrigger.refresh()))
    return () => cancelAnimationFrame(raf)
  }, [cat, skillGroups])

  // ponytail: crossfade tiap ganti filter. Di container (bebas scrub),
  // bukan di tile (_Rebutan_ dengan tween scrub) — alasan struktural.
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-tiles-all',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' },
      )
    })
    return () => ctx.revert()
  }, [cat])
  return (
    <section id="skills" aria-labelledby="skills-title" className="section skills-section">
      <h2 id="skills-title">{t.skills.heading}</h2>
      <p className="skills-note">{t.skills.note}</p>
      <div className="filter-pills" role="group" aria-label={t.skills.heading}>
        <button
          type="button"
          onClick={() => setCat('all')}
          aria-pressed={cat === 'all'}
          className={cat === 'all' ? 'is-active' : ''}
        >
          {t.skills.filterAll}
        </button>
        {skillGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setCat(g.id)}
            aria-pressed={cat === g.id}
            className={cat === g.id ? 'is-active' : ''}
          >
            {g.label}
          </button>
        ))}
      </div>
      <ul className="skill-tiles skill-tiles-all">
        {tiles.map((item) => (
          <li key={item.name}>
            <SkillIcon item={item} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
