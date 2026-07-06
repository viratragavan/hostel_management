import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// roles: optional array of allowed roles. Omit to allow any logged-in user.
export default function ProtectedRoute({ roles, children }) {
  const { user, ready } = useAuth()

  if (!ready) return null

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}
