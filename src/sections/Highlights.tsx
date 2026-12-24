import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Scramble } from '../components/effects/Scramble'
import { type Milestone, milestones, profile } from '../content/profile'

function Groups({ groups }: { groups: Record<string, Milestone[]> }) {
  return Object.entries(groups).map(([category, entries]) => entries.length > 0 && (
    <div className="group" key={category}>
      <h3><Scramble>{category}</Scramble></h3>
      {entries.map(({ title, date, description, links }) => (
        <article key={title}>
          <strong><Scramble>{title}</Scramble></strong> {date && <small>{date}</small>}
          <p>{description}</p>
          {links?.map((link) => (
            <Link className="inline-link" key={link.url} to={link.url}>
              {link.label} <ArrowUpRight />
            </Link>
          ))}
        </article>
      ))}
    </div>
  ))
}

export function Resume() {
  return (
    <section className="section" id="resume">
      <div className="section-heading">
        <h2><Scramble>Résumé</Scramble></h2>
        {profile.resumeUrl && (
          <a className="inline-link" href={profile.resumeUrl}>View PDF <ArrowUpRight /></a>
        )}
      </div>
      <Groups groups={milestones} />
      {profile.skills.length > 0 && (
        <div className="group">
          <h3><Scramble>Skills &amp; tools</Scramble></h3>
          <ul className="skills">
            {profile.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      )}
    </section>
  )
}
