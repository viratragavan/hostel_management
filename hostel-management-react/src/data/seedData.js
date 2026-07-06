// Initial records loaded into the browser's localStorage the first time
// the app runs. After that, everything the user does is persisted locally
// and this file is never read again (unless storage is reset).

export const SEED_USERS = [
  { id: 'u1', username: 'warden1', password: 'password123', role: 'warden', name: 'R. Subramaniam' },
  { id: 'u2', username: 'admin1', password: 'password123', role: 'admin', name: 'Hostel Office' },
  { id: 'u3', username: 'student1', password: 'password123', role: 'student', name: 'Aditya Rao', room: 'B-204' },
  { id: 'u4', username: 'student2', password: 'password123', role: 'student', name: 'Meera Pillai', room: 'B-211' },
  { id: 'u5', username: 'student3', password: 'password123', role: 'student', name: 'Karthik Iyer', room: 'A-108' },
]

export const SEED_FOOD = [
  { id: 'f1', name: 'Rice', stock: 150, unit: 'kg' },
  { id: 'f2', name: 'Cooking Oil', stock: 20, unit: 'l' },
  { id: 'f3', name: 'Potato', stock: 100, unit: 'kg' },
  { id: 'f4', name: 'Lentils (Toor Dal)', stock: 45, unit: 'kg' },
  { id: 'f5', name: 'Onion', stock: 60, unit: 'kg' },
]

export const SEED_ATTENDANCE = []
export const SEED_COMPLAINTS = []
export const SEED_OUTINGS = []
