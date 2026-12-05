import { useRef } from 'react'
import { Link } from 'react-router-dom'
import useGsapScroll from '../hooks/useGsapScroll'
import Testimonials from '../components/Testimonials'

const U = 'https://images.unsplash.com/'
const stats = [[1200, '+', 'Homes placed'], [38, '', 'Countries served'], [4, ' B', 'USD in transactions'], [96, '%', 'Clients who refer us']]
const team = [['Isabella Moreau', 'Managing Partner', 'Cote d’Azur and Manhattan'], ['Rohan Mehta', 'Head of Acquisitions', 'Dubai and Singapore'], ['Clara Whitfield', 'Director of Rentals', 'London and New York'], ['Mateo Salvatierra', 'Estate Advisor', 'Marbella and Lake Como']]

export default function About() {
  const ref = useRef(null)
  useGsapScroll(ref)
  return (
    <div ref={ref} className="mx-auto max-w-6xl px-6 pb-10 pt-32">
      <h1 className="max-w-3xl font-display text-5xl text-white md:text-7xl">We find homes that are not yet on the market.</h1>
      <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
        <div className="space-y-5 text-silver/80"><p>Luxora Estates began as a two-person office representing buyers who valued discretion above everything else. Today we advise families, founders and diplomats in 38 countries.</p><p>Every listing is walked by an advisor before it is shown. We publish only what we would be comfortable living with ourselves.</p></div>
        <div data-reveal className="relative h-80 overflow-hidden rounded-[2rem]"><img data-parallax="1" src={U + 'photo-1600596542815-ffad4c1539a9?w=1200&q=80'} alt="Luxora residence exterior at dusk" className="absolute -top-[8%] h-[120%] w-full object-cover" /></div>
      </div>

      <div className="mt-20 grid gap-6 md:grid-cols-2">
        <div className="glass rounded-3xl p-8"><h2 className="font-display text-2xl text-white">Mission</h2><p className="mt-3 text-silver/75">To make buying, selling and renting exceptional property calm, transparent and quick.</p></div>
        <div className="glass rounded-3xl p-8"><h2 className="font-display text-2xl text-white">Vision</h2><p className="mt-3 text-silver/75">A global network where every great home reaches the right person without noise.</p></div>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map(([n, suf, label]) => (
          <div key={label} className="glass rounded-3xl p-6 text-center"><p className="gold-text font-display text-4xl"><span data-count={n}>0</span>{suf}</p><p className="mt-2 text-sm text-silver/70">{label}</p></div>
        ))}
      </div>

      <h2 className="mb-8 mt-24 font-display text-3xl text-white md:text-4xl">The people you will work with</h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map(([name, role, area]) => (
          <div key={name} className="glass rounded-3xl p-6">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-gold to-[#8f7440] font-display text-xl text-ink" aria-hidden>{name.split(' ').map((w) => w[0]).join('')}</div>
            <p className="mt-4 font-display text-xl text-white">{name}</p><p className="text-sm text-gold">{role}</p><p className="mt-1 text-sm text-silver/65">{area}</p>
          </div>
        ))}
      </div>

      <div className="mt-24"><Testimonials /></div>
      <div className="mt-16 text-center"><Link to="/contact" className="btn-gold">Talk to an advisor</Link></div>
    </div>
  )
}
