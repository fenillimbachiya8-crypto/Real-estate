import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import ProtectedRoute from './components/ProtectedRoute'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import Home from './pages/Home'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import About from './pages/About'
import Contact from './pages/Contact'
import { Login, Register, Forgot } from './pages/AuthPages'
import Profile from './pages/Profile'
import Dashboard from './pages/admin/Dashboard'
import AdminProperties from './pages/admin/AdminProperties'
import { AdminCategories, AdminCustomers, AdminAgents, AdminInquiries, AdminVisits } from './pages/admin/AdminLists'

const seen = () => { try { return sessionStorage.getItem('luxora_intro') === '1' } catch { return false } }

export default function App() {
  const [loading, setLoading] = useState(!seen())
  useEffect(() => {
    if (!loading) return
    const t = setTimeout(() => { setLoading(false); try { sessionStorage.setItem('luxora_intro', '1') } catch { /* ignore */ } }, 2100)
    return () => clearTimeout(t)
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/login" element={<Login admin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<Forgot />} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        </Route>
        <Route path="/admin" element={<ProtectedRoute role="ADMIN"><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="properties" element={<AdminProperties />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="agents" element={<AdminAgents />} />
          <Route path="inquiries" element={<AdminInquiries />} />
          <Route path="visits" element={<AdminVisits />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
