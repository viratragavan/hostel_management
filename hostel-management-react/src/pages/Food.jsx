import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { store, nextId } from '../utils/storage.js'
import EmptyState from '../components/EmptyState.jsx'

const UNITS = ['kg', 'l', 'g', 'ml', 'pcs']
const LOW_STOCK_THRESHOLD = 20

export default function Food() {
  const { user } = useAuth()
  const isStaff = user.role === 'warden' || user.role === 'admin'

  const [name, setName] = useState('')
  const [stock, setStock] = useState('')
  const [unit, setUnit] = useState('kg')
  const [error, setError] = useState('')
  const [, forceRender] = useState(0)

  const items = [...store.getFood()].sort((a, b) => a.name.localeCompare(b.name))

  function addStock(e) {
    e.preventDefault()
    setError('')
    const qty = Number(stock)
    if (!name.trim() || !qty || qty <= 0) {
      setError('Enter an item name and a stock quantity greater than zero.')
      return
    }
    const list = store.getFood()
    const existing = list.find((f) => f.name.toLowerCase() === name.trim().toLowerCase())
    if (existing) {
      if (existing.unit !== unit) {
        setError(`"${existing.name}" is already tracked in ${existing.unit}. Use that unit instead.`)
        return
      }
      existing.stock += qty
    } else {
      list.push({ id: nextId('food'), name: name.trim(), stock: qty, unit })
    }
    store.saveFood(list)
    setName('')
    setStock('')
    forceRender((n) => n + 1)
  }

  function removeItem(id) {
    const list = store.getFood().filter((f) => f.id !== id)
    store.saveFood(list)
    forceRender((n) => n + 1)
  }

  function adjustStock(id, delta) {
    const list = store.getFood()
    const idx = list.findIndex((f) => f.id === id)
    if (idx >= 0) {
      const newStock = Math.max(0, list[idx].stock + delta)
      list[idx] = { ...list[idx], stock: newStock }
      store.saveFood(list)
      forceRender((n) => n + 1)
    }
  }

  return (
    <div>
      <p className="eyebrow">Register No. 06 — Store</p>
      <h1 className="font-serif text-3xl font-semibold mt-1 mb-1">Kitchen store</h1>
      <p className="text-inkSoft mb-8">
        {isStaff ? 'Track ingredient stock and log new deliveries.' : 'Current stock levels in the kitchen store.'}
      </p>

      {isStaff && (
        <form onSubmit={addStock} className="reg-card p-5 mb-8">
          <p className="eyebrow mb-4">Log delivery / add stock</p>
          <div className="grid sm:grid-cols-[2fr_1fr_1fr_auto] gap-4 items-end">
            <div>
              <label className="field-label" htmlFor="food-name">Item</label>
              <input
                id="food-name"
                className="field-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rice"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="food-stock">Quantity</label>
              <input
                id="food-stock"
                type="number"
                min="0"
                className="field-input"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                placeholder="0"
              />
            </div>
            <div>
              <label className="field-label" htmlFor="food-unit">Unit</label>
              <select id="food-unit" className="field-input" value={unit} onChange={(e) => setUnit(e.target.value)}>
                {UNITS.map((u) => (
                  <option key={u} value={u}>{u}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn-brass h-[38px]">Add</button>
          </div>
          {error && <p className="text-sm text-brick mt-3">{error}</p>}
        </form>
      )}

      {items.length === 0 ? (
        <EmptyState title="Store is empty" hint={isStaff ? 'Add an item above to begin tracking stock.' : undefined} />
      ) : (
        <div className="reg-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-paperDark text-left">
              <tr>
                <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft">Item</th>
                <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft">Stock</th>
                {isStaff && (
                  <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wide text-inkSoft text-right">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {items.map((f) => {
                const low = f.stock <= LOW_STOCK_THRESHOLD
                return (
                  <tr key={f.id}>
                    <td className="px-4 py-2.5 font-medium">{f.name}</td>
                    <td className="px-4 py-2.5">
                      <span className={`font-mono ${low ? 'text-brick font-semibold' : 'text-ink'}`}>
                        {f.stock} {f.unit}
                      </span>
                      {low && <span className="ml-2 text-[11px] font-mono uppercase text-brick">low</span>}
                    </td>
                    {isStaff && (
                      <td className="px-4 py-2.5">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => adjustStock(f.id, -1)} className="btn-ghost text-xs px-2 py-1">-1</button>
                          <button onClick={() => adjustStock(f.id, 1)} className="btn-ghost text-xs px-2 py-1">+1</button>
                          <button onClick={() => removeItem(f.id)} className="btn-danger text-xs px-2 py-1">Remove</button>
                        </div>
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
