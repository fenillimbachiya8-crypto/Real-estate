import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, CalendarCheck } from 'lucide-react'
import api, { errMsg, fieldErrors } from '../services/api'
import { useAuth } from '../context/AuthContext'
import { Alert, Field } from './ui'

export function InquiryForm({ propertyId, title = 'Send an inquiry', id }) {
  const { user } = useAuth()
  const [f, setF] = useState({ customerName: user?.fullName || '', email: user?.email || '', phone: user?.phoneNumber || '', message: '' })
  const [state, setState] = useState({ busy: false, ok: '', err: '', fields: {} })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setState({ busy: true, ok: '', err: '', fields: {} })
    try {
      await api.post('/inquiries', { ...f, propertyId: propertyId || null })
      setState({ busy: false, ok: 'Thank you. Your inquiry has been received and an advisor will reply by email.', err: '', fields: {} })
      setF({ ...f, message: '' })
    } catch (er) { setState({ busy: false, ok: '', err: errMsg(er), fields: fieldErrors(er) }) }
  }

  return (
    <form onSubmit={submit} id={id} className="glass space-y-4 rounded-3xl p-6" noValidate>
      <h3 className="font-display text-2xl text-white">{title}</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" error={state.fields.customerName}><input className="field" value={f.customerName} onChange={set('customerName')} required autoComplete="name" /></Field>
        <Field label="Email" error={state.fields.email}><input type="email" className="field" value={f.email} onChange={set('email')} required autoComplete="email" /></Field>
      </div>
      <Field label="Phone (optional)" error={state.fields.phone}><input className="field" value={f.phone} onChange={set('phone')} autoComplete="tel" /></Field>
      <Field label="Message" error={state.fields.message}><textarea rows={4} className="field" value={f.message} onChange={set('message')} required placeholder="Tell us what you are looking for" /></Field>
      <Alert kind="error">{state.err}</Alert><Alert kind="ok">{state.ok}</Alert>
      <button className="btn-gold w-full" disabled={state.busy}><Send size={16} /> {state.busy ? 'Sending' : 'Send inquiry'}</button>
    </form>
  )
}

export function VisitForm({ property }) {
  const { user } = useAuth()
  const today = new Date().toISOString().slice(0, 10)
  const [f, setF] = useState({ visitDate: '', visitTime: '11:00', notes: '' })
  const [state, setState] = useState({ busy: false, ok: '', err: '' })

  if (!user) return (
    <div className="glass rounded-3xl p-6">
      <h3 className="font-display text-2xl text-white">Book a private tour</h3>
      <p className="mt-2 text-sm text-silver/70">Sign in to choose a date and time for your visit.</p>
      <Link to="/login" state={{ from: '/properties/' + property.id }} className="btn-gold mt-5 w-full">Sign in to book</Link>
    </div>
  )

  const submit = async (e) => {
    e.preventDefault()
    setState({ busy: true, ok: '', err: '' })
    try {
      await api.post('/visits', { propertyId: property.id, visitDate: f.visitDate, visitTime: f.visitTime + ':00', notes: f.notes })
      setState({ busy: false, ok: 'Visit requested. You can follow its status in your account.', err: '' })
      setF({ ...f, notes: '' })
    } catch (er) { setState({ busy: false, ok: '', err: errMsg(er) }) }
  }

  return (
    <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6">
      <h3 className="font-display text-2xl text-white">Book a private tour</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date"><input type="date" min={today} required className="field" value={f.visitDate} onChange={(e) => setF({ ...f, visitDate: e.target.value })} /></Field>
        <Field label="Time"><input type="time" required className="field" value={f.visitTime} onChange={(e) => setF({ ...f, visitTime: e.target.value })} /></Field>
      </div>
      <Field label="Notes (optional)"><textarea rows={2} className="field" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} /></Field>
      <Alert kind="error">{state.err}</Alert><Alert kind="ok">{state.ok}</Alert>
      <button className="btn-gold w-full" disabled={state.busy}><CalendarCheck size={16} /> {state.busy ? 'Requesting' : 'Request visit'}</button>
    </form>
  )
}
