import { FaGithub } from 'react-icons/fa'
import { projects } from '../../data/portfolio'
import { SectionTitle } from '../ui/SectionTitle'

export const Projects = () => {
  return (
    <section id="projects" className="section">
      <SectionTitle jp="作品" title="Projects" />

      <div className="project-grid">
        {projects.map((project) => (
          <article
            key={project.title}
            className={project.featured ? 'panel project is-featured' : 'panel project'}
          >
            <div className="project-head">
              <h3>{project.title}</h3>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="project-link"
                aria-label={`${project.title} source code on GitHub`}
              >
                <FaGithub aria-hidden="true" /> Code
              </a>
            </div>
            <p className="project-stack">{project.stack.join(' / ')}</p>
            <ul>
              {project.summary.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
