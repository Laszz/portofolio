import { useEffect, useState } from 'react'

// ponytail: typewriter tanpa dependency — ketik, jeda, hapus, jeda, loop.
// Reduced motion: langsung teks penuh. Ganti teks (pindah bahasa) = mulai ulang.
export default function useTypewriter(text, { typeSpeed = 75, deleteSpeed = 35, holdType = 1500, holdEmpty = 400 } = {}) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const [output, setOutput] = useState('')

  useEffect(() => {
    if (reduce) return
    let i = 0
    let dir = 1
    let timer = 0
    const tick = () => {
      i += dir
      setOutput(text.slice(0, i))
      if (dir > 0 && i >= text.length) {
        dir = -1
        timer = setTimeout(tick, holdType)
      } else if (dir < 0 && i <= 0) {
        dir = 1
        timer = setTimeout(tick, holdEmpty)
      } else {
        timer = setTimeout(tick, dir > 0 ? typeSpeed : deleteSpeed)
      }
    }
    timer = setTimeout(tick, 500)
    return () => clearTimeout(timer)
  }, [text, reduce, typeSpeed, deleteSpeed, holdType, holdEmpty])

  return reduce ? text : output
}
