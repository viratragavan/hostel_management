import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { store, todayISO } from '../utils/storage.js'
import StatCard from '../components/StatCard.jsx'

const LOW_STOCK_THRESHOLD = 20

export default function Dashboard() {
  const { user } = useAuth()
  const isStaff = user.role === 'warden' || user.role === 'admin'

  const data = useMemo(() => {
    const users = store.getUsers()
    const students = users.filter((u) => u.role === 'student')
    const attendance = store.getAttendance()
    const complaints = store.getComplaints()
    const outings = store.getOutings()
    const food = store.getFood()
    const today = todayISO()

    const todaysAttendance = attendance.filter((a) => a.date === today)
    const presentToday = todaysAttendance.filter((a) => a.status === 'present').length

    const myAttendance = attendance.filter((a) => a.studentUsername === user.username)
    const myPresentCount = myAttendance.filter((a) => a.status === 'present').length
    const myAttendancePct = myAttendance.length
      ? Math.round((myPresentCount / myAttendance.length) * 100)
      : null

    return {
      students,
      pendingComplaints: complaints.filter((c) => c.status === 'pending').length,
      myComplaints: complaints.filter((c) => c.studentUsername === user.username).length,
      pendingOutings: outings.filter((o) => o.status === 'pending').length,
      myOutings: outings.filter((o) => o.studentUsername === user.username),
      lowStock: food.filter((f) => f.stock <= LOW_STOCK_THRESHOLD).length,
      presentToday,
      totalMarkedToday: todaysAttendance.length,
      myAttendancePct,
    }
  }, [user])

  return (
    <div>
      <p className="eyebrow">Register No. 02 — Overview</p>
      <h1 className="font-serif text-3xl font-semibold mt-1 mb-1">
        Welcome back, {user.name?.split(' ')[0] || user.username}
      </h1>
      <p className="text-inkSoft mb-8">
        {isStaff
          ? 'A snapshot of today\u2019s registers across the hostel.'
          : 'A snapshot of your records on file.'}
      </p>

      {isStaff ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            eyebrow="Present today"
            value={`${data.presentToday} / ${data.students.length}`}
            detail={data.totalMarkedToday ? 'Attendance marked' : 'Not yet marked today'}
            accent="navy"
          />
          <StatCard
            eyebrow="Pending outings"
            value={data.pendingOutings}
            detail="Awaiting warden decision"
            accent="brass"
          />
          <StatCard
            eyebrow="Open complaints"
            value={data.pendingComplaints}
            detail="Awaiting resolution"
            accent="brick"
          />
          <StatCard
            eyebrow="Low stock items"
            value={data.lowStock}
            detail={`At or below ${LOW_STOCK_THRESHOLD} units`}
            accent="sage"
          />
        </div>
      ) : (
        <div className="grid sm:grid-cols-3 gap-4 mb-10">
          <StatCard
            eyebrow="My attendance"
            value={data.myAttendancePct !== null ? `${data.myAttendancePct}%` : '—'}
            detail="Marked present rate"
            accent="navy"
          />
          <StatCard
            eyebrow="My outing requests"
            value={data.myOutings.length}
            detail={`${data.myOutings.filter((o) => o.status === 'pending').length} pending`}
            accent="brass"
          />
          <StatCard
            eyebrow="My complaints"
            value={data.myComplaints}
            detail="Filed to date"
            accent="brick"
          />
        </div>
      )}

      <p className="eyebrow mb-3">Open a register</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickLink to="/attendance" title="Attendance" desc="Daily presence log" />
        <QuickLink to="/outing" title="Outing" desc="Requests & approvals" />
        <QuickLink to="/complaints" title="Complaints" desc="Issues raised by residents" />
        <QuickLink to="/food" title="Store" desc="Kitchen stock register" />
      </div>
    </div>
  )
}

function QuickLink({ to, title, desc }) {
  return (
    <Link to={to} className="reg-card p-5 hover:border-navy transition-colors group">
      <p className="font-serif text-lg font-semibold group-hover:text-navy transition-colors">{title}</p>
      <p className="text-sm text-inkSoft mt-1">{desc}</p>
    </Link>
  )
}
