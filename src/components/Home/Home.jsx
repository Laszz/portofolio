import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import useTypewriter from '../../hooks/useTypewriter.js'
import './Home.css'

export default function Home() {
  const { t } = useLanguage()
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // ponytail: satu-satunya signature animation (A: scroll hero), transform/opacity only
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.25])
  const typed = useTypewriter(t.hero.role)

  return (
    <section id="home" aria-labelledby="hero-title" className="hero-section" ref={ref}>
      <motion.div style={reduce ? undefined : { y, opacity }} className="hero-inner">
        <h1 id="hero-title" className="hero-greeting">{t.hero.greeting}</h1>
        <p className="hero-typed" aria-hidden="true">
          <span>{typed}</span>
          <span className="caret" aria-hidden="true" />
        </p>
        <span className="sr-only">{t.hero.role}</span>
        <p className="hero-desc">{t.hero.description}</p>
        <div className="hero-cta">
          <a href="#work" className="btn-primary">{t.hero.ctaPrimary} <ArrowRight size={16} aria-hidden="true" /></a>
          {/* TODO: taruh file CV di public/cv.pdf */}
          <a href="/cv.pdf" download className="btn-secondary"><Download size={16} aria-hidden="true" /> {t.hero.cvLabel}</a>
        </div>
      </motion.div>
      <a href="#about" className="scroll-cue" aria-label={t.hero.scroll}>
        <span>{t.hero.scroll}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </a>
    </section>
  )
}
