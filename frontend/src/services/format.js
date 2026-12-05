export const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n ?? 0)
export const price = (p) => money(p.price) + (p.listingType === 'RENT' ? ' / month' : '')
export const titleCase = (s = '') => s.toLowerCase().replace(/_/g, ' ').replace(/^\w|\s\w/g, (c) => c.toUpperCase())
export const dateFmt = (d) => (d ? new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '')
export const PROPERTY_TYPES = ['Villa', 'Penthouse', 'Apartment', 'Townhouse', 'Estate']
