import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { HiBars3, HiOutlineMoon, HiOutlineSun, HiXMark } from 'react-icons/hi2'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className={menuOpen ? 'site-header is-open' : 'site-header'}>
      <a href="#top" className="brand" aria-label="Ankit Bansal, back to top" onClick={() => setMenuOpen(false)}>
        <span className="seal" aria-hidden="true">AB</span>
        <span className="brand-name">Ankit Bansal</span>
      </a>

      <nav id="main-nav" aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeSection === item.id ? 'true' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button
        type="button"
        className="icon-btn theme-toggle"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        {theme === 'dark' ? <HiOutlineSun /> : <HiOutlineMoon />}
      </button>

      <button
        type="button"
        className="icon-btn menu-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="main-nav"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        {menuOpen ? <HiXMark /> : <HiBars3 />}
      </button>

      <motion.span className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  )
}
