import { motion } from 'framer-motion'

/** Premium intro: a gold skyline draws itself, then the wordmark settles. */
export default function Loader() {
  const line = { hidden: { pathLength: 0, opacity: 0 }, show: (i) => ({ pathLength: 1, opacity: 1, transition: { duration: 1.1, delay: i * 0.12, ease: 'easeInOut' } }) }
  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.7 } }} role="status" aria-label="Loading">
      <svg width="190" height="110" viewBox="0 0 190 110" fill="none" stroke="#D6B77A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {['M10 100H180', 'M24 100V56L62 40V100', 'M62 100V22L104 10V100', 'M104 100V44L146 32V100', 'M146 100V64L172 56V100', 'M74 40H92M74 58H92M74 76H92'].map((d, i) => (
          <motion.path key={i} d={d} variants={line} custom={i} initial="hidden" animate="show" />
        ))}
      </svg>
      <motion.div className="mt-6 font-display text-2xl tracking-[0.5em] text-white"
        initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.9, duration: 0.7 } }}>LUXORA</motion.div>
      <div className="mt-6 h-px w-40 overflow-hidden bg-white/10">
        <motion.div className="h-full bg-gold" initial={{ x: '-100%' }} animate={{ x: '0%', transition: { duration: 1.6, ease: 'easeInOut' } }} />
      </div>
    </motion.div>
  )
}
