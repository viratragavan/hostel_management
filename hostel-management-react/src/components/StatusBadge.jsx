import React from 'react'

const STYLES = {
  pending: 'bg-brassSoft text-[#7a5713]',
  approved: 'bg-sageSoft text-sage',
  present: 'bg-sageSoft text-sage',
  resolved: 'bg-sageSoft text-sage',
  rejected: 'bg-brickSoft text-brick',
  absent: 'bg-brickSoft text-brick',
  'in progress': 'bg-[#E4ECF0] text-navy',
}

export default function StatusBadge({ status }) {
  const key = String(status).toLowerCase()
  const cls = STYLES[key] || 'bg-paperDark text-inkSoft'
  return (
    <span className={`inline-block px-2 py-0.5 rounded-sm text-[11px] font-mono uppercase tracking-wide ${cls}`}>
      {status}
    </span>
  )
}
