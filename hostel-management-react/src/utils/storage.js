// Thin wrapper around localStorage so every page reads/writes records the
// same way. There is no backend — this *is* the database.

import {
  SEED_USERS,
  SEED_FOOD,
  SEED_ATTENDANCE,
  SEED_COMPLAINTS,
  SEED_OUTINGS,
} from '../data/seedData.js'

const KEYS = {
  USERS: 'hostel.users',
  SESSION: 'hostel.session',
  FOOD: 'hostel.food',
  ATTENDANCE: 'hostel.attendance',
  COMPLAINTS: 'hostel.complaints',
  OUTINGS: 'hostel.outings',
  INIT_FLAG: 'hostel.initialized',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

// Seeds demo data on first run only. Safe to call on every app load.
export function initStorage() {
  if (read(KEYS.INIT_FLAG, false)) return
  write(KEYS.USERS, SEED_USERS)
  write(KEYS.FOOD, SEED_FOOD)
  write(KEYS.ATTENDANCE, SEED_ATTENDANCE)
  write(KEYS.COMPLAINTS, SEED_COMPLAINTS)
  write(KEYS.OUTINGS, SEED_OUTINGS)
  write(KEYS.INIT_FLAG, true)
}

export function resetStorage() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k))
  initStorage()
}

export const store = {
  // --- users / auth ---
  getUsers: () => read(KEYS.USERS, []),
  saveUsers: (users) => write(KEYS.USERS, users),
  getSession: () => read(KEYS.SESSION, null),
  setSession: (session) => write(KEYS.SESSION, session),
  clearSession: () => localStorage.removeItem(KEYS.SESSION),

  // --- food / store register ---
  getFood: () => read(KEYS.FOOD, []),
  saveFood: (items) => write(KEYS.FOOD, items),

  // --- attendance register ---
  getAttendance: () => read(KEYS.ATTENDANCE, []),
  saveAttendance: (records) => write(KEYS.ATTENDANCE, records),

  // --- complaint register ---
  getComplaints: () => read(KEYS.COMPLAINTS, []),
  saveComplaints: (list) => write(KEYS.COMPLAINTS, list),

  // --- outing register ---
  getOutings: () => read(KEYS.OUTINGS, []),
  saveOutings: (list) => write(KEYS.OUTINGS, list),
}

export function nextId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1000)}`
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}
