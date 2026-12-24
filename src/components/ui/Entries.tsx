import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Scramble } from '../effects/Scramble'
import type { Entry } from '../../content/library'

export function Entries({ items }: { items: Entry[] }) {
  if (!items.length) return <p>No entries yet.</p>

  return (
    <div className="projects-list">
      {items.map((item) => (
        <Link className="entry" key={item.slug} to={`/projects/${item.slug}`}>
          {item.logo ? (
            <div className="entry-visual">
              <img src={item.logo} alt="" loading="lazy" />
            </div>
          ) : (
            <pre className="entry-visual" aria-hidden="true">{item.art ?? '< / >'}</pre>
          )}
          <div className="entry-caption">
            <h3>
              <Scramble>{item.title}</Scramble> <ArrowUpRight aria-hidden="true" />
            </h3>
            <p>{item.summary}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}
