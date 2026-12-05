import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Building2, Tags, Users, UserCog, MessageSquare, CalendarClock, LogOut, Globe } from 'lucide-react'
import { Logo } from '../components/Navbar'
import { useAuth } from '../context/AuthContext'

const items = [
  ['/admin', 'Overview', LayoutDashboard, true], ['/admin/properties', 'Properties', Building2], ['/admin/categories', 'Categories', Tags],
  ['/admin/customers', 'Customers', Users], ['/admin/agents', 'Agents', UserCog], ['/admin/inquiries', 'Inquiries', MessageSquare], ['/admin/visits', 'Visits', CalendarClock]
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const cls = ({ isActive }) => `flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition ${isActive ? 'bg-gold/15 text-gold' : 'text-silver/75 hover:bg-white/5 hover:text-white'}`
  return (
    <div className="min-h-screen md:flex">
      <aside className="glass border-0 border-b border-white/10 p-4 md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:rounded-none md:border-b-0 md:border-r">
        <div className="mb-6 px-2"><Logo /></div>
        <nav className="flex gap-2 overflow-x-auto md:flex-col" aria-label="Admin">
          {items.map(([to, label, Icon, end]) => <NavLink key={to} to={to} end={end} className={cls}><Icon size={17} /><span className="whitespace-nowrap">{label}</span></NavLink>)}
        </nav>
        <div className="mt-6 hidden border-t border-white/10 pt-4 text-sm md:block">
          <p className="truncate px-2 text-silver/70">{user?.email}</p>
          <Link to="/" className="mt-2 flex items-center gap-3 rounded-xl px-4 py-2 text-silver/75 hover:text-white"><Globe size={16} /> View site</Link>
          <button onClick={() => { logout(); nav('/') }} className="flex w-full items-center gap-3 rounded-xl px-4 py-2 text-silver/75 hover:text-white"><LogOut size={16} /> Sign out</button>
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-5 md:p-10"><Outlet /></div>
    </div>
  )
}
