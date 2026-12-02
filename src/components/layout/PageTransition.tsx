import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.main
      id="main"
      tabIndex={-1}
      className="relative outline-none"
      initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, y: -8, filter: 'blur(4px)', transition: { duration: 0.3, ease: [0.4, 0, 1, 1] } }}
    >
      {children}
    </motion.main>
  )
}
