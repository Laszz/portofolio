import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ponytail: heading tiap section rise ngikutin scroll (reversibel, scrub),
// bahasa visual disamakan dengan rise teks project.
export default function useSectionReveals() {
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('main section h2').forEach((h) => {
        gsap.from(h, {
          y: 24,
          opacity: 0,
          ease: 'power3.out',
          scrollTrigger: { trigger: h, start: 'top 88%', end: 'top 60%', scrub: 1 },
        })
      })
    })
    return () => ctx.revert()
  }, [])
}
