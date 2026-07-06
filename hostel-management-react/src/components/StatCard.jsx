import React from 'react'

export default function StatCard({ eyebrow, value, detail, accent = 'navy' }) {
  const accentClass = {
    navy: 'text-navy',
    brass: 'text-brass',
    sage: 'text-sage',
    brick: 'text-brick',
  }[accent]

  return (
    <div className="reg-card p-5">
      <p className="eyebrow mb-2">{eyebrow}</p>
      <p className={`font-serif text-3xl font-semibold ${accentClass}`}>{value}</p>
      {detail && <p className="text-sm text-inkSoft mt-1">{detail}</p>}
    </div>
  )
}
