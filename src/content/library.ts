import featherLogo from './feather.png'
import fireLogo from './fire.png'
import roboPineLogo from './robopine.png'
import pineappleChessLogo from './whiteking.png'

export interface Entry {
  slug: string
  title: string
  summary: string
  body: string
  art?: string
  logo?: string
}

const projectLogos = new Map([
  ['feather-gradient', featherLogo],
  ['nasa-hotspot-explorer', fireLogo],
  ['pineapple-chess', pineappleChessLogo],
  ['robopine', roboPineLogo],
])

function entries(files: Record<string, string>): Entry[] {
  return Object.entries(files)
    .map(([path, markdown]) => {
      const slug = path.split('/').pop()!.replace(/\.md$/, '')
      const sections = markdown.trim().split(/\r?\n\s*\r?\n/)
      const title = sections.shift()?.replace(/^# /, '')
      if (!title || !sections[0]) throw new Error('Add a heading and summary to ' + path)
      const body = sections.join('\n\n')
      const art = body.match(/^```ascii\r?\n([\s\S]*?)\r?\n```/m)?.[1]
      return { slug, title, summary: sections[0], art, body, logo: projectLogos.get(slug) }
    })
    .sort((a, b) => b.slug.localeCompare(a.slug))
}

export const projects = entries(
  import.meta.glob<string>('./projects/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
)

const photos = import.meta.glob<string>('./photos/*.{webp,jpg,jpeg,png,avif}', {
  import: 'default',
  eager: true,
})

export const gallery = Object.entries(photos).map(([file, src]) => {
  const name = file
    .split('/')
    .pop()!
    .replace(/\.[^.]+$/, '')
    .replaceAll('-', ' ')
  return { src, label: name[0].toUpperCase() + name.slice(1) }
})
