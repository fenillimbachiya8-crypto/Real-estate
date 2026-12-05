import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Spinner } from './ui'

export default function ProtectedRoute({ children, role }) {
  const { user, ready } = useAuth()
  const loc = useLocation()
  if (!ready) return <div className="pt-40"><Spinner /></div>
  if (!user) return <Navigate to={role === 'ADMIN' ? '/admin/login' : '/login'} state={{ from: loc.pathname }} replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return children
}
