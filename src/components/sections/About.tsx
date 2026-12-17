import { achievements, education } from '../../data/portfolio'
import { SectionTitle } from '../ui/SectionTitle'

export const About = () => {
  return (
    <section id="about" className="section">
      <SectionTitle jp="私について" title="About" />

      <div className="about-grid">
        <article className="panel about-story">
          <p>
            I like taking a vague idea and turning it into something that works end to end: the
            API, the data model, the screen someone actually taps. Most of my projects start
            on the backend and grow outwards.
          </p>
          <p>
            Lately that means AI agents. I'm interested in the unglamorous parts that make them
            useful: grounding answers in real data, knowing when to say "I don't know", and
            keeping tool calls safe.
          </p>
          <div className="about-edu">
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
            <p>{education.period}, CGPA {education.cgpa}</p>
          </div>
        </article>

        <article className="panel about-wins">
          <h3>Achievements</h3>
          <ul>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
