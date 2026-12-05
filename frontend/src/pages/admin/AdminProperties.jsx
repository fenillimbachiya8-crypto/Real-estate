import { useCallback, useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, X, Upload } from 'lucide-react'
import api, { errMsg, fieldErrors, imgUrl } from '../../services/api'
import { money, PROPERTY_TYPES } from '../../services/format'
import { Alert, Field, PageHeader, Pill, Spinner } from '../../components/ui'
import Pagination from '../../components/Pagination'

const blank = { title: '', description: '', price: '', location: '', city: '', propertyType: 'Villa', listingType: 'BUY', bedrooms: 3, bathrooms: 2, area: '', amenities: '', status: 'AVAILABLE', featured: false, categoryId: '', agentId: '' }
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export default function AdminProperties() {
  const [data, setData] = useState(null)
  const [page, setPage] = useState(0)
  const [q, setQ] = useState('')
  const [cats, setCats] = useState([]); const [agents, setAgents] = useState([])
  const [edit, setEdit] = useState(null)
  const [msg, setMsg] = useState({ ok: '', err: '' })

  const load = useCallback(() => {
    api.get('/properties', { params: { page, size: 10, q: q || undefined } }).then((r) => setData(r.data)).catch((e) => { setMsg({ ok: '', err: errMsg(e) }); setData({ content: [], totalPages: 0 }) })
  }, [page, q])
  useEffect(() => { const t = setTimeout(load, 250); return () => clearTimeout(t) }, [load])
  useEffect(() => { api.get('/categories').then((r) => setCats(r.data)).catch(() => {}); api.get('/admin/agents').then((r) => setAgents(r.data)).catch(() => {}) }, [])

  const setStatus = async (p, status) => {
    try { await api.put('/admin/properties/' + p.id, toRequest(p, status)); load() } catch (e) { setMsg({ ok: '', err: errMsg(e) }) }
  }
  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? Its inquiries, visits and wishlist entries will also be removed.`)) return
    try { await api.delete('/admin/properties/' + p.id); setMsg({ ok: 'Property deleted.', err: '' }); load() } catch (e) { setMsg({ ok: '', err: errMsg(e) }) }
  }

  return (
    <div>
      <PageHeader title="Properties"><button className="btn-gold" onClick={() => setEdit({ ...blank })}><Plus size={17} /> Add property</button></PageHeader>
      <input className="field mb-4 max-w-sm" placeholder="Search by title or city" value={q} onChange={(e) => { setQ(e.target.value); setPage(0) }} aria-label="Search properties" />
      <div className="space-y-3"><Alert>{msg.err}</Alert><Alert kind="ok">{msg.ok}</Alert></div>
      {!data ? <Spinner /> : (
        <div className="glass mt-3 overflow-x-auto rounded-3xl">
          <table className="w-full min-w-[760px] text-sm">
            <thead><tr><th className="th">Property</th><th className="th">Price</th><th className="th">Listing</th><th className="th">Status</th><th className="th">Update status</th><th className="th" /></tr></thead>
            <tbody>
              {data.content.map((p) => (
                <tr key={p.id}>
                  <td className="td"><div className="flex items-center gap-3">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-panel">{p.images[0] && <img src={imgUrl(p.images[0].url)} alt="" className="h-full w-full object-cover" />}</div>
                    <div><p className="text-white">{p.title}</p><p className="text-xs text-silver/60">{p.city}</p></div></div></td>
                  <td className="td">{money(p.price)}</td><td className="td">{p.listingType === 'RENT' ? 'Rent' : 'Buy'}</td><td className="td"><Pill value={p.status} /></td>
                  <td className="td"><select className="field !w-auto !py-1.5" value={p.status} onChange={(e) => setStatus(p, e.target.value)} aria-label={`Status of ${p.title}`}>{['AVAILABLE', 'SOLD', 'RENTED'].map((s) => <option key={s}>{s}</option>)}</select></td>
                  <td className="td whitespace-nowrap text-right">
                    <button className="p-2 text-silver/70 hover:text-gold" onClick={() => setEdit(p)} aria-label={`Edit ${p.title}`}><Pencil size={17} /></button>
                    <button className="p-2 text-silver/70 hover:text-red-300" onClick={() => remove(p)} aria-label={`Delete ${p.title}`}><Trash2 size={17} /></button></td>
                </tr>))}
              {data.content.length === 0 && <tr><td className="td py-10 text-center text-silver/60" colSpan={6}>No properties found. Add your first listing.</td></tr>}
            </tbody>
          </table>
        </div>)}
      <Pagination page={page} totalPages={data?.totalPages || 0} onChange={setPage} />
      {edit && <PropertyModal initial={edit} cats={cats} agents={agents} onClose={() => setEdit(null)} onSaved={(m) => { setEdit(null); setMsg({ ok: m, err: '' }); load() }} />}
    </div>
  )
}

function toRequest(p, status) {
  return { title: p.title, description: p.description, price: p.price, location: p.location, city: p.city, propertyType: p.propertyType, listingType: p.listingType,
    bedrooms: p.bedrooms, bathrooms: p.bathrooms, area: p.area, amenities: p.amenities, status: status || p.status, featured: p.featured, categoryId: p.categoryId, agentId: p.agentId }
}

function PropertyModal({ initial, cats, agents, onClose, onSaved }) {
  const isEdit = !!initial.id
  const [f, setF] = useState(() => isEdit ? { ...initial, amenities: (initial.amenities || []).join(', '), categoryId: initial.categoryId || '', agentId: initial.agentId || '' } : initial)
  const [images, setImages] = useState(initial.images || [])
  const [files, setFiles] = useState([])
  const [st, setSt] = useState({ busy: false, err: '', fields: {} })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const pick = (e) => {
    const list = [...e.target.files]
    const bad = list.find((x) => !OK_TYPES.includes(x.type) || x.size > 5 * 1024 * 1024)
    if (bad) { setSt({ ...st, err: `"${bad.name}" must be a JPG, PNG or WebP image under 5 MB.` }); e.target.value = ''; return }
    setSt({ ...st, err: '' }); setFiles(list)
  }
  const removeImage = async (img) => {
    try { const r = await api.delete(`/admin/properties/${initial.id}/images/${img.id}`); setImages(r.data.images) } catch (e) { setSt({ ...st, err: errMsg(e) }) }
  }
  const submit = async (e) => {
    e.preventDefault(); setSt({ busy: true, err: '', fields: {} })
    const body = { ...f, price: Number(f.price), area: Number(f.area), bedrooms: Number(f.bedrooms), bathrooms: Number(f.bathrooms),
      amenities: f.amenities.split(',').map((a) => a.trim()).filter(Boolean), categoryId: f.categoryId ? Number(f.categoryId) : null, agentId: f.agentId ? Number(f.agentId) : null }
    delete body.images; delete body.id; delete body.createdAt; delete body.categoryName; delete body.agentName; delete body.agentPhone
    try {
      const r = isEdit ? await api.put('/admin/properties/' + initial.id, body) : await api.post('/admin/properties', body)
      if (files.length) {
        const fd = new FormData(); files.forEach((x) => fd.append('files', x))
        try { await api.post(`/admin/properties/${r.data.id}/images`, fd) }
        catch (er) { setSt({ busy: false, err: 'Property saved, but images failed: ' + errMsg(er), fields: {} }); return }
      }
      onSaved(isEdit ? 'Property updated.' : 'Property created.')
    } catch (er) { setSt({ busy: false, err: errMsg(er), fields: fieldErrors(er) }) }
  }

  const E = st.fields
  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={isEdit ? 'Edit property' : 'Add property'}>
      <form onSubmit={submit} className="glass my-6 w-full max-w-3xl space-y-4 rounded-[2rem] bg-panel p-6" noValidate>
        <div className="flex items-center justify-between"><h2 className="font-display text-2xl text-white">{isEdit ? 'Edit property' : 'Add property'}</h2><button type="button" onClick={onClose} aria-label="Close"><X /></button></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" error={E.title} className="sm:col-span-2"><input className="field" value={f.title} onChange={set('title')} required /></Field>
          <Field label="Description" error={E.description} className="sm:col-span-2"><textarea rows={3} className="field" value={f.description || ''} onChange={set('description')} /></Field>
          <Field label="Price (USD)" error={E.price}><input type="number" min="0" className="field" value={f.price} onChange={set('price')} /></Field>
          <Field label="Area (sq ft)" error={E.area}><input type="number" min="0" className="field" value={f.area} onChange={set('area')} /></Field>
          <Field label="Location" error={E.location}><input className="field" value={f.location} onChange={set('location')} placeholder="Neighbourhood, city" /></Field>
          <Field label="City" error={E.city}><input className="field" value={f.city} onChange={set('city')} /></Field>
          <Field label="Property type"><select className="field" value={f.propertyType} onChange={set('propertyType')}>{PROPERTY_TYPES.map((t) => <option key={t}>{t}</option>)}</select></Field>
          <Field label="Listing"><select className="field" value={f.listingType} onChange={set('listingType')}><option value="BUY">For sale</option><option value="RENT">For rent</option></select></Field>
          <Field label="Bedrooms" error={E.bedrooms}><input type="number" min="0" className="field" value={f.bedrooms} onChange={set('bedrooms')} /></Field>
          <Field label="Bathrooms" error={E.bathrooms}><input type="number" min="0" className="field" value={f.bathrooms} onChange={set('bathrooms')} /></Field>
          <Field label="Category"><select className="field" value={f.categoryId} onChange={set('categoryId')}><option value="">None</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
          <Field label="Agent"><select className="field" value={f.agentId} onChange={set('agentId')}><option value="">Unassigned</option>{agents.map((a) => <option key={a.id} value={a.id}>{a.fullName}</option>)}</select></Field>
          <Field label="Status"><select className="field" value={f.status} onChange={set('status')}>{['AVAILABLE', 'SOLD', 'RENTED'].map((s) => <option key={s}>{s}</option>)}</select></Field>
          <label className="flex items-center gap-3 pt-7 text-sm text-silver"><input type="checkbox" checked={!!f.featured} onChange={set('featured')} className="h-4 w-4 accent-[#D6B77A]" /> Show on the home page</label>
          <Field label="Amenities (comma separated)" className="sm:col-span-2"><input className="field" value={f.amenities} onChange={set('amenities')} placeholder="Infinity pool, Home cinema, Wine cellar" /></Field>
        </div>

        {isEdit && images.length > 0 && (
          <div><p className="label">Current images</p><div className="flex flex-wrap gap-3">{images.map((im) => (
            <div key={im.id} className="relative h-20 w-28 overflow-hidden rounded-xl"><img src={imgUrl(im.url)} alt="" className="h-full w-full object-cover" />
              <button type="button" onClick={() => removeImage(im)} aria-label="Remove image" className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-ink/80 text-white hover:text-red-300"><X size={14} /></button></div>))}</div></div>)}
        <div>
          <label className="label" htmlFor="imgs">Add images (JPG, PNG or WebP, up to 5 MB each)</label>
          <label htmlFor="imgs" className="btn-ghost cursor-pointer"><Upload size={16} /> {files.length ? `${files.length} selected` : 'Choose images'}</label>
          <input id="imgs" type="file" accept={OK_TYPES.join(',')} multiple className="sr-only" onChange={pick} />
        </div>
        <Alert>{st.err}</Alert>
        <div className="flex justify-end gap-3"><button type="button" className="btn-ghost" onClick={onClose}>Cancel</button><button className="btn-gold" disabled={st.busy}>{st.busy ? 'Saving' : 'Save property'}</button></div>
      </form>
    </div>
  )
}
