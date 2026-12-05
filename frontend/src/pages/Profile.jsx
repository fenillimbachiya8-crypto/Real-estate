import { useEffect, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import api, { errMsg } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Alert, Empty, Field, Pill, Spinner } from '../components/ui'
import PropertyCard from '../components/PropertyCard'
import { dateFmt } from '../services/format'

const tabs = [['profile', 'Profile'], ['inquiries', 'Inquiries'], ['visits', 'Visits'], ['wishlist', 'Wishlist']]

export default function Profile() {
  const [sp, setSp] = useSearchParams()
  const tab = tabs.some(([k]) => k === sp.get('tab')) ? sp.get('tab') : 'profile'
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-32">
      <h1 className="font-display text-4xl text-white md:text-5xl">My account</h1>
      <div className="mt-8 flex gap-2 overflow-x-auto" role="tablist">
        {tabs.map(([k, l]) => <button key={k} role="tab" aria-selected={tab === k} onClick={() => setSp({ tab: k })}
          className={`rounded-full px-5 py-2 text-sm ${tab === k ? 'bg-gold font-semibold text-ink' : 'border border-white/15 text-silver/80 hover:border-gold'}`}>{l}</button>)}
      </div>
      <div className="mt-8">
        {tab === 'profile' && <ProfileForm />}
        {tab === 'inquiries' && <Inquiries />}
        {tab === 'visits' && <Visits />}
        {tab === 'wishlist' && <Wishlist />}
      </div>
    </div>
  )
}

function ProfileForm() {
  const { user, saveProfile } = useAuth()
  const [f, setF] = useState({ fullName: user.fullName, phoneNumber: user.phoneNumber || '', newPassword: '' })
  const [st, setSt] = useState({ ok: '', err: '' })
  const submit = async (e) => {
    e.preventDefault(); setSt({ ok: '', err: '' })
    try { await saveProfile({ ...f, newPassword: f.newPassword || null }); setF({ ...f, newPassword: '' }); setSt({ ok: 'Profile updated.', err: '' }) }
    catch (er) { setSt({ ok: '', err: errMsg(er) }) }
  }
  return (
    <form onSubmit={submit} className="glass max-w-xl space-y-4 rounded-3xl p-6">
      <Field label="Email"><input className="field opacity-60" value={user.email} disabled /></Field>
      <Field label="Full name"><input className="field" required value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} /></Field>
      <Field label="Phone"><input className="field" value={f.phoneNumber} onChange={(e) => setF({ ...f, phoneNumber: e.target.value })} /></Field>
      <Field label="New password (leave blank to keep current)"><input type="password" minLength={8} autoComplete="new-password" className="field" value={f.newPassword} onChange={(e) => setF({ ...f, newPassword: e.target.value })} /></Field>
      <Alert>{st.err}</Alert><Alert kind="ok">{st.ok}</Alert>
      <button className="btn-gold">Save changes</button>
    </form>
  )
}

function useList(path) {
  const [d, setD] = useState(null); const [err, setErr] = useState('')
  useEffect(() => { api.get(path).then((r) => setD(r.data)).catch((e) => { setErr(errMsg(e)); setD([]) }) }, [path])
  return [d, err]
}

function Inquiries() {
  const [d, err] = useList('/inquiries/mine')
  if (!d) return <Spinner />
  return (<div className="space-y-4"><Alert>{err}</Alert>
    {d.length === 0 ? <Empty title="No inquiries yet" hint="Inquiries you send while signed in will be tracked here."><Link to="/properties" className="btn-gold">Browse properties</Link></Empty> :
      d.map((i) => (
        <div key={i.id} className="glass rounded-3xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><p className="font-display text-xl text-white">{i.propertyTitle || 'General inquiry'}</p><Pill value={i.status} /></div>
          <p className="mt-2 text-silver/80">{i.message}</p><p className="mt-2 text-xs text-silver/50">{dateFmt(i.createdAt)}</p>
        </div>))}
  </div>)
}

function Visits() {
  const [d, err] = useList('/visits/mine')
  if (!d) return <Spinner />
  return (<div className="space-y-4"><Alert>{err}</Alert>
    {d.length === 0 ? <Empty title="No tours booked" hint="Open any property and choose a date to request a private tour."><Link to="/properties" className="btn-gold">Find a home to visit</Link></Empty> :
      d.map((v) => (
        <div key={v.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-3xl p-5">
          <div><Link to={`/properties/${v.propertyId}`} className="font-display text-xl text-white hover:text-gold">{v.propertyTitle}</Link>
            <p className="mt-1 text-sm text-silver/70">{dateFmt(v.visitDate)} at {v.visitTime?.slice(0, 5)}</p></div><Pill value={v.status} />
        </div>))}
  </div>)
}

function Wishlist() {
  const { wish } = useAuth()
  const [d, err] = useList('/wishlist')
  if (!d) return <Spinner />
  const shown = d.filter((p) => wish.has(p.id))
  return (<div><Alert>{err}</Alert>
    {shown.length === 0 ? <Empty title="Your wishlist is empty" hint="Tap the heart on any property to save it here."><Link to="/properties" className="btn-gold">Browse properties</Link></Empty> :
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <PropertyCard key={p.id} p={p} />)}</div>}
  </div>)
}
