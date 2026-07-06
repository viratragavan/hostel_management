import React from 'react'

export default function EmptyState({ title, hint }) {
  return (
    <div className="border border-dashed border-rule rounded-sm py-10 px-6 text-center">
      <p className="font-serif text-base text-ink mb-1">{title}</p>
      {hint && <p className="text-sm text-inkSoft">{hint}</p>}
    </div>
  )
}
