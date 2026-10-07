import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const { t, experiences } = useLanguage()
  const ref = useRef(null)

  // ponytail: baris rise + stagger scrub, seirama teks project
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.exp-list li', {
        y: 32,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.exp-list', start: 'top 85%', end: 'top 50%', scrub: 1 },
      })
    }, ref)
    return () => ctx.revert()
  }, [experiences])

  return (
    <section id="experience" aria-labelledby="exp-title" className="section" ref={ref}>
      <h2 id="exp-title">{t.experience.heading}</h2>
      <ol className="exp-list">
        {experiences.map((e) => (
          <li key={e.id}>
            <p className="exp-year">{e.year}</p>
            <div>
              <h3>{e.role} — {e.org}</h3>
              <p>{e.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
