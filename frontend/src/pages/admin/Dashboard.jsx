import { useEffect, useState } from 'react'
import { Building2, CheckCircle2, BadgeDollarSign, KeyRound, Users, MessageSquare, CalendarClock, UserCog } from 'lucide-react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import api, { errMsg } from '../../services/api'
import { Alert, PageHeader, Spinner } from '../../components/ui'

const GOLD = '#D6B77A'
const PIE = [GOLD, '#e86f6f', '#6fb6e8']
const tip = { contentStyle: { background: '#151923', border: '1px solid rgba(255,255,255,.12)', borderRadius: 12, color: '#fff' }, cursor: { fill: 'rgba(255,255,255,.04)' } }

export default function Dashboard() {
  const [d, setD] = useState(null); const [err, setErr] = useState('')
  useEffect(() => { api.get('/admin/dashboard').then((r) => setD(r.data)).catch((e) => setErr(errMsg(e))) }, [])
  if (err) return <Alert>{err}</Alert>
  if (!d) return <Spinner />
  const cards = [
    ['Total properties', d.totalProperties, Building2], ['Available', d.availableProperties, CheckCircle2], ['Sold', d.soldProperties, BadgeDollarSign], ['Rented', d.rentedProperties, KeyRound],
    ['Customers', d.totalCustomers, Users], ['Agents', d.totalAgents, UserCog], ['Inquiries', d.totalInquiries, MessageSquare], ['Pending visits', d.pendingVisits, CalendarClock]
  ]
  const status = [{ name: 'Available', value: d.availableProperties }, { name: 'Sold', value: d.soldProperties }, { name: 'Rented', value: d.rentedProperties }]
  return (
    <div>
      <PageHeader title="Overview" />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map(([label, v, Icon]) => (
          <div key={label} className="glass rounded-3xl p-5"><Icon size={20} className="text-gold" /><p className="mt-4 font-display text-3xl text-white">{v}</p><p className="text-sm text-silver/65">{label}</p></div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6"><h2 className="mb-4 font-display text-xl text-white">Monthly inquiries</h2>
          <div className="h-64"><ResponsiveContainer><AreaChart data={d.monthlyInquiries}>
            <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid stroke="rgba(255,255,255,.07)" vertical={false} /><XAxis dataKey="label" stroke="#8b93a3" tickLine={false} /><YAxis allowDecimals={false} stroke="#8b93a3" tickLine={false} axisLine={false} />
            <Tooltip {...tip} /><Area dataKey="count" name="Inquiries" stroke={GOLD} strokeWidth={2} fill="url(#g)" /></AreaChart></ResponsiveContainer></div></div>
        <div className="glass rounded-3xl p-6"><h2 className="mb-4 font-display text-xl text-white">Properties by status</h2>
          <div className="h-64"><ResponsiveContainer><PieChart><Pie data={status} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3} stroke="none" label={({ name, value }) => `${name} ${value}`}>
            {status.map((_, i) => <Cell key={i} fill={PIE[i]} />)}</Pie><Tooltip {...tip} /></PieChart></ResponsiveContainer></div></div>
        <div className="glass rounded-3xl p-6 lg:col-span-2"><h2 className="mb-4 font-display text-xl text-white">Properties by type</h2>
          <div className="h-64"><ResponsiveContainer><BarChart data={d.propertiesByType}>
            <CartesianGrid stroke="rgba(255,255,255,.07)" vertical={false} /><XAxis dataKey="label" stroke="#8b93a3" tickLine={false} /><YAxis allowDecimals={false} stroke="#8b93a3" tickLine={false} axisLine={false} />
            <Tooltip {...tip} /><Bar dataKey="count" name="Properties" fill={GOLD} radius={[8, 8, 0, 0]} /></BarChart></ResponsiveContainer></div></div>
      </div>
    </div>
  )
}
