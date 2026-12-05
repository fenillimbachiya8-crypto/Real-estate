import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BedDouble, Bath, Maximize, MapPin, Check, Heart, Phone, Box } from 'lucide-react'
import api, { errMsg, imgUrl } from '../services/api'
import { price, titleCase } from '../services/format'
import { useAuth } from '../context/AuthContext'
import useCan3D from '../hooks/useCan3D'
import PropertyViewer3D from '../components/PropertyViewer3D'
import { InquiryForm, VisitForm } from '../components/Forms'
import { Alert, Pill, Spinner } from '../components/ui'

export default function PropertyDetails() {
  const { id } = useParams()
  const { user, wish, toggleWishlist } = useAuth()
  const can3D = useCan3D()
  const [p, setP] = useState(null)
  const [err, setErr] = useState('')
  const [idx, setIdx] = useState(0)

  useEffect(() => { setP(null); setIdx(0); api.get('/properties/' + id).then((r) => setP(r.data)).catch((e) => setErr(errMsg(e))) }, [id])

  if (err) return <div className="mx-auto max-w-xl px-6 pt-40"><Alert kind="error">{err}</Alert><Link to="/properties" className="btn-gold mt-6">Back to properties</Link></div>
  if (!p) return <div className="pt-40"><Spinner /></div>
  const imgs = p.images.length ? p.images.map((i) => imgUrl(i.url)) : []
  const liked = wish.has(p.id)

  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-28">
      <Link to="/properties" className="text-sm text-silver/70 hover:text-gold">Back to properties</Link>

      <div className="mt-5 grid gap-3 lg:grid-cols-[1fr_120px]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-panel">
          <AnimatePresence mode="wait">
            {imgs.length ? <motion.img key={idx} src={imgs[idx]} alt={`${p.title}, photo ${idx + 1}`} className="absolute inset-0 h-full w-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} />
              : <div className="absolute inset-0 grid place-items-center text-silver/50">No photos yet</div>}
          </AnimatePresence>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
        </div>
        <div className="flex gap-3 overflow-x-auto lg:flex-col">
          {imgs.map((u, i) => (
            <button key={u} onClick={() => setIdx(i)} aria-label={`Show photo ${i + 1}`} aria-current={i === idx}
              className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 lg:h-[88px] lg:w-full ${i === idx ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'}`}>
              <img src={u} alt="" loading="lazy" className="h-full w-full object-cover" /></button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="flex flex-wrap items-center gap-3"><span className="rounded-full border border-gold/50 px-3 py-1 text-xs text-gold">{p.listingType === 'RENT' ? 'For rent' : 'For sale'}</span><Pill value={p.status} />{p.categoryName && <span className="text-xs text-silver/60">{p.categoryName}</span>}</div>
          <h1 className="mt-4 font-display text-4xl text-white md:text-5xl">{p.title}</h1>
          <p className="mt-3 flex items-center gap-2 text-silver/75"><MapPin size={16} className="text-gold" />{p.location}</p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <p className="gold-text font-display text-4xl">{price(p)}</p>
            <button onClick={() => (user ? toggleWishlist(p.id) : null)} disabled={!user} title={user ? '' : 'Sign in to save properties'}
              className="btn-ghost btn-sm" aria-pressed={liked}><Heart size={16} className={liked ? 'fill-gold text-gold' : ''} /> {liked ? 'Saved' : 'Save'}</button>
          </div>

          <div className="glass mt-8 grid grid-cols-3 gap-4 rounded-3xl p-6 text-center">
            <div><BedDouble className="mx-auto text-gold" /><p className="mt-2 text-xl text-white">{p.bedrooms}</p><p className="text-xs text-silver/60">Bedrooms</p></div>
            <div><Bath className="mx-auto text-gold" /><p className="mt-2 text-xl text-white">{p.bathrooms}</p><p className="text-xs text-silver/60">Bathrooms</p></div>
            <div><Maximize className="mx-auto text-gold" /><p className="mt-2 text-xl text-white">{Math.round(p.area).toLocaleString()}</p><p className="text-xs text-silver/60">Square feet</p></div>
          </div>

          <h2 className="mt-12 font-display text-2xl text-white">About this home</h2>
          <p className="mt-3 max-w-prose leading-relaxed text-silver/80">{p.description || 'Details for this property are available from your advisor.'}</p>
          <p className="mt-3 text-sm text-silver/60">{titleCase(p.propertyType)} in {p.city}</p>

          {p.amenities.length > 0 && (<>
            <h2 className="mt-12 font-display text-2xl text-white">Amenities</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">{p.amenities.map((a) => <li key={a} className="flex items-center gap-3 text-silver/85"><Check size={16} className="text-gold" />{a}</li>)}</ul>
          </>)}

          <h2 className="mt-12 flex items-center gap-2 font-display text-2xl text-white"><Box size={22} className="text-gold" /> 3D view</h2>
          <div className="glass mt-4 h-[360px] overflow-hidden rounded-3xl">
            {can3D ? <PropertyViewer3D bedrooms={p.bedrooms} area={p.area} /> : (
              <div className="grid h-full place-items-center p-8 text-center text-sm text-silver/70">The interactive 3D massing model is available on desktop browsers. Use the photo gallery above on this device.</div>
            )}
          </div>
          {can3D && <p className="mt-2 text-xs text-silver/50">Illustrative massing model based on bedrooms and floor area. Drag to rotate.</p>}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="glass rounded-3xl p-6">
            <p className="text-sm text-silver/60">Your advisor</p>
            <p className="mt-1 font-display text-2xl text-white">{p.agentName || 'Luxora Concierge'}</p>
            {p.agentPhone && <p className="mt-1 flex items-center gap-2 text-sm text-silver/75"><Phone size={14} className="text-gold" />{p.agentPhone}</p>}
            <a href="#contact-agent" className="btn-gold mt-5 w-full">Contact {p.agentName ? 'agent' : 'us'}</a>
          </div>
          <VisitForm property={p} />
          <InquiryForm id="contact-agent" propertyId={p.id} title="Contact the agent" />
        </aside>
      </div>
    </div>
  )
}
