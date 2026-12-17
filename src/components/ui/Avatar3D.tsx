import { motion, useMotionValue, useTransform } from 'framer-motion'
import { useRef } from 'react'
import avatar from '../../assets/luffy.jpg'

export const Avatar3D = () => {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotX = useTransform(my, [-0.5, 0.5], [8, -8])
  const rotY = useTransform(mx, [-0.5, 0.5], [-8, 8])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <div
      className="av-scene"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => { mx.set(0); my.set(0) }}
    >
      <motion.img
        src={avatar}
        alt="Anime-style avatar in a straw hat"
        className="av-image"
        style={{ rotateX: rotX, rotateY: rotY }}
        draggable={false}
      />
    </div>
  )
}
