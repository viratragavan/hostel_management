import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const LINKS = [
  { to: '/dashboard', label: 'Overview' },
  { to: '/attendance', label: 'Attendance' },
  { to: '/outing', label: 'Outing' },
  { to: '/complaints', label: 'Complaints' },
  { to: '/food', label: 'Store' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="border-b border-rule bg-paper/95 backdrop-blur sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-lg font-semibold tracking-tight">NHM Hostel</span>
              <span className="eyebrow hidden sm:inline">Records Office</span>
            </div>
            <nav className="hidden md:flex items-center gap-1">
              {LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-3 py-1.5 rounded-sm text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-navy text-paper'
                        : 'text-inkSoft hover:bg-paperDark hover:text-ink'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block leading-tight">
              <div className="text-sm font-medium text-ink">{user?.name}</div>
              <div className="eyebrow">{user?.role}</div>
            </div>
            <button onClick={handleLogout} className="btn-ghost text-xs px-3 py-1.5">
              Log out
            </button>
          </div>
        </div>

        <nav className="md:hidden flex items-center gap-1 pb-2 overflow-x-auto">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-sm text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive ? 'bg-navy text-paper' : 'text-inkSoft hover:bg-paperDark'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
