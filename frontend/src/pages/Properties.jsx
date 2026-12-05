import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, Search } from 'lucide-react'
import api, { errMsg } from '../services/api'
import PropertyCard from '../components/PropertyCard'
import Pagination from '../components/Pagination'
import { Alert, Empty } from '../components/ui'
import { PROPERTY_TYPES } from '../services/format'

const KEYS = ['q', 'listing', 'type', 'minPrice', 'maxPrice', 'bedrooms', 'bathrooms', 'sort']

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const [form, setForm] = useState(() => Object.fromEntries(KEYS.map((k) => [k, params.get(k) || ''])))
  const [page, setPage] = useState(0)
  const [data, setData] = useState(null)
  const [err, setErr] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  // keep URL in sync with the filters (debounced) and reset to page 1
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams()
      KEYS.forEach((k) => form[k] && next.set(k, form[k]))
      setParams(next, { replace: true }); setPage(0)
    }, 350)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form])

  useEffect(() => {
    setData(null); setErr('')
    const q = { status: 'AVAILABLE', page, size: 9 }
    KEYS.forEach((k) => form[k] && (q[k] = form[k]))
    api.get('/properties', { params: q }).then((r) => setData(r.data)).catch((e) => { setErr(errMsg(e)); setData({ content: [], totalPages: 0, totalElements: 0 }) })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, params])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const clear = () => setForm(Object.fromEntries(KEYS.map((k) => [k, ''])))
  const any = KEYS.some((k) => form[k])

  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-32">
      <h1 className="font-display text-4xl text-white md:text-6xl">Properties</h1>
      <p className="mt-3 max-w-xl text-silver/75">Homes available to buy or rent, updated as our advisors list them.</p>

      <div className="glass mt-10 rounded-3xl p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold" />
            <input className="field !pl-11" placeholder="Search by city, area or name" value={form.q} onChange={set('q')} aria-label="Search by location" /></div>
          <div className="flex rounded-full border border-white/15 p-1" role="group" aria-label="Listing type">
            {[['', 'All'], ['BUY', 'Buy'], ['RENT', 'Rent']].map(([v, l]) => (
              <button key={l} onClick={() => setForm({ ...form, listing: v })} aria-pressed={form.listing === v}
                className={`rounded-full px-5 py-2 text-sm ${form.listing === v ? 'bg-gold font-semibold text-ink' : 'text-silver/80'}`}>{l}</button>))}
          </div>
          <button className="btn-ghost btn-sm md:hidden" onClick={() => setShowFilters(!showFilters)} aria-expanded={showFilters}><SlidersHorizontal size={15} /> Filters</button>
        </div>
        <div className={`mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 ${showFilters ? '' : 'hidden md:grid'}`}>
          <select className="field" value={form.type} onChange={set('type')} aria-label="Property type"><option value="">Any type</option>{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          <input className="field" type="number" min="0" placeholder="Min price" value={form.minPrice} onChange={set('minPrice')} aria-label="Minimum price" />
          <input className="field" type="number" min="0" placeholder="Max price" value={form.maxPrice} onChange={set('maxPrice')} aria-label="Maximum price" />
          <select className="field" value={form.bedrooms} onChange={set('bedrooms')} aria-label="Bedrooms"><option value="">Any bedrooms</option>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}+ beds</option>)}</select>
          <select className="field" value={form.bathrooms} onChange={set('bathrooms')} aria-label="Bathrooms"><option value="">Any bathrooms</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+ baths</option>)}</select>
          <select className="field" value={form.sort} onChange={set('sort')} aria-label="Sort"><option value="">Newest</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="area_desc">Largest</option></select>
        </div>
      </div>

      <div className="mt-8"><Alert kind="error">{err}</Alert></div>
      <p className="mt-6 text-sm text-silver/60" aria-live="polite">{data ? `${data.totalElements} ${data.totalElements === 1 ? 'property' : 'properties'}` : 'Searching'}</p>

      <div className="mt-4 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data === null ? [0, 1, 2, 3, 4, 5].map((i) => <div key={i} className="skeleton aspect-[4/5] rounded-3xl" />) : data.content.map((p) => <PropertyCard key={p.id} p={p} />)}
      </div>
      {data && data.content.length === 0 && !err && (
        <Empty title="No properties match these filters" hint="Try widening the price range or removing a filter.">
          {any && <button className="btn-gold" onClick={clear}>Clear filters</button>}
        </Empty>
      )}
      {data && <Pagination page={page} totalPages={data.totalPages} onChange={(p) => { setPage(p); window.scrollTo({ top: 300, behavior: 'smooth' }) }} />}
    </div>
  )
}
