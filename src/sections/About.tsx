import { profile } from '../content/profile'
import { Scramble } from '../components/effects/Scramble'

export function About() {
  return (
    <section className="section about" id="about">
      <h2><Scramble>About me</Scramble></h2>
      <div>
        <p>{profile.about}</p>
        {profile.now && <p className="now"><strong>Now</strong> {profile.now}</p>}
      </div>
    </section>
  )
}
