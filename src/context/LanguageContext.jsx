/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../data/content.js'
import { certificates } from '../data/certificates.js'
import { experiences } from '../data/experience.js'
import { projects } from '../data/projects.js'
import { skillGroups } from '../data/skills.js'
import { translateDocument } from '../lib/translate.js'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'portfolio-lang'

// ponytail: sumber tunggal (ID). EN = hasil translate otomatis + cache.
const sourceDoc = { content, projects, skillGroups, experiences, certificates }

function getInitial() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'id' || saved === 'en') return saved
  } catch (e) {
    void e
  }
  return navigator.language?.startsWith('en') ? 'en' : 'id'
}

function hashStr(s) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0
  return String(h)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitial)
  const [enState, setEnState] = useState({ key: null, doc: null })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch (e) {
      void e
    }
  }, [lang])

  // ponytail: hash sumber ikut jadi kunci — edit file data saat dev
  // otomatis menerjemahkan ulang, tidak nyangkut di hasil lama
  const sourceHash = hashStr(JSON.stringify(sourceDoc))

  useEffect(() => {
    if (enState.key === sourceHash) return
    let alive = true
    let timer = 0
    const run = () => {
      translateDocument(sourceDoc).then((doc) => {
        if (alive) setEnState({ key: sourceHash, doc })
      })
    }
    // ponytail: mode EN langsung gas; mode ID pemanasan diam-diam 2.5 detik
    // setelah load biar klik EN nanti instan (no-op kalau cache sudah ada)
    if (lang === 'en') run()
    else timer = setTimeout(run, 2500)
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [lang, sourceHash, enState.key])

  const doc = lang === 'en' ? enState.doc ?? sourceDoc : sourceDoc
  const translating = lang === 'en' && enState.key !== sourceHash

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        translating,
        t: doc.content,
        projects: doc.projects,
        skillGroups: doc.skillGroups,
        experiences: doc.experiences,
        certificates: doc.certificates,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

// ponytail: komponen tidak boleh memutuskan bahasa sendiri
export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage outside LanguageProvider')
  return ctx
}
