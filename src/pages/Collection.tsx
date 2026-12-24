import { createElement } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Markdown, { type Components } from 'react-markdown'
import { Scramble } from '../components/effects/Scramble'
import { Entries } from '../components/ui/Entries'
import { PhotoGrid } from '../components/ui/PhotoGrid'
import { projects } from '../content/library'

const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const
const markdownComponents: Components = Object.fromEntries(headings.map((tag) => {
  const render: NonNullable<Components[typeof tag]> = ({ node: _node, children, ...props }) =>
    createElement(tag, props, <Scramble>{children}</Scramble>)
  return [tag, render]
}))

export function Collection({ kind }: { kind: 'projects' | 'gallery' }) {
  return (
    <div className="wrap section collection">
      <h1><Scramble>{kind[0].toUpperCase() + kind.slice(1)}</Scramble></h1>
      {kind === 'gallery' ? <PhotoGrid /> : <Entries items={projects} />}
    </div>
  )
}

export function Detail() {
  const { slug } = useParams()
  const item = projects.find((entry) => entry.slug === slug)
  if (!item) return <NotFound />

  return (
    <article className="wrap section detail">
      <Link className="inline-link" to="/projects">
        <ArrowLeft />
        All projects
      </Link>
      <h1><Scramble>{item.title}</Scramble></h1>
      {item.logo && (
        <div className="entry-visual detail-logo">
          <img src={item.logo} alt={`${item.title} logo`} />
        </div>
      )}
      <Markdown components={markdownComponents}>{item.body}</Markdown>
    </article>
  )
}

export function NotFound() {
  return (
    <section className="wrap section">
      <h1><Scramble>404 / Page not found</Scramble></h1>
      <Link className="inline-link" to="/">
        <ArrowLeft />
        Back home
      </Link>
    </section>
  )
}
