import { useLanguage } from '../../context/LanguageContext.jsx'
import './About.css'

export default function About() {
  const { t } = useLanguage()
  return (
    <section id="about" aria-labelledby="about-title" className="about-card">
      <div className="section">
        <h2 id="about-title">{t.about.heading}</h2>
        <div className="about-body">
          {t.about.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
