import { useEffect, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Heart, User, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const links = [['/', 'Home'], ['/properties', 'Properties'], ['/about', 'About'], ['/contact', 'Contact']]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Luxora Estates home">
      <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold/60 bg-gold/10">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D6B77A" strokeWidth="2"><path d="M5 20V5h3v12h11v3z" fill="#D6B77A" stroke="none" /></svg>
      </span>
      <span className="font-display text-lg tracking-[0.28em] text-white">LUXORA<span className="ml-2 hidden text-xs tracking-[0.35em] text-gold sm:inline">ESTATES</span></span>
    </Link>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const cls = ({ isActive }) => `text-sm transition-colors ${isActive ? 'text-gold' : 'text-silver/80 hover:text-white'}`

  return (
    <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3">
      <div className={`glass flex w-full items-center justify-between rounded-full px-5 transition-all duration-500 ${scrolled ? 'max-w-4xl py-2' : 'max-w-6xl py-3'}`}>
        <Logo />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              {user.role === 'ADMIN' && <Link to="/admin" className="btn-ghost btn-sm"><LayoutDashboard size={15} /> Admin</Link>}
              <Link to="/profile?tab=wishlist" aria-label="Wishlist" className="text-silver/80 hover:text-gold"><Heart size={18} /></Link>
              <Link to="/profile" aria-label="Profile" className="text-silver/80 hover:text-gold"><User size={18} /></Link>
              <button onClick={() => { logout(); nav('/') }} aria-label="Sign out" className="text-silver/80 hover:text-gold"><LogOut size={18} /></button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm text-silver/80 hover:text-white">Sign in</Link>
              <Link to="/register" className="btn-gold btn-sm">Join</Link>
            </>
          )}
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="glass absolute inset-x-3 top-[4.5rem] rounded-3xl p-6 md:hidden" onClick={() => setOpen(false)}>
            <div className="flex flex-col gap-4">
              {links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} className={cls}>{label}</NavLink>)}
              {user ? (
                <>
                  {user.role === 'ADMIN' && <Link to="/admin" className="text-gold">Admin dashboard</Link>}
                  <Link to="/profile" className="text-silver">My account</Link>
                  <button className="text-left text-silver" onClick={() => { logout(); nav('/') }}>Sign out</button>
                </>
              ) : (
                <><Link to="/login" className="text-silver">Sign in</Link><Link to="/register" className="btn-gold">Join Luxora</Link></>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
