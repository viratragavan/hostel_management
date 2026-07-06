import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { store, nextId, todayISO } from '../utils/storage.js'
import StatusBadge from '../components/StatusBadge.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Outing() {
  const { user } = useAuth()
  const isStaff = user.role === 'warden' || user.role === 'admin'

  const [reason, setReason] = useState('')
  const [outDate, setOutDate] = useState(todayISO())
  const [returnDate, setReturnDate] = useState(todayISO())
  const [filter, setFilter] = useState('all')
  const [, forceRender] = useState(0)

  const all = store.getOutings()
  const visible = isStaff ? all : all.filter((o) => o.studentUsername === user.username)
  const filtered = filter === 'all' ? visible : visible.filter((o) => o.status === filter)
  const sorted = [...filtered].sort((a, b) => (a.requestedAt < b.requestedAt ? 1 : -1))

  function submitRequest(e) {
    e.preventDefault()
    if (!reason.trim()) return
    if (returnDate < outDate) {
      alert('Return date cannot be before the outing date.')
      return
    }
    const list = store.getOutings()
    list.push({
      id: nextId('out'),
      studentUsername: user.username,
      studentName: user.name,
      reason: reason.trim(),
      outDate,
      returnDate,
      status: 'pending',
      requestedAt: new Date().toISOString(),
    })
    store.saveOutings(list)
    setReason('')
    forceRender((n) => n + 1)
  }

  function decide(id, status) {
    const list = store.getOutings()
    const idx = list.findIndex((o) => o.id === id)
    if (idx >= 0) {
      list[idx] = { ...list[idx], status }
      store.saveOutings(list)
      forceRender((n) => n + 1)
    }
  }

  return (
    <div>
      <p className="eyebrow">Register No. 05 — Outing</p>
      <h1 className="font-serif text-3xl font-semibold mt-1 mb-1">Outing requests</h1>
      <p className="text-inkSoft mb-8">
        {isStaff ? 'Approve or reject requests to leave the hostel.' : 'Request permission to step out.'}
      </p>

      {!isStaff && (
        <form onSubmit={submitRequest} className="reg-card p-5 mb-8">
          <p className="eyebrow mb-4">New request</p>
          <div className="mb-4">
            <label className="field-label" htmlFor="out-reason">Reason</label>
            <input
              id="out-reason"
              className="field-input"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Visiting family for the weekend"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="field-label" htmlFor="out-date">Departing</label>
              <input
                id="out-date"
                type="date"
                className="field-input"
                value={outDate}
                min={todayISO()}
                onChange={(e) => setOutDate(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="return-date">Returning</label>
              <input
                id="return-date"
                type="date"
                className="field-input"
                value={returnDate}
                min={outDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="btn-primary">Submit request</button>
        </form>
      )}

      <div className="flex items-center gap-2 mb-4">
        <p className="eyebrow mr-2">Filter</p>
        {['all', 'pending', 'approved', 'rejected'].map((s) => (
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
          title="No requests here"
          hint={isStaff ? 'Nothing filed under this status.' : 'Submit a request above when you need to step out.'}
        />
      ) : (
        <div className="space-y-3">
          {sorted.map((o) => (
            <div key={o.id} className="reg-card p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-serif text-lg font-semibold">{o.reason}</p>
                  <p className="text-xs text-inkSoft font-mono mt-0.5">
                    {isStaff ? `${o.studentName} (${o.studentUsername})` : 'You'} · {o.outDate} → {o.returnDate}
                  </p>
                </div>
                <StatusBadge status={o.status} />
              </div>

              {isStaff && o.status === 'pending' && (
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-rule">
                  <button onClick={() => decide(o.id, 'approved')} className="btn text-xs px-3 py-1.5 bg-sage text-white">
                    Approve
                  </button>
                  <button onClick={() => decide(o.id, 'rejected')} className="btn text-xs px-3 py-1.5 bg-brick text-white">
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
