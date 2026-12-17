import { skillGroups } from '../../data/portfolio'
import { SectionTitle } from '../ui/SectionTitle'

export const Skills = () => {
  return (
    <section id="skills" className="section">
      <SectionTitle jp="技術" title="Skills" />

      <dl className="panel skills">
        {skillGroups.map((group) => (
          <div key={group.name} className="skill-row">
            <dt>{group.name}</dt>
            <dd>
              {group.skills.map((skill) => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
