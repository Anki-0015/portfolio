import { experience } from '../../data/portfolio'
import { SectionTitle } from '../ui/SectionTitle'

export const Experience = () => {
  return (
    <section id="experience" className="section">
      <SectionTitle jp="経歴" title="Experience" />

      <ol className="timeline">
        {experience.map((item) => (
          <li key={item.company + item.role} className={item.current ? 'tl-item is-current' : 'tl-item'}>
            <p className="tl-when">{item.period}</p>
            <span className="tl-node" aria-hidden="true" />
            <article className="panel tl-panel">
              <h3>{item.role}</h3>
              <p className="tl-company">
                {item.company}
                {item.current && <span className="tl-badge">Current</span>}
              </p>
              <ul>
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </section>
  )
}
