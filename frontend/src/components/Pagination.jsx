import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i).filter((i) => i === 0 || i === totalPages - 1 || Math.abs(i - page) <= 1)
  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
      <button className="btn-ghost btn-sm" disabled={page === 0} onClick={() => onChange(page - 1)} aria-label="Previous page"><ChevronLeft size={16} /></button>
      {pages.map((i, idx) => (
        <span key={i} className="flex items-center gap-2">
          {idx > 0 && pages[idx - 1] !== i - 1 && <span className="text-silver/50">…</span>}
          <button onClick={() => onChange(i)} aria-current={i === page ? 'page' : undefined}
            className={`h-9 w-9 rounded-full text-sm ${i === page ? 'bg-gold font-semibold text-ink' : 'border border-white/15 text-silver hover:border-gold'}`}>{i + 1}</button>
        </span>
      ))}
      <button className="btn-ghost btn-sm" disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)} aria-label="Next page"><ChevronRight size={16} /></button>
    </nav>
  )
}
