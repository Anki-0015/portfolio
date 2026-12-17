import { profile } from '../../data/portfolio'

export const Footer = () => {
  return (
    <footer className="site-footer">
      <p>© {new Date().getFullYear()} Ankit Bansal</p>
      <p className="footer-links">
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.resumePath} download="Ankit-Bansal-Resume.pdf">Resume</a>
        <a href="#top">Back to top</a>
      </p>
    </footer>
  )
}
