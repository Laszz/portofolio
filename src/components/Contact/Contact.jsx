import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Mail, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const { t } = useLanguage()
  const ref = useRef(null)
  // ponytail: compose Gmail tab baru — tanpa aplikasi mail lokal
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${t.contact.email}`

  // ponytail: isi blok (di luar h2 — h2 sudah diurus hook global)
  // rise + stagger scrub, seirama teks project
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.contact-inner > p', {
        y: 36,
        opacity: 0,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact-inner', start: 'top 85%', end: 'top 45%', scrub: 1 },
      })
    }, ref)
    return () => ctx.revert()
  }, [t])

  return (
    <section id="contact" aria-labelledby="contact-title" className="contact-section" ref={ref}>
      <div className="contact-inner">
        <h2 id="contact-title">{t.contact.heading}</h2>
        <p>{t.contact.description}</p>
        <p className="contact-actions">
          <a href={gmail} target="_blank" rel="noopener noreferrer" className="btn-primary">
            <Mail size={16} aria-hidden="true" /> {t.contact.cta}
          </a>
          <a
            href={`https://wa.me/${t.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa"
          >
            <MessageCircle size={16} aria-hidden="true" /> {t.contact.whatsappCta}
          </a>
        </p>
      </div>
    </section>
  )
}
