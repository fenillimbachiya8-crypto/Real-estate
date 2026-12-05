import { useCallback, useEffect, useState } from 'react'
import { Trash2, Pencil } from 'lucide-react'
import api, { errMsg, fieldErrors } from '../../services/api'
import { dateFmt, titleCase } from '../../services/format'
import { Alert, Field, PageHeader, Pill, Spinner } from '../../components/ui'

function useAdminList(path) {
  const [rows, setRows] = useState(null); const [err, setErr] = useState('')
  const load = useCallback(() => { api.get(path).then((r) => setRows(r.data)).catch((e) => { setErr(errMsg(e)); setRows([]) }) }, [path])
  useEffect(() => { load() }, [load])
  return { rows, err, setErr, load }
}

const Table = ({ head, children, empty, count }) => (
  <div className="glass overflow-x-auto rounded-3xl"><table className="w-full min-w-[640px] text-sm">
    <thead><tr>{head.map((h) => <th key={h} className="th">{h}</th>)}</tr></thead>
    <tbody>{children}{count === 0 && <tr><td className="td py-10 text-center text-silver/60" colSpan={head.length}>{empty}</td></tr>}</tbody></table></div>
)

export function AdminCustomers() {
  const { rows, err } = useAdminList('/admin/customers')
  return (<div><PageHeader title="Customers" /><Alert>{err}</Alert>{!rows ? <Spinner /> : (
    <Table head={['Name', 'Email', 'Phone', 'Joined']} count={rows.length} empty="No customers have registered yet.">
      {rows.map((u) => <tr key={u.id}><td className="td text-white">{u.fullName}</td><td className="td">{u.email}</td><td className="td">{u.phoneNumber || '-'}</td><td className="td">{dateFmt(u.createdAt)}</td></tr>)}
    </Table>)}</div>)
}

export function AdminInquiries() {
  const { rows, err, setErr, load } = useAdminList('/admin/inquiries')
  const update = async (i, status) => { try { await api.put('/admin/inquiries/' + i.id, { status }); load() } catch (e) { setErr(errMsg(e)) } }
  return (<div><PageHeader title="Inquiries" /><Alert>{err}</Alert>{!rows ? <Spinner /> : (
    <Table head={['From', 'Property', 'Message', 'Received', 'Status']} count={rows.length} empty="No inquiries yet.">
      {rows.map((i) => (
        <tr key={i.id}><td className="td"><p className="text-white">{i.customerName}</p><a className="text-xs text-gold" href={`mailto:${i.email}`}>{i.email}</a>{i.phone && <p className="text-xs text-silver/60">{i.phone}</p>}</td>
          <td className="td">{i.propertyTitle || 'General'}</td><td className="td max-w-xs text-silver/80">{i.message}</td><td className="td whitespace-nowrap">{dateFmt(i.createdAt)}</td>
          <td className="td"><select className="field !w-auto !py-1.5" value={i.status} onChange={(e) => update(i, e.target.value)} aria-label={`Status of inquiry from ${i.customerName}`}>
            {['NEW', 'IN_PROGRESS', 'RESOLVED'].map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}</select></td></tr>))}
    </Table>)}</div>)
}

export function AdminVisits() {
  const { rows, err, setErr, load } = useAdminList('/admin/visits')
  const update = async (v, status) => { try { await api.put('/admin/visits/' + v.id, { status }); load() } catch (e) { setErr(errMsg(e)) } }
  return (<div><PageHeader title="Property visits" /><Alert>{err}</Alert>{!rows ? <Spinner /> : (
    <Table head={['Customer', 'Property', 'When', 'Notes', 'Status']} count={rows.length} empty="No visits have been booked yet.">
      {rows.map((v) => (
        <tr key={v.id}><td className="td"><p className="text-white">{v.customerName}</p><p className="text-xs text-silver/60">{v.customerEmail}</p></td><td className="td">{v.propertyTitle}</td>
          <td className="td whitespace-nowrap">{dateFmt(v.visitDate)}, {v.visitTime?.slice(0, 5)}</td><td className="td max-w-xs text-silver/70">{v.notes || '-'}</td>
          <td className="td"><div className="flex items-center gap-2"><Pill value={v.status} /><select className="field !w-auto !py-1.5" value={v.status} onChange={(e) => update(v, e.target.value)} aria-label={`Status of visit by ${v.customerName}`}>
            {['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'].map((s) => <option key={s} value={s}>{titleCase(s)}</option>)}</select></div></td></tr>))}
    </Table>)}</div>)
}

