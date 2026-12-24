import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Scramble } from '../effects/Scramble'
import { profile } from '../../content/profile'
import { gallery } from '../../content/library'
import './Header.css'

const sections = ['About', 'Projects', 'Resume']

export function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])

  return (
    <header
      className="header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="frame header-inner">
        <Link to="/" className="brand" aria-label={profile.name + ' home'}>
          <span aria-hidden="true">&gt;_</span>{profile.name.toLowerCase()}
        </Link>
        <button
          className="menu"
          ref={toggle}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-controls="navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" className={open ? 'open' : ''} aria-label="Main navigation">
          {sections.map((section) => (
            <Link key={section} to={'/#' + section.toLowerCase()}>
              <Scramble>{section === 'Resume' ? 'Résumé' : section}</Scramble>
            </Link>
          ))}
          {gallery.length > 0 && <Link to="/gallery"><Scramble>Gallery</Scramble></Link>}
        </nav>
        <Link className="contact-link" to="#contact">
          <Scramble>Contact</Scramble> <ArrowUpRight />
        </Link>
      </div>
    </header>
  )
}
