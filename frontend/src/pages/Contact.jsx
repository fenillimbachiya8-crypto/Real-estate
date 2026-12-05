import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { InquiryForm } from '../components/Forms'

const ADDRESS = '500 Park Avenue, New York, NY 10022'

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-10 pt-32">
      <h1 className="font-display text-5xl text-white md:text-6xl">Contact</h1>
      <p className="mt-3 max-w-lg text-silver/75">Send an inquiry, or visit our Park Avenue office by appointment.</p>
      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <InquiryForm title="Send us a message" />
        <div className="space-y-6">
          <div className="glass space-y-4 rounded-3xl p-6 text-silver/85">
            <p className="flex gap-3"><MapPin className="shrink-0 text-gold" size={20} />{ADDRESS}, 42nd Floor</p>
            <p className="flex gap-3"><Phone className="shrink-0 text-gold" size={20} />+1 (555) 010-0200</p>
            <p className="flex gap-3"><Mail className="shrink-0 text-gold" size={20} />concierge@luxora.example</p>
            <p className="flex gap-3"><Clock className="shrink-0 text-gold" size={20} />Mon to Sat, 9:00 to 19:00</p>
          </div>
          <div className="glass overflow-hidden rounded-3xl">
            <iframe title="Luxora Estates office location" className="h-80 w-full border-0 grayscale invert-[.9] contrast-[.9]" loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(ADDRESS)}&output=embed`} />
          </div>
        </div>
      </div>
    </div>
  )
}