export function AdminCategories() {
  const { rows, err, setErr, load } = useAdminList('/categories')
  const [f, setF] = useState({ id: null, name: '', description: '' })
  const [fields, setFields] = useState({})
  const save = async (e) => {
    e.preventDefault(); setErr(''); setFields({})
    try { f.id ? await api.put('/admin/categories/' + f.id, f) : await api.post('/admin/categories', f); setF({ id: null, name: '', description: '' }); load() }
    catch (er) { setErr(errMsg(er)); setFields(fieldErrors(er)) }
  }
  const del = async (c) => { if (!window.confirm(`Delete category "${c.name}"?`)) return; try { await api.delete('/admin/categories/' + c.id); load() } catch (e) { setErr(errMsg(e)) } }
  return (<div><PageHeader title="Categories" />
    <form onSubmit={save} className="glass mb-6 grid gap-4 rounded-3xl p-5 md:grid-cols-[1fr_2fr_auto] md:items-end">
      <Field label="Name" error={fields.name}><input className="field" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></Field>
      <Field label="Description"><input className="field" value={f.description || ''} onChange={(e) => setF({ ...f, description: e.target.value })} /></Field>
      <div className="flex gap-2"><button className="btn-gold">{f.id ? 'Update' : 'Add category'}</button>{f.id && <button type="button" className="btn-ghost" onClick={() => setF({ id: null, name: '', description: '' })}>Cancel</button>}</div>
    </form>
    <Alert>{err}</Alert>{!rows ? <Spinner /> : (
      <Table head={['Name', 'Description', 'Properties', '']} count={rows.length} empty="No categories yet.">
        {rows.map((c) => <tr key={c.id}><td className="td text-white">{c.name}</td><td className="td">{c.description}</td><td className="td">{c.propertyCount}</td>
          <td className="td text-right"><button className="p-2 hover:text-gold" onClick={() => setF({ id: c.id, name: c.name, description: c.description || '' })} aria-label={`Edit ${c.name}`}><Pencil size={16} /></button>
            <button className="p-2 hover:text-red-300" onClick={() => del(c)} aria-label={`Delete ${c.name}`}><Trash2 size={16} /></button></td></tr>)}
      </Table>)}</div>)
}

export function AdminAgents() {
  const { rows, err, setErr, load } = useAdminList('/admin/agents')
  const blank = { fullName: '', email: '', phoneNumber: '', password: '' }
  const [f, setF] = useState(blank); const [fields, setFields] = useState({})
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const save = async (e) => {
    e.preventDefault(); setErr(''); setFields({})
    try { await api.post('/admin/agents', f); setF(blank); load() } catch (er) { setErr(errMsg(er)); setFields(fieldErrors(er)) }
  }
  const del = async (a) => { if (!window.confirm(`Remove ${a.fullName}? Their properties will become unassigned.`)) return; try { await api.delete('/admin/agents/' + a.id); load() } catch (e) { setErr(errMsg(e)) } }
  return (<div><PageHeader title="Agents" />
    <form onSubmit={save} className="glass mb-6 grid gap-4 rounded-3xl p-5 sm:grid-cols-2 lg:grid-cols-5 lg:items-end" noValidate>
      <Field label="Full name" error={fields.fullName}><input className="field" value={f.fullName} onChange={set('fullName')} required /></Field>
      <Field label="Email" error={fields.email}><input type="email" className="field" value={f.email} onChange={set('email')} required /></Field>
      <Field label="Phone" error={fields.phoneNumber}><input className="field" value={f.phoneNumber} onChange={set('phoneNumber')} /></Field>
      <Field label="Temporary password" error={fields.password}><input type="password" minLength={8} className="field" value={f.password} onChange={set('password')} required autoComplete="new-password" /></Field>
      <button className="btn-gold">Add agent</button>
    </form>
    <Alert>{err}</Alert>{!rows ? <Spinner /> : (
      <Table head={['Name', 'Email', 'Phone', '']} count={rows.length} empty="No agents yet. Add one to assign them to properties.">
        {rows.map((a) => <tr key={a.id}><td className="td text-white">{a.fullName}</td><td className="td">{a.email}</td><td className="td">{a.phoneNumber || '-'}</td>
          <td className="td text-right"><button className="p-2 hover:text-red-300" onClick={() => del(a)} aria-label={`Remove ${a.fullName}`}><Trash2 size={16} /></button></td></tr>)}
      </Table>)}</div>)
}
