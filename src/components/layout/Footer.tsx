import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Scramble } from '../effects/Scramble'
import { profile } from '../../content/profile'

export function Footer() {
  return (
    <footer id="contact">
      <div className="wrap section">
        <h2><Scramble>Contact</Scramble></h2>
        {profile.links.length ? (
          <div className="contact-links">
            {profile.links.map((link) => (
              <a className="inline-link" key={link.url} href={link.url}>
                {link.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        ) : (
          <p>Contact links coming soon.</p>
        )}
        <div className="sign-off">
          <Link className="brand" to="/"><span aria-hidden="true">&gt;_</span>{profile.name.toLowerCase()}</Link>
          <Link className="inline-link" to="#top">
            Back to top <ArrowUp />
          </Link>
        </div>
      </div>
    </footer>
  )
}
