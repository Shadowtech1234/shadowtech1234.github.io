// Text only, so reduced motion and slow or unavailable WebGL need no image or render loop.
const glyphs = '    .:-=+*#'
const contours = Array.from({ length: 100 }, (_, row) => {
  const y = row / 8
  return Array.from({ length: 240 }, (_, column) => {
    const x = column / 15
    const elevation = Math.sin(x + Math.cos(y)) + Math.cos(y + Math.sin(2 * x) * 0.45)
    const tone = Math.abs(Math.sin(2.4 * elevation + 0.4 * Math.sin(x + y)))
    return glyphs[Math.round(tone ** 3 * (glyphs.length - 1))]
  }).join('')
}).join('\n')

export function StillContours() {
  return <pre aria-hidden="true" className="still">{contours}</pre>
}
