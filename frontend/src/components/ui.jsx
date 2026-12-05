import { Loader2 } from 'lucide-react'
import { titleCase } from '../services/format'

export const Spinner = ({ label = 'Loading' }) => (
  <div className="flex items-center justify-center gap-2 py-16 text-silver/70" role="status"><Loader2 className="animate-spin" size={18} /> {label}</div>
)

export const Empty = ({ title, hint, children }) => (
  <div className="glass rounded-3xl px-6 py-14 text-center">
    <p className="font-display text-2xl text-white">{title}</p>
    {hint && <p className="mx-auto mt-2 max-w-md text-sm text-silver/70">{hint}</p>}
    {children && <div className="mt-6">{children}</div>}
  </div>
)

export const Field = ({ label, error, children, className = '' }) => (
  <label className={`block ${className}`}>
    <span className="label">{label}</span>
    {children}
    {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
  </label>
)

export const Alert = ({ kind = 'error', children }) => children ? (
  <div role={kind === 'error' ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm ${kind === 'error' ? 'border-red-400/30 bg-red-500/10 text-red-200' : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'}`}>{children}</div>
) : null

const tone = { AVAILABLE: 'emerald', CONFIRMED: 'emerald', RESOLVED: 'emerald', COMPLETED: 'emerald', SOLD: 'rose', CANCELLED: 'rose', RENTED: 'sky', NEW: 'amber', PENDING: 'amber', IN_PROGRESS: 'sky' }
const tones = {
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30', rose: 'bg-rose-500/15 text-rose-300 border-rose-400/30',
  sky: 'bg-sky-500/15 text-sky-300 border-sky-400/30', amber: 'bg-amber-500/15 text-amber-200 border-amber-400/30'
}
export const Pill = ({ value }) => <span className={`inline-block rounded-full border px-2.5 py-0.5 text-xs ${tones[tone[value] || 'sky']}`}>{titleCase(value)}</span>

export const PageHeader = ({ title, children }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <h1 className="font-display text-3xl text-white md:text-4xl">{title}</h1>
    {children}
  </div>
)
