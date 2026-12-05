import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'
import { BedDouble, Bath, Maximize, MapPin, Heart } from 'lucide-react'
import { imgUrl } from '../services/api'
import { price } from '../services/format'
import { useAuth } from '../context/AuthContext'
import { Pill } from './ui'

/** Property card with a pointer-driven 3D tilt and a moving gloss highlight. Tilt is skipped on touch screens. */
export default function PropertyCard({ p }) {
  const { user, wish, toggleWishlist } = useAuth()
  const nav = useNavigate()
  const [broken, setBroken] = useState(false)
  const mx = useMotionValue(0.5), my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 160, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 160, damping: 18 })
  const gx = useTransform(mx, [0, 1], [0, 100]), gy = useTransform(my, [0, 1], [0, 100])
  const gloss = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.16), transparent 55%)`
  const canTilt = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

  const move = (e) => { if (!canTilt) return; const r = e.currentTarget.getBoundingClientRect(); mx.set((e.clientX - r.left) / r.width); my.set((e.clientY - r.top) / r.height) }
  const leave = () => { mx.set(0.5); my.set(0.5) }
  const liked = wish.has(p.id)
  const cover = p.images?.[0]?.url

  return (
    <motion.article onMouseMove={move} onMouseLeave={leave} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className="glass group relative overflow-hidden rounded-3xl">
      <Link to={`/properties/${p.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-panel">
          {cover && !broken ? (
            <img src={imgUrl(cover)} alt={p.title} loading="lazy" onError={() => setBroken(true)}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
          ) : <div className="h-full w-full bg-gradient-to-br from-panel via-[#1d2331] to-ink" aria-hidden />}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="rounded-full bg-ink/70 px-3 py-1 text-xs text-gold backdrop-blur">{p.listingType === 'RENT' ? 'For rent' : 'For sale'}</span>
            {p.status !== 'AVAILABLE' && <Pill value={p.status} />}
          </div>
          <p className="absolute bottom-3 left-4 font-display text-2xl text-white">{price(p)}</p>
        </div>
        <div className="space-y-3 p-5">
          <h3 className="font-display text-xl text-white">{p.title}</h3>
          <p className="flex items-center gap-1.5 text-sm text-silver/70"><MapPin size={14} className="text-gold" /> {p.location}</p>
          <div className="flex gap-5 border-t border-white/10 pt-3 text-sm text-silver/80">
            <span className="flex items-center gap-1.5"><BedDouble size={15} className="text-gold" />{p.bedrooms}</span>
            <span className="flex items-center gap-1.5"><Bath size={15} className="text-gold" />{p.bathrooms}</span>
            <span className="flex items-center gap-1.5"><Maximize size={15} className="text-gold" />{Math.round(p.area).toLocaleString()} sq ft</span>
          </div>
        </div>
      </Link>
      <motion.div className="pointer-events-none absolute inset-0 rounded-3xl" style={{ background: gloss }} />
      <button onClick={() => (user ? toggleWishlist(p.id) : nav('/login', { state: { from: '/properties/' + p.id } }))}
        aria-label={liked ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={liked}
        className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-ink/60 backdrop-blur transition hover:scale-110">
        <Heart size={18} className={liked ? 'fill-gold text-gold' : 'text-white'} />
      </button>
    </motion.article>
  )
}
