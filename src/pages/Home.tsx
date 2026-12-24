import type { RefObject } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Scramble } from '../components/effects/Scramble'
import { StillContours } from '../components/effects/StillContours'
import { useTopography } from '../components/effects/useTopography'
import { Entries } from '../components/ui/Entries'
import { PhotoGrid } from '../components/ui/PhotoGrid'
import { gallery, projects } from '../content/library'
import { About } from '../sections/About'
import { Hero } from '../sections/Hero/Hero'
import { Resume } from '../sections/Highlights'

function SectionHeading({ title, to }: { title: string; to: string }) {
  return (
    <div className="section-heading">
      <h2><Scramble>{title}</Scramble></h2>
      <Link className="inline-link" to={'/' + to}>
        All {to} <ArrowUpRight />
      </Link>
    </div>
  )
}

export function Home({ page }: { page: RefObject<HTMLDivElement | null> }) {
  const { copy, live } = useTopography(page)

  return (
    <>
      {!live && <StillContours />}
      <Hero copy={copy} />
      <div className="content">
        <div className="wrap">
          <About />
          <section className="section" id="projects">
            <SectionHeading title="Projects" to="projects" />
            <Entries items={projects.slice(0, 3)} />
          </section>
          <Resume />
          {gallery.length > 0 && (
            <section className="section" id="gallery">
              <SectionHeading title="Photos" to="gallery" />
              <PhotoGrid preview />
            </section>
          )}
        </div>
      </div>
    </>
  )
}
