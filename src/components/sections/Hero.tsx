import { motion } from 'framer-motion'
import { HiArrowDown, HiArrowDownTray } from 'react-icons/hi2'
import { experience, profile } from '../../data/portfolio'
import { Avatar3D } from '../ui/Avatar3D'

const ease: [number, number, number, number] = [0.215, 0.61, 0.355, 1]
const current = experience.find((item) => item.current)

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
})

export const Hero = () => {
  return (
    <section id="top" className="hero">
      <div className="panel hero-copy">
        <p className="hero-jp" aria-hidden="true">アンキット・バンサル</p>

        <motion.h1 {...rise(0.1)}>
          <span>Ankit</span>
          <span>Bansal</span>
        </motion.h1>

        <motion.p className="hero-title" {...rise(0.25)}>
          {profile.title}
        </motion.p>
        <motion.p className="hero-sub" {...rise(0.35)}>
          {profile.subtitle}
        </motion.p>

        {current && (
          <motion.p className="hero-now" {...rise(0.45)}>
            <span className="now-dot" aria-hidden="true" />
            Now {current.role} at {current.company}
          </motion.p>
        )}

        <motion.div className="hero-actions" {...rise(0.55)}>
          <a href="#projects" className="btn btn-primary">
            See projects <HiArrowDown aria-hidden="true" />
          </a>
          <a
            href={profile.resumePath}
            download="Ankit-Bansal-Resume.pdf"
            className="btn btn-accent"
          >
            Download resume <HiArrowDownTray aria-hidden="true" />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Get in touch
          </a>
        </motion.div>
      </div>

      <motion.div
        className="panel hero-art"
        initial={{ clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
        animate={{ clipPath: 'polygon(12% 0, 100% 0, 100% 100%, 0 100%)' }}
        transition={{ duration: 0.9, ease }}
      >
        <motion.div
          className="speedlines"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
        />
        <Avatar3D />
      </motion.div>
    </section>
  )
}
