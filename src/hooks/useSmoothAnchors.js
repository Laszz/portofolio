import { useEffect } from 'react'
import { useLenis } from 'lenis/react'

// ponytail: anchor manual eksplisit — preventDefault matikan lompatan native,
// scrollTo Lenis yang menganimasikan. Opsi `anchors` bawaan tidak dipakai
// karena tidak preventDefault sehingga balapan dengan lompatan native.
export default function useSmoothAnchors() {
  const lenis = useLenis()

  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const a = e.target.closest('a[href^="#"]')
      if (!a || a.getAttribute('href').length < 2) return
      const el = document.querySelector(a.getAttribute('href'))
      if (!el) return
      e.preventDefault()
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
      if (lenis) lenis.scrollTo(el, { offset: -64, immediate: reduce })
      else el.scrollIntoView()
      el.setAttribute('tabindex', '-1')
      el.focus({ preventScroll: true })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [lenis])
}
