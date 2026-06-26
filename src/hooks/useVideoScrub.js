import { useEffect, useRef } from 'react'

/**
 * useVideoScrub — smooth, lerp-based scroll-to-video scrubbing.
 *
 * How it works:
 *  - A scroll listener updates a TARGET time (cheap, no DOM writes).
 *  - A continuous rAF loop lerps the CURRENT time toward the target
 *    each frame, then writes video.currentTime only when meaningful.
 *  - This decouples scroll events from video seeks, eliminating jitter.
 *
 * @param {number} scrollMultiplier  Viewport-heights of scroll = full video.
 * @param {number} lerpFactor        0–1. Lower = smoother but more lag. 0.08 is ideal.
 */
export function useVideoScrub(scrollMultiplier = 5, lerpFactor = 0.08) {
  const sectionRef = useRef(null)
  const videoRef   = useRef(null)
  const stickyRef  = useRef(null)

  // Mutable refs — avoid re-renders, safe to read inside rAF
  const targetTimeRef  = useRef(0)
  const currentTimeRef = useRef(0)
  const rafIdRef       = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const video   = videoRef.current
    if (!section || !video) return

    const progressBar = document.getElementById('hero-progress-bar')

    /* ── 1. Set section height so we get scroll range ─────────── */
    const setHeight = () => {
      section.style.height =
        `${window.innerHeight * scrollMultiplier + window.innerHeight}px`
    }

    if (video.readyState >= 1) setHeight()
    else video.addEventListener('loadedmetadata', setHeight, { once: true })

    /* ── 2. Compute target time from scroll position ───────────── */
    const updateTarget = () => {
      if (!video.duration) return

      const sectionTop  = section.getBoundingClientRect().top + window.scrollY
      const scrollStart = sectionTop
      const scrollEnd   = sectionTop + section.offsetHeight - window.innerHeight
      const scrolled    = Math.max(0, window.scrollY - scrollStart)
      const range       = Math.max(1, scrollEnd - scrollStart)
      const progress    = Math.min(1, Math.max(0, scrolled / range))

      targetTimeRef.current = progress * video.duration

      if (progressBar) {
        progressBar.style.width = `${progress * 100}%`
      }
    }

    /* ── 3. Continuous lerp loop ───────────────────────────────── */
    const tick = () => {
      rafIdRef.current = requestAnimationFrame(tick)

      const vid    = videoRef.current
      if (!vid || vid.duration === 0) return

      // Don't overwhelm the browser's video decoder! 
      // If it's currently busy seeking to a frame, wait for it to finish.
      if (vid.seeking) return

      const target  = targetTimeRef.current
      const current = vid.currentTime // read actual time, not a detached ref

      const delta = target - current

      // Stop if we are close enough to the target (prevents micro-stutters)
      if (Math.abs(delta) < 0.03) return

      // Move a fraction of the way toward the target
      const next = current + delta * lerpFactor
      
      vid.currentTime = next
    }

    /* ── 4. Wire everything up ─────────────────────────────────── */
    window.addEventListener('scroll', updateTarget, { passive: true })
    rafIdRef.current = requestAnimationFrame(tick)
    updateTarget() // seed initial state

    return () => {
      window.removeEventListener('scroll', updateTarget)
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current)
      if (section) section.style.height = ''
    }
  }, [scrollMultiplier, lerpFactor])

  return { sectionRef, videoRef, stickyRef }
}
