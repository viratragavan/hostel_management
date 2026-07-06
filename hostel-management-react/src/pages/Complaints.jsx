import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { store, nextId, todayISO } from '../utils/storage.js'
import StatusBadge from '../components/StatusBadge.jsx'
import EmptyState from '../components/EmptyState.jsx'

const STATUSES = ['pending', 'in progress', 'resolved']

export default function Complaints() {
  const { user } = useAuth()
  const isStaff = user.role === 'warden' || user.role === 'admin'

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [filter, setFilter] = useState('all')
  const [, forceRender] = useState(0)

  const all = store.getComplaints()
  const visible = isStaff ? all : all.filter((c) => c.studentUsername === user.username)
  const filtered = filter === 'all' ? visible : visible.filter((c) => c.status === filter)
  const sorted = [...filtered].sort((a, b) => (a.date < b.date ? 1 : -1))

  function submitComplaint(e) {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return
    const list = store.getComplaints()
    list.push({
      id: nextId('cmp'),
      studentUsername: user.username,
      studentName: user.name,
      title: title.trim(),
      description: description.trim(),
      status: 'pending',
      date: todayISO(),
    })
    store.saveComplaints(list)
    setTitle('')
    setDescription('')
    forceRender((n) => n + 1)
  }

  function updateStatus(id, status) {
    const list = store.getComplaints()
    const idx = list.findIndex((c) => c.id === id)
    if (idx >= 0) {
      list[idx] = { ...list[idx], status }
      store.saveComplaints(list)
      forceRender((n) => n + 1)
    }
  }

  return (
    <div>
      <p className="eyebrow">Register No. 04 — Complaints</p>
      <h1 className="font-serif text-3xl font-semibold mt-1 mb-1">Complaints</h1>
      <p className="text-inkSoft mb-8">
        {isStaff ? 'Issues raised by residents, in order of filing.' : 'Raise an issue and track its status.'}
      </p>

      {!isStaff && (
        <form onSubmit={submitComplaint} className="reg-card p-5 mb-8">
          <p className="eyebrow mb-4">New entry</p>
          <div className="mb-4">
            <label className="field-label" htmlFor="cmp-title">Subject</label>
            <input
              id="cmp-title"
              className="field-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Leaking tap in room B-204"
            />
          </div>
          <div className="mb-4">
            <label className="field-label" htmlFor="cmp-desc">Details</label>
            <textarea
              id="cmp-desc"
              className="field-input min-h-24"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue so the warden can act on it"
            />
          </div>
          <button type="submit" className="btn-primary">File complaint</button>
        </form>
      )}

      <div className="flex items-center gap-2 mb-4">
        <p className="eyebrow mr-2">Filter</p>
        {['all', ...STATUSES].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`btn text-xs px-3 py-1.5 ${filter === s ? 'bg-navy text-paper' : 'btn-ghost'}`}
          >
            {s}
          </button>
        ))}
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title="No complaints here"
          hint={isStaff ? 'Nothing filed under this status.' : 'File one above if something needs attention.'}
        />
      ) : (
        <div className="space-y-3">
          {sorted.map((c) => (
            <div key={c.id} className="reg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-lg font-semibold">{c.title}</p>
                  <p className="text-xs text-inkSoft font-mono mt-0.5">
                    {isStaff ? `${c.studentName} (${c.studentUsername})` : 'You'} · filed {c.date}
                  </p>
                </div>
                <StatusBadge status={c.status} />
              </div>
              <p className="text-sm text-inkSoft mt-3">{c.description}</p>

              {isStaff && (
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-rule">
                  <span className="eyebrow mr-1">Set status</span>
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(c.id, s)}
                      disabled={c.status === s}
                      className="btn-ghost text-xs px-3 py-1.5"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
