import { HiOutlineMoon, HiOutlineSun } from 'react-icons/hi2'
import type { SectionId } from '../../hooks/useActiveSection'

type HeaderProps = {
  theme: 'dark' | 'light'
  onToggleTheme: () => void
  activeSection: SectionId | null
}

const navItems: { id: SectionId; label: string }[] = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const Header = ({ theme, onToggleTheme, activeSection }: HeaderProps) => {
  return (
    <header className="site-header">
      <a href="#top" className="brand" aria-label="Ankit Bansal, back to top">
        <span className="seal" aria-hidden="true">AB</span>
        <span className="brand-name">Ankit Bansal</span>
      </a>

      <nav aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'true' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {theme === 'dark' ? <HiOutlineSun /> : <HiOutlineMoon />}
      </button>
    </header>
  )
}
