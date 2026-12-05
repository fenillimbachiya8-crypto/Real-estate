import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import api, { tokenStore } from '../services/api'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)
  const [wish, setWish] = useState(new Set())

  useEffect(() => {
    if (!tokenStore.get()) { setReady(true); return }
    api.get('/auth/me').then((r) => setUser(r.data)).catch(() => tokenStore.set(null)).finally(() => setReady(true))
  }, [])

  useEffect(() => {
    const out = () => setUser(null)
    window.addEventListener('luxora:logout', out)
    return () => window.removeEventListener('luxora:logout', out)
  }, [])

  useEffect(() => {
    if (!user) { setWish(new Set()); return }
    api.get('/wishlist').then((r) => setWish(new Set(r.data.map((p) => p.id)))).catch(() => {})
  }, [user?.id])

  const accept = (data) => { tokenStore.set(data.token); setUser(data.user); return data.user }
  const login = async (email, password) => accept((await api.post('/auth/login', { email, password })).data)
  const register = async (form) => accept((await api.post('/auth/register', form)).data)
  const logout = () => { tokenStore.set(null); setUser(null) }
  const saveProfile = async (form) => { const r = await api.put('/auth/me', form); setUser(r.data); return r.data }

  const toggleWishlist = useCallback(async (id) => {
    const has = wish.has(id)
    setWish((s) => { const n = new Set(s); has ? n.delete(id) : n.add(id); return n })
    try { has ? await api.delete('/wishlist/' + id) : await api.post('/wishlist/' + id) }
    catch { setWish((s) => { const n = new Set(s); has ? n.add(id) : n.delete(id); return n }) }
  }, [wish])

  return <Ctx.Provider value={{ user, ready, login, register, logout, saveProfile, wish, toggleWishlist }}>{children}</Ctx.Provider>
}
