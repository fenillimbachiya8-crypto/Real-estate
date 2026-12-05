import axios from 'axios'

export const API_ROOT = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const KEY = 'luxora_token'

export const tokenStore = {
  get: () => { try { return localStorage.getItem(KEY) } catch { return null } },
  set: (t) => { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY) } catch { /* storage unavailable */ } }
}

const api = axios.create({ baseURL: API_ROOT + '/api', timeout: 20000 })

api.interceptors.request.use((c) => {
  const t = tokenStore.get()
  if (t) c.headers.Authorization = 'Bearer ' + t
  return c
})
api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && tokenStore.get()) {
    tokenStore.set(null)
    window.dispatchEvent(new Event('luxora:logout'))
  }
  return Promise.reject(e)
})

export const errMsg = (e) => e.response?.data?.message || (e.request ? 'Cannot reach the server. Make sure the backend is running.' : e.message)
export const fieldErrors = (e) => e.response?.data?.errors || {}
export const imgUrl = (u) => (!u ? '' : u.startsWith('http') ? u : API_ROOT + u)
export default api
