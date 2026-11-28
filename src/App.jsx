import { useEffect } from 'react'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import About from './components/About/About.jsx'
import Certificates from './components/Certificates/Certificates.jsx'
import Contact from './components/Contact/Contact.jsx'
import Experience from './components/Experience/Experience.jsx'
import Footer from './components/Footer/Footer.jsx'
import Home from './components/Home/Home.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Projects from './components/Projects/Projects.jsx'
import Skills from './components/Skills/Skills.jsx'
import { LanguageProvider, useLanguage } from './context/LanguageContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import useSmoothAnchors from './hooks/useSmoothAnchors.js'
import useSectionReveals from './hooks/useSectionReveals.js'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Naufal N',
  jobTitle: 'Fullstack Developer',
  knowsAbout: ['React', 'JavaScript', 'Laravel', 'Tailwind CSS'],
}

// ponytail: teks ID vs EN beda panjang -> tinggi halaman berubah -> posisi
// trigger GSAP basi -> scrub mental (geter). Refresh tiap bahasa selesai ganti.
function ScrollRefresh() {
  const { lang, translating } = useLanguage()
  useEffect(() => {
    if (translating) return
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => ScrollTrigger.refresh()),
    )
    return () => cancelAnimationFrame(raf)
  }, [lang, translating])
  return null
}

function Shell() {
  useSmoothAnchors()
  useSectionReveals()
  return (
    <>
      <ScrollRefresh />
      <a href="#main" className="skip-link">Lewati ke konten</a>
      <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
        <Navbar />
        <main id="main">
          {/* pembatas sticky hero: hero hanya nempel selama wrapper ini terlihat */}
          <div className="intro-stack">
            <Home />
            <About />
          </div>
          <Projects />
          <Skills />
          <Experience />
          <Certificates />
          <Contact />
      </main>
      <Footer />
    </>
  )
}

// ponytail: di bawah prefers-reduced-motion, Lenis tidak menghaluskan wheel
// (native scroll); tanpa guard ini motion tetap jalan padahal diminta berhenti.
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  return (
    <ReactLenis
      root
      options={reduceMotion ? { autoRaf: true, smoothWheel: false } : { autoRaf: true, duration: 1.2 }}
    >
      <ThemeProvider>
        <LanguageProvider>
          <Shell />
        </LanguageProvider>
      </ThemeProvider>
    </ReactLenis>
  )
}
