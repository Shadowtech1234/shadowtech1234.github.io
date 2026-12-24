import type { RefObject } from 'react'
import { ArrowDown, ArrowDownRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Scramble } from '../../components/effects/Scramble'
import { profile } from '../../content/profile'
import './hero.css'

export function Hero({ copy }: { copy: RefObject<HTMLDivElement | null> }) {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-copy" ref={copy}>
        <div className="prompt"><span aria-hidden="true">&gt;_</span> Hello, I’m</div>
        <h1><Scramble>{profile.name}</Scramble><span className="hero-period" aria-hidden="true">.</span></h1>
        <p>{profile.intro}</p>
        <div className="hero-actions">
          <Link to="/#projects" className="button primary">
            View projects <ArrowDownRight />
          </Link>
          <Link to="/#resume" className="button">
            <FileText /> Résumé
          </Link>
        </div>
      </div>
      <div className="hero-edge frame">
        <Link to="/#about" className="scroll-link">Scroll down <ArrowDown /></Link>
      </div>
    </section>
  )
}
