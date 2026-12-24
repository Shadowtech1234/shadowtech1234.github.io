import { useEffect, useRef, useState, type RefObject } from 'react'
import type { BackgroundHandle } from 'asciify-engine/backgrounds'

export function useTopography(host: RefObject<HTMLDivElement | null>) {
  const copy = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(motion.matches)
    motion.addEventListener('change', sync)
    return () => motion.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    if (reduced || typeof WebGL2RenderingContext === 'undefined') return
    const page = host.current!
    const intro = copy.current!
    let disposed = false
    let scene: BackgroundHandle | undefined
    let rects: DOMRect[] = []
    const measure = () => {
      rects = [intro.getBoundingClientRect()]
    }
    const resize = new ResizeObserver(measure)
    resize.observe(page)
    resize.observe(intro)
    window.addEventListener('scroll', measure, { passive: true })

    async function mount() {
      const { background, topographic } = await import('asciify-engine/backgrounds')
      if (disposed) return
      measure()
      const colors = getComputedStyle(page)
      const palette = ['--contour-low', '--contour-mid', '--accent', '--accent-hover']
        .map((token) => colors.getPropertyValue(token).trim())
      scene = background(page, {
        preset: topographic,
        palette,
        finish: 'plain',
        mark: 'glyph',
        charset: ' .:-=+*#',
        cellSize: 13,
        brightness: -0.08,
        contrast: 1.08,
        clear: () => rects,
        clearPadding: 0,
        clearSoftness: 42,
        clearStrength: 0.3,
        hover: 'trail',
        hoverOptions: { radius: 0.16, strength: 0.32 },
        click: 'ring',
        clickOptions: { strength: 1.4 },
        speed: 0.75,
        opacity: 1,
        cpuFallback: false,
      })
      if (!scene.field) return
      await scene.field.ready
      if (!disposed) setLive(true)
    }

    void mount().catch((error) => {
      if (disposed) return
      scene?.destroy()
      scene = undefined
      console.warn('Using still ASCII contours.', error)
    })
    return () => {
      disposed = true
      resize.disconnect()
      window.removeEventListener('scroll', measure)
      scene?.destroy()
      setLive(false)
    }
  }, [host, reduced])

  return { copy, live }
}
