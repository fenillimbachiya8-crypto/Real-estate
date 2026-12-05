import { Link } from 'react-router-dom'
import { Logo } from './Navbar'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-silver/70">Discover Spaces. Experience Luxury. Private residences, penthouses and estates, represented with discretion.</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-medium text-white">Explore</p>
          <ul className="space-y-2 text-silver/70">
            <li><Link className="hover:text-gold" to="/properties?listing=BUY">Buy</Link></li>
            <li><Link className="hover:text-gold" to="/properties?listing=RENT">Rent</Link></li>
            <li><Link className="hover:text-gold" to="/about">About us</Link></li>
            <li><Link className="hover:text-gold" to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div className="text-sm text-silver/70">
          <p className="mb-3 font-medium text-white">Visit</p>
          <p>500 Park Avenue, 42nd Floor<br />New York, NY 10022</p>
          <p className="mt-2">+1 (555) 010-0200<br />concierge@luxora.example</p>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-xs text-silver/50">© {new Date().getFullYear()} LUXORA ESTATES. All rights reserved.</div>
    </footer>
  )
}
