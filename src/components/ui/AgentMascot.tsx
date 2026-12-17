import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

type Mood = 'idle' | 'working' | 'happy' | 'poked' | 'dizzy'

type AgentMascotProps = {
  busy: boolean
  onPoke: () => void
}

const SFX = ['ドン!', 'やあ!', 'ポン!', 'よし!']
const GOLD = '#f0c55a'
const INK = '#161a2e'
const SHELL = '#f4f5fb'

export const AgentMascot = ({ busy, onPoke }: AgentMascotProps) => {
  const reduceMotion = useReducedMotion()
  const svgRef = useRef<SVGSVGElement>(null)
  const pokes = useRef<number[]>([])

  const [reaction, setReaction] = useState<Mood | null>(null)
  const [blink, setBlink] = useState(false)
  const [sfx, setSfx] = useState<{ id: number; text: string } | null>(null)
  const [hinted, setHinted] = useState(false)
  const [prevBusy, setPrevBusy] = useState(busy)

  // A quick happy face whenever a run finishes (state adjusted during render, not in an effect).
  if (busy !== prevBusy) {
    setPrevBusy(busy)
    if (prevBusy && !busy) setReaction((r) => r ?? 'happy')
  }

  const lookX = useMotionValue(0)
  const lookY = useMotionValue(0)
  const eyeX = useSpring(lookX, { stiffness: 260, damping: 22 })
  const eyeY = useSpring(lookY, { stiffness: 260, damping: 22 })

  const mood: Mood = reaction ?? (busy ? 'working' : 'idle')

  // Eyes follow the pointer anywhere on the page.
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const box = svgRef.current?.getBoundingClientRect()
      if (!box) return
      const dx = event.clientX - (box.left + box.width / 2)
      const dy = event.clientY - (box.top + box.height * 0.45)
      const dist = Math.hypot(dx, dy) || 1
      const reach = Math.min(1, dist / 260)
      lookX.set((dx / dist) * 6 * reach)
      lookY.set((dy / dist) * 5 * reach)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [lookX, lookY])

  // Blink every few seconds.
  useEffect(() => {
    if (reduceMotion) return
    let timer: number
    const schedule = () => {
      timer = window.setTimeout(() => {
        setBlink(true)
        window.setTimeout(() => setBlink(false), 130)
        schedule()
      }, 2800 + Math.random() * 2600)
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [reduceMotion])

  useEffect(() => {
    if (!reaction) return
    const duration = { dizzy: 2200, happy: 1600, poked: 650, idle: 0, working: 0 }[reaction]
    const timer = window.setTimeout(() => setReaction(null), duration)
    return () => window.clearTimeout(timer)
  }, [reaction])

  const poke = () => {
    setHinted(true)
    const now = Date.now()
    pokes.current = [...pokes.current.filter((t) => now - t < 1600), now]

    // Too many pokes in a row makes it dizzy instead of asking another question.
    if (pokes.current.length >= 4) {
      pokes.current = []
      setReaction('dizzy')
      setSfx({ id: now, text: 'ぐるぐる…' })
      return
    }

    setReaction('poked')
    setSfx({ id: now, text: SFX[Math.floor(Math.random() * SFX.length)] })
    onPoke()
  }

  const workingLook = mood === 'working'

  return (
    <div className="mascot">
      <motion.button
        type="button"
        className="mascot-btn"
        onClick={poke}
        aria-label="Poke the agent to ask it the next question"
        animate={
          reduceMotion
            ? undefined
            : mood === 'poked'
              ? { y: [0, -26, 0], rotate: [0, -6, 0] }
              : mood === 'dizzy'
                ? { rotate: [0, -10, 10, -6, 6, 0] }
                : mood === 'working'
                  ? { y: [0, -4, 0] }
                  : { y: 0, rotate: 0 }
        }
        transition={
          mood === 'working'
            ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' }
            : { duration: mood === 'dizzy' ? 1.1 : 0.5, ease: 'easeOut' }
        }
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      >
        <svg ref={svgRef} viewBox="0 0 200 200" className="mascot-svg" aria-hidden="true">
          <ellipse cx="100" cy="190" rx="44" ry="6" fill="rgba(0,0,0,0.45)" />

          {/* antenna */}
          <line x1="100" y1="44" x2="100" y2="20" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="44" x2="100" y2="20" stroke={SHELL} strokeWidth="2" strokeLinecap="round" />
          <motion.circle
            cx="100"
            cy="15"
            r="9"
            fill={mood === 'working' ? '#ff5a6e' : GOLD}
            stroke={INK}
            strokeWidth="3.5"
            animate={mood === 'working' && !reduceMotion ? { scale: [1, 1.25, 1] } : { scale: 1 }}
            transition={{ duration: 0.7, repeat: mood === 'working' ? Infinity : 0 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          />

          {/* body */}
          <ellipse cx="57" cy="156" rx="10" ry="14" fill={SHELL} stroke={INK} strokeWidth="4" />
          <ellipse cx="143" cy="156" rx="10" ry="14" fill={SHELL} stroke={INK} strokeWidth="4" />
          <rect x="62" y="132" width="76" height="52" rx="24" fill={SHELL} stroke={INK} strokeWidth="4" />
          <rect x="86" y="146" width="28" height="22" rx="5" fill="#cf3447" transform="rotate(-4 100 157)" />
          <text x="100" y="162" textAnchor="middle" className="mascot-chest" transform="rotate(-4 100 157)">AB</text>

          {/* head */}
          <rect x="22" y="76" width="18" height="40" rx="9" fill={GOLD} stroke={INK} strokeWidth="4" />
          <rect x="160" y="76" width="18" height="40" rx="9" fill={GOLD} stroke={INK} strokeWidth="4" />
          <rect x="32" y="40" width="136" height="104" rx="46" fill={SHELL} stroke={INK} strokeWidth="4" />
          <path d="M52 58 Q70 46 92 47" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect x="50" y="62" width="100" height="66" rx="28" fill={INK} />

          {/* cheeks */}
          <ellipse cx="66" cy="112" rx="8" ry="4.5" fill="#ff8fab" opacity={mood === 'poked' || mood === 'happy' ? 0.95 : 0.6} />
          <ellipse cx="134" cy="112" rx="8" ry="4.5" fill="#ff8fab" opacity={mood === 'poked' || mood === 'happy' ? 0.95 : 0.6} />

          {/* eyes */}
          {(mood === 'idle' || mood === 'working') && (
            <motion.g style={{ x: workingLook ? 4 : eyeX, y: workingLook ? -5 : eyeY }}>
              <motion.g
                animate={{ scaleY: blink ? 0.1 : 1 }}
                transition={{ duration: 0.08 }}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              >
                {[80, 120].map((cx) => (
                  <g key={cx}>
                    <ellipse cx={cx} cy="92" rx="10" ry="13" fill={GOLD} />
                    <ellipse cx={cx} cy="96" rx="6" ry="7" fill="#c98f1c" />
                    <circle cx={cx - 3.5} cy="86" r="4" fill="#fff" />
                    <circle cx={cx + 3.5} cy="99" r="1.8" fill="#fff" />
                  </g>
                ))}
              </motion.g>
            </motion.g>
          )}

          {mood === 'happy' && (
            <g stroke={GOLD} strokeWidth="5" strokeLinecap="round" fill="none">
              <path d="M70 96 Q80 82 90 96" />
              <path d="M110 96 Q120 82 130 96" />
            </g>
          )}

          {mood === 'poked' && (
            <g stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
              <path d="M72 84 L88 92 L72 100" />
              <path d="M128 84 L112 92 L128 100" />
            </g>
          )}

          {mood === 'dizzy' && (
            <g stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" fill="none">
              {[80, 120].map((cx) => (
                <path key={cx} d={`M${cx} 92 m-2 0 a2 2 0 1 1 4 0 a5 5 0 1 1 -9 0 a8 8 0 1 1 15 2`} />
              ))}
            </g>
          )}

          {/* mouth */}
          {mood === 'poked' ? (
            <ellipse cx="100" cy="115" rx="6" ry="5" fill={GOLD} />
          ) : mood === 'dizzy' ? (
            <path d="M88 116 q4 -4 8 0 t8 0 t8 0" stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" />
          ) : mood === 'working' ? (
            <path d="M95 115 H105" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
          ) : (
            <path d="M92 112 Q100 120 108 112" stroke={GOLD} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          )}
        </svg>
      </motion.button>

      <AnimatePresence>
        {sfx && (
          <motion.span
            key={sfx.id}
            className="mascot-sfx"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4, rotate: -18 }}
            animate={{ opacity: 1, scale: 1, rotate: -10 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            onAnimationComplete={() => window.setTimeout(() => setSfx((s) => (s?.id === sfx.id ? null : s)), 500)}
          >
            {sfx.text}
          </motion.span>
        )}
      </AnimatePresence>

      {!hinted && <span className="mascot-hint" aria-hidden="true">Tap me</span>}
    </div>
  )
}
