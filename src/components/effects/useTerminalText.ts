import { useLayoutEffect, type RefObject } from 'react'
import '../../styles/terminal.css'

const targets = 'h1,h2,h3,h4,h5,h6,p,li,a:not(.entry),.prompt,.group article > strong,.group article > small'
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const heroTitle = '.hero h1'
const openingStages = ['.header', '.hero .prompt', heroTitle]
const openingPause = 1000
const openingBlinkInterval = 200

function startTyping(root: HTMLElement) {
  if (!CSS.highlights || typeof IntersectionObserver === 'undefined') return () => {}

  const title = root.querySelector(heroTitle)
  const hidden = new Highlight()
  const caret = new Highlight()
  const waitingCaret = new Highlight()
  CSS.highlights.set('terminal-untyped', hidden)
  CSS.highlights.set('terminal-caret', caret)
  CSS.highlights.set('terminal-waiting-caret', waitingCaret)

  const blocks = new Map<HTMLElement, {
    tail: Range
    cursor: Range
    start?: number
    length: number
    nodes: Text[]
    stage: number
    openingStart?: number
  }>()
  let frame = 0
  let openingStage = 0

  function reveal(block: HTMLElement) {
    const line = blocks.get(block)
    if (!line) return
    hidden.delete(line.tail)
    caret.delete(line.cursor)
    waitingCaret.delete(line.cursor)
    blocks.delete(block)
    observer.unobserve(block)
    if (block === title) block.removeAttribute('data-typing')
  }

  function type(now: number) {
    let running = false
    // Only visible text can hold up the sequence, so a closed mobile menu never blocks the greeting.
    let nextStage = openingStages.length
    for (const line of blocks.values()) {
      if (line.start !== undefined && line.stage >= openingStage) nextStage = Math.min(nextStage, line.stage)
    }
    if (nextStage < openingStages.length) openingStage = nextStage

    for (const [block, line] of blocks) {
      if (line.start === undefined) continue
      const opening = line.stage >= 0
      if (line.stage > openingStage) {
        running = true
        continue
      }
      if (opening) line.openingStart ??= now
      const elapsed = Math.max(0, now - (line.openingStart ?? line.start))
      if (opening && elapsed < openingPause) {
        if (Math.floor(elapsed / openingBlinkInterval) % 2 === 0) waitingCaret.add(line.cursor)
        else waitingCaret.delete(line.cursor)
        running = true
        continue
      }
      waitingCaret.delete(line.cursor)
      const duration = Math.min(500, 100 + line.length * 5) * (opening ? 1.2 : 1)
      const typingTime = elapsed - (opening ? openingPause : 0)
      let index = Math.floor(typingTime / duration * line.length)
      if (index >= line.length) {
        reveal(block)
        continue
      }
      running = true
      for (const node of line.nodes) {
        if (index < node.length) {
          // Keep surrogate pairs together when the caret passes emoji or other astral characters.
          const char = node.data.charCodeAt(index)
          if (index > 0 && char >= 0xdc00 && char <= 0xdfff) index--
          const width = node.data.codePointAt(index)! > 0xffff ? 2 : 1
          line.tail.setStart(node, index)
          line.cursor.setStart(node, index)
          line.cursor.setEnd(node, index + width)
          caret.add(line.cursor)
          break
        }
        index -= node.length
      }
    }
    frame = running ? requestAnimationFrame(type) : 0
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const block = entry.target as HTMLElement
      const line = blocks.get(block)
      if (!line) continue
      line.start = performance.now()
      observer.unobserve(block)
      if (!frame) frame = requestAnimationFrame(type)
    }
  })

  for (const block of root.querySelectorAll<HTMLElement>(targets)) {
    if (block.parentElement?.closest(targets)) continue
    const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT)
    const nodes: Text[] = []
    let length = 0
    for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
      if (!node.length) continue
      nodes.push(node)
      length += node.length
    }
    if (!length) continue
    const tail = document.createRange()
    tail.selectNodeContents(block)
    const cursor = document.createRange()
    cursor.setStart(nodes[0], 0)
    cursor.setEnd(nodes[0], nodes[0].data.codePointAt(0)! > 0xffff ? 2 : 1)
    hidden.add(tail)
    const stage = openingStages.findIndex((selector) => block.closest(selector))
    blocks.set(block, { tail, cursor, length, nodes, stage })
    if (block === title) block.setAttribute('data-typing', '')
    observer.observe(block)
  }

  // Give links and scrambled titles their full text before interacting with them.
  function revealTarget(event: Event) {
    const target = event.target as Element
    if (event.type === 'pointerover' && !target.closest('a,.scramble')) return
    let block = target.closest<HTMLElement>(targets)
    while (block) {
      if (block === title && event.type === 'pointerover' && block.hasAttribute('data-typing')) return
      reveal(block)
      block = block.parentElement?.closest<HTMLElement>(targets) ?? null
    }
  }
  root.addEventListener('focusin', revealTarget)
  root.addEventListener('pointerover', revealTarget)

  return () => {
    root.removeEventListener('focusin', revealTarget)
    root.removeEventListener('pointerover', revealTarget)
    observer.disconnect()
    cancelAnimationFrame(frame)
    title?.removeAttribute('data-typing')
    CSS.highlights.delete('terminal-untyped')
    CSS.highlights.delete('terminal-caret')
    CSS.highlights.delete('terminal-waiting-caret')
  }
}

function startScrambling(root: HTMLElement) {
  let active: HTMLElement | undefined
  let frame = 0

  function reset() {
    cancelAnimationFrame(frame)
    active?.removeAttribute('data-scramble')
    active = undefined
  }

  function scramble(event: PointerEvent | FocusEvent) {
    const target = event.target as Element
    const trigger = target.closest(targets + ',.entry')
    if (!trigger || trigger.matches(heroTitle + '[data-typing]')) return
    if ('pointerType' in event) {
      if (event.pointerType === 'touch' || trigger.contains(event.relatedTarget as Node)) return
    } else if (!target.matches(':focus-visible')) {
      return
    }
    const title = trigger.querySelector<HTMLElement>('.scramble')
    if (!title || active === title) return
    const letters = Array.from(title.textContent)
    const start = performance.now()
    let lastPaint = -Infinity
    reset()
    active = title

    const decode = (now: number) => {
      const progress = Math.max(0, now - start) / 350
      if (progress >= 1) {
        reset()
        return
      }
      if (now - lastPaint >= 30) {
        const revealed = Math.floor(progress * letters.length)
        title.dataset.scramble = letters.map((letter, index) => (
          index < revealed || !/[\p{L}\p{N}]/u.test(letter)
            ? letter
            : glyphs[Math.floor(Math.random() * glyphs.length)]
        )).join('')
        lastPaint = now
      }
      frame = requestAnimationFrame(decode)
    }
    decode(start)
  }

  root.addEventListener('pointerover', scramble)
  root.addEventListener('focusin', scramble)
  return () => {
    root.removeEventListener('pointerover', scramble)
    root.removeEventListener('focusin', scramble)
    reset()
  }
}

export function useTerminalText(ref: RefObject<HTMLDivElement | null>, pathname: string) {
  useLayoutEffect(() => {
    const root = ref.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let cleanup = () => {}
    const sync = () => {
      cleanup()
      if (motion.matches) return
      const stopTyping = startTyping(root)
      const stopScramble = startScrambling(root)
      cleanup = () => {
        stopTyping()
        stopScramble()
      }
    }
    sync()
    motion.addEventListener('change', sync)
    return () => {
      motion.removeEventListener('change', sync)
      cleanup()
    }
  }, [ref, pathname])
}
