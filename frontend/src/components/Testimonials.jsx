import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const items = [
  ['We toured the villa on a Thursday and signed by Monday. Every detail, from the floor plans to the neighbours, had already been checked for us.', 'Amara Okafor', 'Bought in Beverly Hills'],
  ['Isabella found a penthouse that never reached the public market. The whole process felt quiet, quick and entirely on our terms.', 'Daniel Brandt', 'Bought in Manhattan'],
  ['Moving three time zones for work was simple. The rental was furnished, staffed and ready the day we landed.', 'Mei Lin Tan', 'Rented in Singapore'],
  ['They treated our budget with respect and still showed us homes we would never have found alone.', 'Rafael Quintero', 'Bought in Marbella']
]

export default function Testimonials() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % items.length), 6500); return () => clearInterval(t) }, [])
  const [quote, name, line] = items[i]
  return (
    <div className="glass mx-auto max-w-3xl rounded-[2rem] p-8 text-center md:p-12">
      <div className="min-h-[190px]">
        <AnimatePresence mode="wait">
          <motion.figure key={i} initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }} transition={{ duration: 0.6 }}>
            <blockquote className="font-display text-xl leading-relaxed text-white md:text-2xl">“{quote}”</blockquote>
            <figcaption className="mt-6 text-sm text-silver/80"><span className="text-gold">{name}</span>, {line}</figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Testimonials">
        {items.map((_, k) => <button key={k} role="tab" aria-selected={k === i} aria-label={`Testimonial ${k + 1}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? 'w-8 bg-gold' : 'w-3 bg-white/25'}`} />)}
      </div>
    </div>
  )
}
