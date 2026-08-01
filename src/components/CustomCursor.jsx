import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)

  const ringX = useSpring(dotX, { stiffness: 220, damping: 26, mass: 0.5 })
  const ringY = useSpring(dotY, { stiffness: 220, damping: 26, mass: 0.5 })

  const [isPointer, setIsPointer] = useState(false)
  const [visible, setVisible] = useState(false)
  const [touch, setTouch] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(hover: none), (max-width: 768px)').matches) {
      setTouch(true)
      return
    }

    const move = (e) => {
      dotX.set(e.clientX)
      dotY.set(e.clientY)
      setVisible(true)

      const target = e.target
      setIsPointer(
        !!target.closest('a, button, [role="button"], input, textarea, .cursor-pointer')
      )
    }
    const leave = () => setVisible(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseleave', leave)
    }
  }, [dotX, dotY])

  if (touch) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-hidden="true">
      <motion.div
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible ? 1 : 0, scale: isPointer ? 0 : 1 }}
        transition={{ opacity: { duration: 0.2 }, scale: { duration: 0.2 } }}
        className="fixed top-0 left-0 h-2 w-2 rounded-full bg-gold"
      />
      <motion.div
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%', borderWidth: 1.5 }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isPointer ? 56 : 32,
          height: isPointer ? 56 : 32,
          borderColor: isPointer ? 'rgba(255,138,61,0.9)' : 'rgba(244,238,251,0.55)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border"
      />
    </div>
  )
}
