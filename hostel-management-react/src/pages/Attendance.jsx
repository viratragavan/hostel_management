import React, { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { store, nextId, todayISO } from '../utils/storage.js'
import StatusBadge from '../components/StatusBadge.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Attendance() {
  const { user } = useAuth()
  const isStaff = user.role === 'warden' || user.role === 'admin'
  const [date, setDate] = useState(todayISO())
  const [, forceRender] = useState(0)

  const students = useMemo(
    () => store.getUsers().filter((u) => u.role === 'student'),
    [],
  )

  const records = store.getAttendance()

  function statusFor(studentUsername, onDate) {
    const r = records.find((rec) => rec.studentUsername === studentUsername && rec.date === onDate)
    return r ? r.status : 'unmarked'
  }

  function setStatus(studentUsername, onDate, status) {
    const all = store.getAttendance()
    const idx = all.findIndex((rec) => rec.studentUsername === studentUsername && rec.date === onDate)
    if (idx >= 0) {
      all[idx] = { ...all[idx], status }
    } else {
      all.push({ id: nextId('att'), studentUsername, date: onDate, status })
    }
    store.saveAttendance(all)
    forceRender((n) => n + 1)
  }

  const historyLog = useMemo(() => {
    const all = store.getAttendance()
    const mine = isStaff ? all : all.filter((r) => r.studentUsername === user.username)
    return [...mine].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 25)
  }, [records, isStaff, user.username])

  return (
    <div>
      <p className="eyebrow">Register No. 03 — Attendance</p>
      <h1 className="font-serif text-3xl font-semibold mt-1 mb-1">Attendance</h1>
      <p className="text-inkSoft mb-8">
        {isStaff ? 'Mark presence for residents by date.' : 'Your recorded presence history.'}
      </p>

      {isStaff && (
        <div className="reg-card p-5 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <label className="field-label mb-0" htmlFor="att-date">Date</label>
            <input
              id="att-date"
              type="date"
              className="field-input w-44"
              value={date}
              max={todayISO()}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {students.length === 0 ? (
            <EmptyState title="No students on record" />
          ) : (
            <div className="divide-y divide-rule">
              {students.map((s) => {
                const current = statusFor(s.username, date)
                return (
                  <div key={s.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium text-ink">{s.name}</p>
                      <p className="text-xs text-inkSoft font-mono">{s.username} · Room {s.room || '—'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {current !== 'unmarked' && <StatusBadge status={current} />}
                      <button
                        className={`btn text-xs px-3 py-1.5 ${current === 'present' ? 'bg-sage text-white' : 'btn-ghost'}`}
                        onClick={() => setStatus(s.username, date, 'present')}
                      >
                        Present
                      </button>
                      <button
                        className={`btn text-xs px-3 py-1.5 ${current === 'absent' ? 'bg-brick text-white' : 'btn-ghost'}`}
                        onClick={() => setStatus(s.username, date, 'absent')}
                      >
                        Absent
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      <p className="eyebrow mb-3">{isStaff ? 'Recent entries' : 'My history'}</p>
      {historyLog.length === 0 ? (
        <EmptyState
          title="No entries yet"
          hint={isStaff ? 'Mark attendance above to start the log.' : 'The warden has not marked your attendance yet.'}
        />
      ) : (
        <div className="reg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-paperDark text-left">
              <tr>
                <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft">Date</th>
                {isStaff && (
                  <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft">Resident</th>
                )}
                <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {historyLog.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-2 font-mono text-xs">{r.date}</td>
                  {isStaff && <td className="px-4 py-2">{r.studentUsername}</td>}
                  <td className="px-4 py-2"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
