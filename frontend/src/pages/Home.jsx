import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, ArrowRight } from 'lucide-react'
import api from '../services/api'
import Villa3D from '../components/Villa3D'
import PropertyCard from '../components/PropertyCard'
import Testimonials from '../components/Testimonials'
import { InquiryForm } from '../components/Forms'
import useCan3D from '../hooks/useCan3D'
import useGsapScroll from '../hooks/useGsapScroll'
import { PROPERTY_TYPES } from '../services/format'

const U = 'https://images.unsplash.com/'
const lifestyle = [
  { img: U + 'photo-1600585154340-be6161a56a0c?w=1200&q=80', title: 'Mornings above the water', text: 'Wake to a horizon of your own. Our waterfront and hillside residences are chosen for light first.' },
  { img: U + 'photo-1600607687939-ce8a6c25118c?w=1200&q=80', title: 'Rooms made for gathering', text: 'Double-height salons, chef kitchens and wine rooms built around the way you host.' },
  { img: U + 'photo-1613490493576-7fde63acd811?w=1200&q=80', title: 'Evenings that stay private', text: 'Gated grounds, discreet staff entrances and pools that never face a neighbour.' }
]

export default function Home() {
  const ref = useRef(null)
  const nav = useNavigate()
  const can3D = useCan3D()
  const [featured, setFeatured] = useState(null)
  const [s, setS] = useState({ q: '', type: '', listing: '' })

  useEffect(() => { api.get('/properties/featured').then((r) => setFeatured(r.data)).catch(() => setFeatured([])) }, [])
  useGsapScroll(ref, [featured])

  const search = (e) => {
    e.preventDefault()
    const p = new URLSearchParams()
    Object.entries(s).forEach(([k, v]) => v && p.set(k, v))
    nav('/properties?' + p.toString())
  }

  return (
    <div ref={ref}>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#1b2235_0%,#080B12_62%)]" aria-hidden />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:64px_64px]" aria-hidden />
        <div className="absolute inset-y-0 right-0 w-full md:w-[68%]">
          {can3D ? <Villa3D /> : (
            <img src={U + 'photo-1613490493576-7fde63acd811?w=1600&q=80'} alt="Modern glass villa with a pool at dusk" className="h-full w-full object-cover opacity-50" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/30 to-transparent" />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-40 pt-36" data-parallax="1.5">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 1 }} className="mb-5 font-display text-lg italic text-gold">Discover Spaces. Experience Luxury.</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 1, ease: 'easeOut' }}
            className="max-w-2xl font-display text-5xl font-semibold leading-[1.05] text-white md:text-7xl">FIND YOUR PLACE IN THE EXTRAORDINARY.</motion.h1>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.6, duration: 0.9 }} className="mt-10 flex flex-wrap gap-4">
            <Link to="/properties" className="btn-gold">Explore Properties <ArrowRight size={17} /></Link>
            <Link to="/properties" className="btn-ghost">Book a Private Tour</Link>
          </motion.div>
          {can3D && <p className="mt-8 text-sm text-silver/60">Drag the villa to rotate. Select the + markers to look closer.</p>}
        </div>

        {/* SEARCH */}
        <form onSubmit={search} className="glass absolute inset-x-4 bottom-8 mx-auto flex max-w-4xl flex-col gap-3 rounded-3xl p-4 md:flex-row md:items-center md:rounded-full md:px-6" role="search" aria-label="Search properties">
          <div className="flex flex-1 items-center gap-3"><Search size={18} className="text-gold" />
            <input className="w-full bg-transparent text-white outline-none placeholder:text-silver/50" placeholder="City, neighbourhood or property name" value={s.q} onChange={(e) => setS({ ...s, q: e.target.value })} aria-label="Location" /></div>
          <select className="field !w-auto !rounded-full" value={s.type} onChange={(e) => setS({ ...s, type: e.target.value })} aria-label="Property type">
            <option value="">Any type</option>{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          <select className="field !w-auto !rounded-full" value={s.listing} onChange={(e) => setS({ ...s, listing: e.target.value })} aria-label="Buy or rent">
            <option value="">Buy or rent</option><option value="BUY">Buy</option><option value="RENT">Rent</option></select>
          <button className="btn-gold">Search</button>
        </form>
      </section>

      {/* FEATURED */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-md font-display text-4xl text-white md:text-5xl">Residences we would live in ourselves</h2>
          <Link to="/properties" className="btn-ghost">View all properties <ArrowRight size={16} /></Link>
        </div>
        {featured === null ? (
          <div className="grid gap-8 md:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="skeleton aspect-[4/5] rounded-3xl" />)}</div>
        ) : featured.length === 0 ? (
          <p className="glass rounded-3xl p-10 text-center text-silver/70">Featured homes will appear here once the backend is running and properties are marked as featured.</p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{featured.slice(0, 6).map((p) => <PropertyCard key={p.id} p={p} />)}</div>
        )}
      </section>

      {/* LIFESTYLE */}
      <section className="overflow-hidden bg-panel/40 py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-16 max-w-xl font-display text-4xl text-white md:text-5xl">A life measured in light, space and quiet</h2>
          <div className="space-y-24">
            {lifestyle.map((l, i) => (
              <div key={l.title} className={`grid items-center gap-10 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <div data-reveal className="relative h-[420px] overflow-hidden rounded-[2rem]">
                  <img data-parallax="1" src={l.img} alt={l.title} loading="lazy" className="absolute -top-[8%] h-[120%] w-full object-cover" />
                </div>
                <div><h3 className="font-display text-3xl text-white">{l.title}</h3><p className="mt-4 max-w-md text-silver/75">{l.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-6 py-28">
        <h2 className="mb-12 text-center font-display text-4xl text-white md:text-5xl">In their words</h2>
        <Testimonials />
      </section>

      {/* CONTACT */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-8 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl text-white md:text-5xl">Tell us what home means to you</h2>
          <p className="mt-5 max-w-md text-silver/75">A Luxora advisor will respond within one working day, with a shortlist, not a brochure.</p>
          <p className="mt-8 text-silver/80">+1 (555) 010-0200<br />concierge@luxora.example</p>
        </div>
        <InquiryForm title="Start a conversation" />
      </section>
    </div>
  )
}
