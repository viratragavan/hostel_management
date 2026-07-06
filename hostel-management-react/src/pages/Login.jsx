import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const DEMO_ACCOUNTS = [
  { role: 'Warden', username: 'warden1', password: 'password123' },
  { role: 'Admin', username: 'admin1', password: 'password123' },
  { role: 'Student', username: 'student1', password: 'password123' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (!username.trim() || !password) {
      setError('Enter both username and password.')
      return
    }
    const result = login(username, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate('/dashboard', { replace: true })
  }

  function fillDemo(account) {
    setUsername(account.username)
    setPassword(account.password)
    setError('')
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-paper">
      <div className="hidden md:flex flex-col justify-between bg-navyDeep text-paper p-12 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, #F6F1E7 0, #F6F1E7 1px, transparent 1px, transparent 2.4rem)',
          }}
        />
        <div className="relative">
          <p className="eyebrow text-brassSoft">Register No. 01 — Access</p>
          <h1 className="font-serif text-4xl font-semibold mt-3 leading-tight">
            NHM Hostel
            <br />
            Records Office
          </h1>
        </div>
        <div className="relative space-y-4 max-w-sm">
          <p className="font-serif italic text-lg text-paper/85">
            "Every entry, dated and signed — attendance, outings, complaints and stores,
            kept in one ledger."
          </p>
          <p className="eyebrow text-paper/50">Sign in to open today's register</p>
        </div>
      </div>

      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="md:hidden mb-8 text-center">
            <p className="eyebrow">Register No. 01 — Access</p>
            <h1 className="font-serif text-3xl font-semibold mt-2">NHM Hostel</h1>
          </div>

          <form onSubmit={handleSubmit} className="reg-card p-7">
            <h2 className="font-serif text-2xl font-semibold mb-1">Sign in</h2>
            <p className="text-sm text-inkSoft mb-6">Enter the credentials issued by the hostel office.</p>

            <div className="mb-4">
              <label className="field-label" htmlFor="username">Username</label>
              <input
                id="username"
                className="field-input"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. student1"
              />
            </div>

            <div className="mb-2">
              <label className="field-label" htmlFor="password">Password</label>
              <input
                id="password"
                className="field-input"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-sm text-brick mt-3" role="alert">{error}</p>
            )}

            <button type="submit" className="btn-primary w-full mt-5">
              Sign in
            </button>
          </form>

          <div className="reg-card p-5 mt-4">
            <p className="eyebrow mb-3">Demo accounts</p>
            <div className="space-y-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.username}
                  type="button"
                  onClick={() => fillDemo(acc)}
                  className="w-full flex items-center justify-between text-left text-xs px-3 py-2 rounded-sm border border-rule hover:bg-paperDark transition-colors"
                >
                  <span className="font-medium text-ink">{acc.role}</span>
                  <span className="font-mono text-inkSoft">{acc.username} / {acc.password}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
