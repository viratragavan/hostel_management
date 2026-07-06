import React, { createContext, useContext, useEffect, useState } from 'react'
import { initStorage, store } from '../utils/storage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    initStorage()
    setUser(store.getSession())
    setReady(true)
  }, [])

  function login(username, password) {
    const users = store.getUsers()
    const match = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password,
    )
    if (!match) {
      return { ok: false, error: 'Username or password is incorrect.' }
    }
    const session = { id: match.id, username: match.username, role: match.role, name: match.name }
    store.setSession(session)
    setUser(session)
    return { ok: true }
  }

  function logout() {
    store.clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
