import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const springConfig = { damping: 30, stiffness: 320, mass: 0.6 }

export function InteractiveCursor() {
  const enabledRef = useRef(false)
  const [enabled, setEnabled] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const ringX = useSpring(cursorX, springConfig)
  const ringY = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    enabledRef.current = true
    setEnabled(true)

    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`)
    }

    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handleMove)
      enabledRef.current = false
      setEnabled(false)
    }
  }, [cursorX, cursorY])

  if (!enabled || !enabledRef.current) {
    return null
  }

  return (
    <>
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="pointer-events-none fixed left-0 top-0 z-[120] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-frost mix-blend-difference"
      />
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="pointer-events-none fixed left-0 top-0 z-[119] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cobalt/70"
      />
    </>
  )
}
