import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { errMsg, fieldErrors } from '../services/api'
import { Alert, Field } from '../components/ui'

function Shell({ title, sub, children }) {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#1b2235_0%,#080B12_65%)]" aria-hidden />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="glass relative w-full max-w-md rounded-[2rem] p-8">
        <h1 className="font-display text-3xl text-white">{title}</h1>
        <p className="mt-2 text-sm text-silver/70">{sub}</p>
        <div className="mt-7">{children}</div>
      </motion.div>
    </div>
  )
}

export function Login({ admin = false }) {
  const { login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [f, setF] = useState({ email: '', password: '' })
  const [st, setSt] = useState({ busy: false, err: '' })

  const submit = async (e) => {
    e.preventDefault(); setSt({ busy: true, err: '' })
    try {
      const u = await login(f.email, f.password)
      if (admin && u.role !== 'ADMIN') { setSt({ busy: false, err: 'This account does not have admin access.' }); return }
      nav(loc.state?.from || (u.role === 'ADMIN' ? '/admin' : '/profile'), { replace: true })
    } catch (er) { setSt({ busy: false, err: errMsg(er) }) }
  }
  return (
    <Shell title={admin ? 'Admin sign in' : 'Welcome back'} sub={admin ? 'Manage listings, customers and bookings.' : 'Sign in to save homes and book tours.'}>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email"><input type="email" required autoComplete="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></Field>
        <Field label="Password"><input type="password" required autoComplete="current-password" className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></Field>
        <Alert>{st.err}</Alert>
        <button className="btn-gold w-full" disabled={st.busy}>{st.busy ? 'Signing in' : 'Sign in'}</button>
      </form>
      <div className="mt-6 flex justify-between text-sm text-silver/70">
        <Link to="/forgot-password" className="hover:text-gold">Forgot password?</Link>
        {!admin && <Link to="/register" className="hover:text-gold">Create an account</Link>}
      </div>
    </Shell>
  )
}

export function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [f, setF] = useState({ fullName: '', email: '', phoneNumber: '', password: '' })
  const [st, setSt] = useState({ busy: false, err: '', fields: {} })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault(); setSt({ busy: true, err: '', fields: {} })
    try { await register(f); nav(loc.state?.from || '/profile', { replace: true }) }
    catch (er) { setSt({ busy: false, err: errMsg(er), fields: fieldErrors(er) }) }
  }
  return (
    <Shell title="Join Luxora" sub="Save favourites, request tours and follow your inquiries.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Full name" error={st.fields.fullName}><input required autoComplete="name" className="field" value={f.fullName} onChange={set('fullName')} /></Field>
        <Field label="Email" error={st.fields.email}><input type="email" required autoComplete="email" className="field" value={f.email} onChange={set('email')} /></Field>
        <Field label="Phone (optional)" error={st.fields.phoneNumber}><input autoComplete="tel" className="field" value={f.phoneNumber} onChange={set('phoneNumber')} /></Field>
        <Field label="Password (8 characters or more)" error={st.fields.password}><input type="password" required minLength={8} autoComplete="new-password" className="field" value={f.password} onChange={set('password')} /></Field>
        <Alert>{st.err}</Alert>
        <button className="btn-gold w-full" disabled={st.busy}>{st.busy ? 'Creating account' : 'Create account'}</button>
      </form>
      <p className="mt-6 text-sm text-silver/70">Already a member? <Link to="/login" className="text-gold">Sign in</Link></p>
    </Shell>
  )
}

export function Forgot() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <Shell title="Reset your password" sub="Enter the email you registered with.">
      {sent ? (
        <div className="space-y-4"><Alert kind="ok">Request noted for {email}. Automatic reset emails are not connected in this version, so please email concierge@luxora.example and an administrator will reset it for you.</Alert>
          <Link to="/login" className="btn-ghost w-full">Back to sign in</Link></div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="space-y-4">
          <Field label="Email"><input type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <button className="btn-gold w-full">Request reset</button>
        </form>
      )}
    </Shell>
  )
}
