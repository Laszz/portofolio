import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function Projects() {
  const { t, projects } = useLanguage()
  const listRef = useRef(null)

  // ponytail: reveal project versi nendang — tirai visual di-scrub ngikutin
  // scroll (start 85% -> selesai 35%), teks rise + stagger sekali main.
  // Tanpa reduced-motion: konten tampil normal, tanpa JS-hide.
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.work-item').forEach((item, idx) => {
        const visual = item.querySelector('.work-visual')
        const text = item.querySelector('.work-text')
        // ponytail: item ganjil visual di kanan -> tirai dari kanan,
        // item genap visual di kiri -> tirai dari kiri
        const fromRight = idx % 2 === 0
        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: fromRight ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'none',
              scrollTrigger: { trigger: item, start: 'top 85%', end: 'top 35%', scrub: 1 },
            },
          )
        }
        if (text) {
          gsap.from(text.children, {
            y: 40,
            opacity: 0,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: item, start: 'top 80%', end: 'top 45%', scrub: 1 },
          })
        }
      })
    }, listRef)
    return () => ctx.revert()
  }, [projects])

  return (
    <section id="work" aria-labelledby="work-title" className="section work-section">
      <h2 id="work-title">{t.work.heading}</h2>
      <div className="work-list" ref={listRef}>
        {projects.map((p, i) => (
          <article key={p.id} aria-labelledby={`${p.id}-title`} className={p.wide ? 'work-item work-wide' : 'work-item'}>
            <div className="work-text">
              <p className="work-no" aria-hidden="true">{p.no}</p>
              <h3 id={`${p.id}-title`}>{p.title}</h3>
              <p>{p.description}</p>
              <p className="work-meta">{p.tech.join(' · ')} · {p.year}</p>
              <p className="work-links">
                <a href={p.demo} target="_blank" rel="noopener noreferrer">{t.project.demo} <ArrowUpRight size={14} aria-hidden="true" /></a>
                <a href={p.source} target="_blank" rel="noopener noreferrer">{t.project.source}</a>
              </p>
            </div>
            {!p.wide && (
              <div className="work-visual" aria-hidden="true">
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" />
                ) : (
                  <span>{String(i + 1).padStart(2, '0')}</span>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
